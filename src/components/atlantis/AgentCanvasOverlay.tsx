"use client";

import { useEffect, useRef } from "react";
import type { AgentConfigItem, AtlantisPortfolioCopy } from "@/content/atlantis-portfolio";
import { visualTokens } from "@/lib/visual-tokens";
import { ATLANTIS_EVENTS, emitAtlantisEvent, showAtlantisToast } from "./AtlantisBridge";

const SVG_NS = "http://www.w3.org/2000/svg";

interface AgentTask {
  el: HTMLElement;
  label: string;
  stage: 1 | 2 | 3 | 4;
  stageStart: number;
  startX: number;
  startY: number;
  durations: Record<1 | 2 | 3 | 4, number>;
}

interface AgentRuntime extends AgentConfigItem {
  x: number;
  y: number;
  cursorEl: HTMLDivElement;
  actionTag: HTMLSpanElement | null;
  svg: {
    group: SVGGElement;
    guideH: SVGLineElement;
    guideV: SVGLineElement;
    boxRect: SVGRectElement;
    wfGroup: SVGGElement;
    wfDiag1: SVGLineElement;
    wfDiag2: SVGLineElement;
    wfBar: SVGRectElement;
    wfLine1: SVGRectElement;
    wfLine2: SVGRectElement;
    handles: SVGRectElement[];
    dimGroup: SVGGElement;
    dimBg: SVGRectElement;
    dimText: SVGTextElement;
    commitGroup: SVGGElement;
  };
  state: "idle" | "working" | "patrolling" | "inspecting_user";
  task: AgentTask | null;
  patrol: {
    startX: number;
    startY: number;
    targetX: number;
    targetY: number;
    startTime: number;
    duration: number;
    pauseUntil: number;
  };
}

interface AgentCanvasOverlayProps {
  agents: AgentConfigItem[];
  dockCopy: AtlantisPortfolioCopy["dock"];
  waitForIntro?: boolean;
}

export function AgentCanvasOverlay({ agents: agentConfigs, dockCopy, waitForIntro = false }: AgentCanvasOverlayProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const cursorLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const cursorLayer = cursorLayerRef.current;
    if (!svg || !cursorLayer) return;

    const createSvgEl = <K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string> = {}) => {
      const el = document.createElementNS(SVG_NS, tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
      return el;
    };

    const nodeState = new WeakMap<HTMLElement, "pending" | "queued" | "drawing" | "done">();
    let allNodes: HTMLElement[] = [];
    let queue: HTMLElement[] = [];
    let awake = !waitForIntro;
    let speedMultiplier = 1;
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let userDrag: { startX: number; startY: number; curX: number; curY: number } | null = null;
    let userBoxFadeTimer: ReturnType<typeof setTimeout> | null = null;
    let rafId = 0;

    if (awake) {
      cursorLayer.classList.remove("opacity-0");
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const startPositions = [
      { x: vw * 0.14, y: 90 },
      { x: vw * 0.84, y: 120 },
      { x: vw * 0.18, y: vh * 0.65 },
      { x: vw * 0.8, y: vh * 0.72 },
      { x: vw * 0.5, y: 110 },
    ];

    const positionCursor = (agent: AgentRuntime, x: number, y: number) => {
      agent.x = x;
      agent.y = y;
      agent.cursorEl.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    };

    const agents: AgentRuntime[] = agentConfigs.map((cfg, idx) => {
      const cursorEl = document.createElement("div");
      cursorEl.className = "agent-cursor";

      const wrap = document.createElement("div");
      wrap.className = "relative flex items-start";

      const pointerSvg = document.createElementNS(SVG_NS, "svg");
      pointerSvg.setAttribute("width", "18");
      pointerSvg.setAttribute("height", "18");
      pointerSvg.setAttribute("viewBox", "0 0 18 18");
      pointerSvg.setAttribute("fill", "none");
      pointerSvg.setAttribute("class", "drop-shadow-md shrink-0");
      const pointerPath = document.createElementNS(SVG_NS, "path");
      pointerPath.setAttribute("d", "M2 1.5L15.5 7.2L9.2 9.4L7 15.8L2 1.5Z");
      pointerPath.setAttribute("fill", cfg.color);
      pointerPath.setAttribute("stroke", visualTokens.white);
      pointerPath.setAttribute("stroke-width", "1.35");
      pointerPath.setAttribute("stroke-linejoin", "round");
      pointerSvg.appendChild(pointerPath);

      const badgeCol = document.createElement("div");
      badgeCol.className = "ml-1 mt-3 flex flex-col items-start gap-0.5";

      const namePill = document.createElement("span");
      namePill.className = "px-1.5 py-0.5 rounded text-[10px] font-mono font-bold whitespace-nowrap shadow-md";
      namePill.style.background = cfg.color;
      namePill.style.color = cfg.textColor;
      namePill.textContent = cfg.name;

      const actionTag = document.createElement("span");
      actionTag.className =
        "agent-action-tag hidden px-1.5 py-0.5 rounded text-[9px] font-mono font-medium whitespace-nowrap bg-slate-900/95 text-cyan-100 border border-white/15 shadow-sm";

      badgeCol.append(namePill, actionTag);
      wrap.append(pointerSvg, badgeCol);
      cursorEl.appendChild(wrap);
      cursorLayer.appendChild(cursorEl);

      const group = createSvgEl("g", { visibility: "hidden", opacity: "1" });
      const guideH = createSvgEl("line", { stroke: cfg.color, "stroke-width": "1", "stroke-dasharray": "3 4", opacity: "0.26" });
      const guideV = createSvgEl("line", { stroke: cfg.color, "stroke-width": "1", "stroke-dasharray": "3 4", opacity: "0.26" });
      const boxRect = createSvgEl("rect", {
        fill: cfg.color,
        "fill-opacity": "0.08",
        stroke: cfg.color,
        "stroke-width": "1.5",
        rx: "8",
        ry: "8",
      });

      const wfGroup = createSvgEl("g", { opacity: "0" });
      const wfDiag1 = createSvgEl("line", { stroke: cfg.color, "stroke-width": "0.8", "stroke-dasharray": "3 3", opacity: "0.32" });
      const wfDiag2 = createSvgEl("line", { stroke: cfg.color, "stroke-width": "0.8", "stroke-dasharray": "3 3", opacity: "0.32" });
      const wfBar = createSvgEl("rect", { fill: cfg.color, "fill-opacity": "0.20", rx: "3" });
      const wfLine1 = createSvgEl("rect", { fill: cfg.color, "fill-opacity": "0.14", rx: "2" });
      const wfLine2 = createSvgEl("rect", { fill: cfg.color, "fill-opacity": "0.10", rx: "2" });
      wfGroup.append(wfDiag1, wfDiag2, wfBar, wfLine1, wfLine2);

      const handles = Array.from({ length: 4 }, () =>
        createSvgEl("rect", {
          width: "6",
          height: "6",
          fill: visualTokens.white,
          stroke: cfg.color,
          "stroke-width": "1.5",
          rx: "1",
        }),
      );

      const dimGroup = createSvgEl("g");
      const dimBg = createSvgEl("rect", { height: "18", rx: "4", fill: cfg.color });
      const dimText = createSvgEl("text", {
        fill: cfg.textColor,
        "font-size": "10",
        "font-family": "var(--font-mono), monospace",
        "font-weight": "700",
        "dominant-baseline": "middle",
      });
      dimGroup.append(dimBg, dimText);

      const commitGroup = createSvgEl("g", { opacity: "0" });
      const commitBg = createSvgEl("rect", { width: "66", height: "18", rx: "4", fill: visualTokens.agentPlc });
      const commitText = createSvgEl("text", {
        x: "6",
        y: "9.5",
        fill: visualTokens.darkInk,
        "font-size": "9.5",
        "font-family": "var(--font-mono), monospace",
        "font-weight": "700",
        "dominant-baseline": "middle",
      });
      commitText.textContent = "✓ BUILT";
      commitGroup.append(commitBg, commitText);

      group.append(guideH, guideV, boxRect, wfGroup, ...handles, dimGroup, commitGroup);
      svg.appendChild(group);

      const sp = startPositions[idx] || { x: vw * 0.5, y: vh * 0.4 };
      const agentObj: AgentRuntime = {
        ...cfg,
        x: sp.x,
        y: sp.y,
        cursorEl,
        actionTag,
        svg: { group, guideH, guideV, boxRect, wfGroup, wfDiag1, wfDiag2, wfBar, wfLine1, wfLine2, handles, dimGroup, dimBg, dimText, commitGroup },
        state: "idle",
        task: null,
        patrol: {
          startX: sp.x,
          startY: sp.y,
          targetX: sp.x,
          targetY: sp.y,
          startTime: 0,
          duration: 1600,
          pauseUntil: performance.now() + 500 + idx * 200,
        },
      };
      positionCursor(agentObj, sp.x, sp.y);
      return agentObj;
    });

    // User custom drag selection box
    const userGroup = createSvgEl("g", { visibility: "hidden", opacity: "1" });
    const userRect = createSvgEl("rect", {
      fill: visualTokens.atlantisCyan,
      "fill-opacity": "0.10",
      stroke: visualTokens.atlantisCyan,
      "stroke-width": "1.5",
      "stroke-dasharray": "4 3",
      rx: "4",
    });
    const userHandles = Array.from({ length: 4 }, () =>
      createSvgEl("rect", {
        width: "6",
        height: "6",
        fill: visualTokens.white,
        stroke: visualTokens.atlantisCyan,
        "stroke-width": "1.5",
        rx: "1",
      }),
    );
    const userLabelBg = createSvgEl("rect", {
      height: "18",
      rx: "4",
      fill: visualTokens.abyssSurface,
      stroke: visualTokens.atlantisCyan,
      "stroke-width": "0.8",
    });
    const userLabelText = createSvgEl("text", {
      fill: visualTokens.abyssInk,
      "font-size": "10",
      "font-family": "var(--font-mono), monospace",
      "font-weight": "600",
      "dominant-baseline": "middle",
    });
    userGroup.append(userRect, ...userHandles, userLabelBg, userLabelText);
    svg.appendChild(userGroup);

    const setActionTag = (agent: AgentRuntime, text: string) => {
      if (!agent.actionTag) return;
      if (!text) {
        agent.actionTag.classList.add("hidden");
        agent.actionTag.textContent = "";
      } else {
        agent.actionTag.textContent = text;
        agent.actionTag.classList.remove("hidden");
      }
    };

    const pushLog = (color: string, msg: string) => {
      emitAtlantisEvent(ATLANTIS_EVENTS.log, { color, msg });
    };

    const updateStatusBar = () => {
      const activeCount = agents.filter((a) => a.state === "working").length;
      const isDrawing = activeCount > 0 || queue.length > 0;
      emitAtlantisEvent(ATLANTIS_EVENTS.status, {
        isDrawing,
        activeCount: Math.max(activeCount, 1),
      });
    };

    const instantRevealNode = (el: HTMLElement) => {
      nodeState.set(el, "done");
      el.classList.remove("draw-hidden");
      el.classList.add("draw-revealed");
    };

    const sortQueue = () => {
      queue.sort((a, b) => {
        const ra = a.getBoundingClientRect();
        const rb = b.getBoundingClientRect();
        if (Math.abs(ra.top - rb.top) > 36) return ra.top - rb.top;
        return ra.left - rb.left;
      });
    };

    const startDrawTask = (agent: AgentRuntime, el: HTMLElement) => {
      nodeState.set(el, "drawing");
      agent.state = "working";
      const backlogBoost = queue.length >= 6 ? 1.85 : queue.length >= 3 ? 1.35 : 1;
      const scrollBoost = scrollVelocity > 32 ? 1.45 : 1;
      const speed = speedMultiplier * backlogBoost * scrollBoost;
      const now = performance.now();

      agent.task = {
        el,
        label: el.dataset.label || "UI Frame",
        stage: 1,
        stageStart: now,
        startX: agent.x,
        startY: agent.y,
        durations: {
          1: Math.max(95, 195 / speed),
          2: Math.max(150, 350 / speed),
          3: Math.max(65, 130 / speed),
          4: Math.max(90, 180 / speed),
        },
      };

      agent.svg.group.setAttribute("visibility", "hidden");
      agent.svg.group.setAttribute("opacity", "1");
      agent.svg.wfGroup.setAttribute("opacity", "0");
      agent.svg.commitGroup.setAttribute("opacity", "0");

      setActionTag(agent, agent.drawVerb);
      pushLog(agent.color, `${agent.name} → ${dockCopy.drawPrefix}${agent.task.label}`);
    };

    const assignTasks = () => {
      if (!awake || queue.length === 0) {
        updateStatusBar();
        return;
      }
      const idleAgents = agents.filter((a) => a.state !== "working");
      for (const agent of idleAgents) {
        if (queue.length === 0) break;
        while (queue.length > 0) {
          const r = queue[0].getBoundingClientRect();
          if (r.bottom < -40 || (r.width === 0 && r.height === 0)) {
            instantRevealNode(queue.shift()!);
          } else break;
        }
        if (queue.length === 0) break;

        let idx = queue.findIndex((el) => el.dataset.drawAgent === agent.id);
        if (idx === -1) idx = 0;
        const targetEl = queue.splice(idx, 1)[0];
        startDrawTask(agent, targetEl);
      }
      updateStatusBar();
    };

    const enqueueVisiblePending = () => {
      if (!awake) return;
      const curVh = window.innerHeight;
      let added = false;
      for (const el of allNodes) {
        if (nodeState.get(el) !== "pending") continue;
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) continue;
        if (rect.bottom < -30) {
          instantRevealNode(el);
          continue;
        }
        if (rect.top < curVh + 30 && rect.bottom > -20) {
          nodeState.set(el, "queued");
          queue.push(el);
          added = true;
        }
      }
      if (added) {
        sortQueue();
        assignTasks();
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (!awake) return;
        let added = false;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            if (nodeState.get(el) === "pending") {
              nodeState.set(el, "queued");
              queue.push(el);
              added = true;
            }
          }
        }
        if (added) {
          sortQueue();
          assignTasks();
        }
      },
      { rootMargin: "36px 0px -12px 0px", threshold: 0.03 },
    );

    const registerAllNodes = () => {
      allNodes = Array.from(document.querySelectorAll<HTMLElement>("[data-draw-agent]"));
      for (const el of allNodes) {
        if (!nodeState.has(el)) {
          nodeState.set(el, "pending");
          el.classList.add("draw-hidden");
          el.classList.remove("draw-revealed");
          observer.observe(el);
        }
      }
      if (awake) enqueueVisiblePending();
    };

    const revealAllRemaining = () => {
      for (const agent of agents) {
        if (agent.state === "working") {
          agent.svg.group.setAttribute("visibility", "hidden");
          agent.task = null;
          agent.state = "idle";
          setActionTag(agent, "");
        }
      }
      queue = [];
      for (const el of allNodes) instantRevealNode(el);
      updateStatusBar();
      pushLog(visualTokens.agentPlc, dockCopy.revealTicker);
      showAtlantisToast(dockCopy.revealAllToast);
    };

    const replayViewport = () => {
      for (const agent of agents) {
        agent.svg.group.setAttribute("visibility", "hidden");
        agent.task = null;
        agent.state = "idle";
        setActionTag(agent, "");
      }
      queue = [];

      let resetCount = 0;
      for (const el of allNodes) {
        const rect = el.getBoundingClientRect();
        if (rect.bottom > 20) {
          nodeState.set(el, "pending");
          el.classList.add("draw-hidden");
          el.classList.remove("draw-revealed");
          resetCount++;
        }
      }
      if (resetCount === 0) {
        for (const el of allNodes) {
          nodeState.set(el, "pending");
          el.classList.add("draw-hidden");
          el.classList.remove("draw-revealed");
        }
      }
      requestAnimationFrame(() => {
        awake = true;
        cursorLayer.classList.remove("opacity-0");
        enqueueVisiblePending();
        pushLog(visualTokens.atlantisCyan, dockCopy.redrawTicker);
      });
    };

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
    const easeInOutQuad = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

    const updateSvgBox = (
      agent: AgentRuntime,
      x: number,
      y: number,
      w: number,
      h: number,
      showWireframe: boolean,
      showCommit: boolean,
      fadeOpacity: number,
    ) => {
      const s = agent.svg;
      const safeW = Math.max(2, w);
      const safeH = Math.max(2, h);

      s.group.setAttribute("visibility", "visible");
      s.group.setAttribute("opacity", String(fadeOpacity));

      s.guideH.setAttribute("x1", "0");
      s.guideH.setAttribute("x2", String(window.innerWidth));
      s.guideH.setAttribute("y1", String(y));
      s.guideH.setAttribute("y2", String(y));

      s.guideV.setAttribute("x1", String(x));
      s.guideV.setAttribute("x2", String(x));
      s.guideV.setAttribute("y1", "0");
      s.guideV.setAttribute("y2", String(window.innerHeight));

      s.boxRect.setAttribute("x", String(x));
      s.boxRect.setAttribute("y", String(y));
      s.boxRect.setAttribute("width", String(safeW));
      s.boxRect.setAttribute("height", String(safeH));

      const corners = [
        [x - 3, y - 3],
        [x + safeW - 3, y - 3],
        [x - 3, y + safeH - 3],
        [x + safeW - 3, y + safeH - 3],
      ];
      corners.forEach(([cx, cy], i) => {
        s.handles[i].setAttribute("x", String(cx));
        s.handles[i].setAttribute("y", String(cy));
      });

      const dimStr = `${Math.round(safeW)} × ${Math.round(safeH)} px`;
      const pillW = dimStr.length * 6.3 + 12;
      const pillX = Math.min(window.innerWidth - pillW - 8, Math.max(8, x + safeW / 2 - pillW / 2));
      const pillY = Math.min(window.innerHeight - 26, y + safeH + 6);
      s.dimBg.setAttribute("x", String(pillX));
      s.dimBg.setAttribute("y", String(pillY));
      s.dimBg.setAttribute("width", String(pillW));
      s.dimText.setAttribute("x", String(pillX + 6));
      s.dimText.setAttribute("y", String(pillY + 9.5));
      s.dimText.textContent = dimStr;

      if (showWireframe) {
        s.wfGroup.setAttribute("opacity", "1");
        const pad = Math.min(14, safeW * 0.08, safeH * 0.12);
        s.wfDiag1.setAttribute("x1", String(x));
        s.wfDiag1.setAttribute("y1", String(y));
        s.wfDiag1.setAttribute("x2", String(x + safeW));
        s.wfDiag1.setAttribute("y2", String(y + safeH));
        s.wfDiag2.setAttribute("x1", String(x + safeW));
        s.wfDiag2.setAttribute("y1", String(y));
        s.wfDiag2.setAttribute("x2", String(x));
        s.wfDiag2.setAttribute("y2", String(y + safeH));

        const innerW = Math.max(10, safeW - pad * 2);
        s.wfBar.setAttribute("x", String(x + pad));
        s.wfBar.setAttribute("y", String(y + pad));
        s.wfBar.setAttribute("width", String(innerW * 0.45));
        s.wfBar.setAttribute("height", String(Math.min(12, Math.max(4, safeH * 0.12))));

        s.wfLine1.setAttribute("x", String(x + pad));
        s.wfLine1.setAttribute("y", String(y + pad + Math.min(22, safeH * 0.28)));
        s.wfLine1.setAttribute("width", String(innerW * 0.84));
        s.wfLine1.setAttribute("height", String(Math.min(8, Math.max(3, safeH * 0.08))));

        s.wfLine2.setAttribute("x", String(x + pad));
        s.wfLine2.setAttribute("y", String(y + pad + Math.min(38, safeH * 0.48)));
        s.wfLine2.setAttribute("width", String(innerW * 0.62));
        s.wfLine2.setAttribute("height", String(Math.min(8, Math.max(3, safeH * 0.08))));
      } else {
        s.wfGroup.setAttribute("opacity", "0");
      }

      if (showCommit) {
        const cx = Math.min(window.innerWidth - 72, Math.max(8, x + safeW - 66));
        const cy = Math.max(60, y - 22);
        s.commitGroup.setAttribute("transform", `translate(${cx}, ${cy})`);
        s.commitGroup.setAttribute("opacity", String(fadeOpacity));
      } else {
        s.commitGroup.setAttribute("opacity", "0");
      }
    };

    const stepAgentWork = (agent: AgentRuntime, now: number) => {
      const task = agent.task;
      if (!task) return;
      const rect = task.el.getBoundingClientRect();

      if (rect.width === 0 || rect.height === 0 || rect.bottom < -120) {
        instantRevealNode(task.el);
        agent.svg.group.setAttribute("visibility", "hidden");
        agent.task = null;
        agent.state = "idle";
        setActionTag(agent, "");
        assignTasks();
        return;
      }

      const t = Math.min(1, (now - task.stageStart) / task.durations[task.stage]);

      if (task.stage === 1) {
        const e = easeOutCubic(t);
        positionCursor(agent, task.startX + (rect.left - task.startX) * e, task.startY + (rect.top - task.startY) * e);
        if (t >= 1) {
          task.stage = 2;
          task.stageStart = now;
          setActionTag(agent, "Dragging...");
        }
      } else if (task.stage === 2) {
        const e = easeInOutQuad(t);
        const curW = rect.width * e;
        const curH = rect.height * e;
        positionCursor(agent, rect.left + curW, rect.top + curH);
        updateSvgBox(agent, rect.left, rect.top, curW, curH, false, false, 1);
        if (t >= 1) {
          task.stage = 3;
          task.stageStart = now;
          setActionTag(agent, "Blueprint");
        }
      } else if (task.stage === 3) {
        positionCursor(agent, rect.right, rect.bottom);
        updateSvgBox(agent, rect.left, rect.top, rect.width, rect.height, true, false, 1);
        if (t >= 1) {
          task.stage = 4;
          task.stageStart = now;
          instantRevealNode(task.el);
          setActionTag(agent, "✓ Built");
        }
      } else if (task.stage === 4) {
        const fade = Math.max(0, 1 - t);
        positionCursor(agent, rect.right + t * 10, rect.bottom + t * 6);
        updateSvgBox(agent, rect.left, rect.top, rect.width, rect.height, false, true, fade);
        if (t >= 1) {
          agent.svg.group.setAttribute("visibility", "hidden");
          agent.task = null;
          agent.state = "idle";
          agent.patrol.pauseUntil = now + 500 + Math.random() * 650;
          setActionTag(agent, "");
          assignTasks();
        }
      }
    };

    const stepAgentIdle = (agent: AgentRuntime, now: number) => {
      if (!awake) return;
      const p = agent.patrol;

      if (agent.state === "idle" || agent.state === "inspecting_user") {
        if (now < p.pauseUntil) {
          const sx = p.targetX + Math.sin(now * 0.002 + agent.name.length) * 3;
          const sy = p.targetY + Math.cos(now * 0.0024 + agent.name.length) * 3;
          positionCursor(agent, sx, sy);
          return;
        }

        const visibleDone = allNodes.filter((el) => {
          if (nodeState.get(el) !== "done") return false;
          const r = el.getBoundingClientRect();
          return r.top > 64 && r.bottom < window.innerHeight - 72 && r.width > 60;
        });

        let nextX = 80 + Math.random() * Math.max(120, window.innerWidth - 180);
        let nextY = 90 + Math.random() * Math.max(120, window.innerHeight - 200);

        if (visibleDone.length > 0) {
          const pick = visibleDone[Math.floor(Math.random() * visibleDone.length)];
          const r = pick.getBoundingClientRect();
          if (Math.random() < 0.5) {
            nextX = Math.min(window.innerWidth - 110, r.right - 22);
            nextY = Math.max(72, r.top + 14 + Math.random() * Math.min(50, r.height * 0.35));
          } else {
            nextX = Math.max(24, r.left + 12 + Math.random() * Math.min(100, r.width * 0.35));
            nextY = Math.min(window.innerHeight - 95, r.bottom - 12);
          }
        }

        p.startX = agent.x;
        p.startY = agent.y;
        p.targetX = nextX;
        p.targetY = nextY;
        p.startTime = now;
        p.duration = 1200 + Math.random() * 1100;
        agent.state = "patrolling";
        setActionTag(agent, "");
      } else if (agent.state === "patrolling") {
        const t = Math.min(1, (now - p.startTime) / p.duration);
        const e = easeInOutQuad(t);
        positionCursor(agent, p.startX + (p.targetX - p.startX) * e, p.startY + (p.targetY - p.startY) * e);
        if (t >= 1) {
          agent.state = "idle";
          p.pauseUntil = now + 2200 + Math.random() * 2500;
          if (Math.random() < 0.48) {
            const msg = agent.idleMsgs[Math.floor(Math.random() * agent.idleMsgs.length)];
            setActionTag(agent, msg);
          }
        }
      }
    };

    const dispatchInspectUserBox = (right: number, bottom: number, w: number, h: number) => {
      const inspector =
        agents.find((a) => a.id === "owner" && a.state !== "working") || agents.find((a) => a.state !== "working");
      if (!inspector) return;

      const now = performance.now();
      inspector.patrol.startX = inspector.x;
      inspector.patrol.startY = inspector.y;
      inspector.patrol.targetX = Math.min(window.innerWidth - 140, right + 10);
      inspector.patrol.targetY = Math.min(window.innerHeight - 96, bottom - 16);
      inspector.patrol.startTime = now;
      inspector.patrol.duration = 420;
      inspector.state = "patrolling";

      setTimeout(() => {
        if (inspector.state !== "working") {
          inspector.state = "inspecting_user";
          inspector.patrol.pauseUntil = performance.now() + 2100;
          setActionTag(inspector, `${dockCopy.niceFramePrefix}${Math.round(w)}×${Math.round(h)}`);
        }
      }, 430);
      pushLog(inspector.color, `${inspector.name} → ${dockCopy.inspectPrefix} (${Math.round(w)} × ${Math.round(h)} px)`);
    };

    const updateUserDragBox = (cx: number, cy: number) => {
      if (!userDrag) return;
      userDrag.curX = cx;
      userDrag.curY = cy;
      const x = Math.min(userDrag.startX, cx);
      const y = Math.min(userDrag.startY, cy);
      const w = Math.abs(cx - userDrag.startX);
      const h = Math.abs(cy - userDrag.startY);
      if (w < 6 && h < 6) return;

      userGroup.setAttribute("visibility", "visible");
      userRect.setAttribute("x", String(x));
      userRect.setAttribute("y", String(y));
      userRect.setAttribute("width", String(w));
      userRect.setAttribute("height", String(h));

      const corners = [
        [x - 3, y - 3],
        [x + w - 3, y - 3],
        [x - 3, y + h - 3],
        [x + w - 3, y + h - 3],
      ];
      corners.forEach(([px, py], i) => {
        userHandles[i].setAttribute("x", String(px));
        userHandles[i].setAttribute("y", String(py));
      });

      const label = `${dockCopy.visitorPrefix}${Math.round(w)} × ${Math.round(h)} px`;
      const lw = label.length * 6.3 + 12;
      const ly = Math.max(58, y - 22);
      userLabelBg.setAttribute("x", String(x));
      userLabelBg.setAttribute("y", String(ly));
      userLabelBg.setAttribute("width", String(lw));
      userLabelText.setAttribute("x", String(x + 6));
      userLabelText.setAttribute("y", String(ly + 9.5));
      userLabelText.textContent = label;
    };

    const onMouseMove = (e: MouseEvent) => {
      emitAtlantisEvent(ATLANTIS_EVENTS.coords, {
        x: Math.round(e.clientX),
        y: Math.round(e.clientY + window.scrollY),
      });
      if (userDrag) updateUserDragBox(e.clientX, e.clientY);
    };

    const onScroll = () => {
      const curY = window.scrollY;
      scrollVelocity = Math.abs(curY - lastScrollY);
      lastScrollY = curY;
      enqueueVisiblePending();
    };

    const onMouseDown = (e: MouseEvent) => {
      if (!awake || e.button !== 0) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button, article, header, canvas, [role="dialog"], .fixed')) return;
      if (userBoxFadeTimer) clearTimeout(userBoxFadeTimer);
      userDrag = { startX: e.clientX, startY: e.clientY, curX: e.clientX, curY: e.clientY };
      document.body.classList.add("user-dragging");
    };

    const onMouseUp = () => {
      if (!userDrag) return;
      document.body.classList.remove("user-dragging");
      const x = Math.min(userDrag.startX, userDrag.curX);
      const y = Math.min(userDrag.startY, userDrag.curY);
      const w = Math.abs(userDrag.curX - userDrag.startX);
      const h = Math.abs(userDrag.curY - userDrag.startY);
      userDrag = null;

      if (w > 24 && h > 24) {
        dispatchInspectUserBox(x + w, y + h, w, h);
        userBoxFadeTimer = setTimeout(() => {
          userGroup.setAttribute("visibility", "hidden");
        }, 2000);
      } else {
        userGroup.setAttribute("visibility", "hidden");
      }
    };

    const onWake = () => {
      awake = true;
      cursorLayer.classList.remove("opacity-0");
      enqueueVisiblePending();
      pushLog(visualTokens.atlantisCyan, dockCopy.wakeTicker);
    };
    const onRedraw = () => replayViewport();
    const onRevealAll = () => revealAllRemaining();
    const onToggleSpeed = () => {
      speedMultiplier = speedMultiplier === 1 ? 2 : 1;
      showAtlantisToast(`${dockCopy.speedToastPrefix}${speedMultiplier}x`);
    };
    const onRegisterNodes = () => registerAllNodes();
    const onReplayIntro = () => {
      awake = false;
      cursorLayer.classList.add("opacity-0");
    };

    registerAllNodes();
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    window.addEventListener(ATLANTIS_EVENTS.wakeAgents, onWake);
    window.addEventListener(ATLANTIS_EVENTS.redrawViewport, onRedraw);
    window.addEventListener(ATLANTIS_EVENTS.revealAll, onRevealAll);
    window.addEventListener(ATLANTIS_EVENTS.toggleSpeed, onToggleSpeed);
    window.addEventListener(ATLANTIS_EVENTS.registerNodes, onRegisterNodes);
    window.addEventListener(ATLANTIS_EVENTS.replayIntro, onReplayIntro);

    const loop = (now: number) => {
      scrollVelocity *= 0.9;
      if (awake) {
        for (const agent of agents) {
          if (agent.state === "working") stepAgentWork(agent, now);
          else stepAgentIdle(agent, now);
        }
        if (queue.length > 0 && agents.some((a) => a.state !== "working")) {
          assignTasks();
        }
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      if (userBoxFadeTimer) clearTimeout(userBoxFadeTimer);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener(ATLANTIS_EVENTS.wakeAgents, onWake);
      window.removeEventListener(ATLANTIS_EVENTS.redrawViewport, onRedraw);
      window.removeEventListener(ATLANTIS_EVENTS.revealAll, onRevealAll);
      window.removeEventListener(ATLANTIS_EVENTS.toggleSpeed, onToggleSpeed);
      window.removeEventListener(ATLANTIS_EVENTS.registerNodes, onRegisterNodes);
      window.removeEventListener(ATLANTIS_EVENTS.replayIntro, onReplayIntro);
      svg.innerHTML = "";
      cursorLayer.innerHTML = "";
    };
  }, [agentConfigs, dockCopy, waitForIntro]);

  return (
    <>
      <svg ref={svgRef} className="fixed inset-0 w-full h-full pointer-events-none z-40" aria-hidden="true" />
      <div
        ref={cursorLayerRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-50 overflow-hidden opacity-0 transition-opacity duration-500"
        aria-hidden="true"
      />
    </>
  );
}
