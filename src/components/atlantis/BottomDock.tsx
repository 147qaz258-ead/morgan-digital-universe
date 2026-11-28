"use client";

import { useEffect, useState } from "react";
import type { AtlantisPortfolioCopy } from "@/content/atlantis-portfolio";
import { visualTokens } from "@/lib/visual-tokens";
import { ATLANTIS_EVENTS, emitAtlantisEvent, toggleAtlantisTheme } from "./AtlantisBridge";

interface BottomDockProps {
  dockCopy: AtlantisPortfolioCopy["dock"];
  themeToastDark: string;
  themeToastLight: string;
  showReplayIntro?: boolean;
}

export function BottomDock({
  dockCopy,
  themeToastDark,
  themeToastLight,
  showReplayIntro = true,
}: BottomDockProps) {
  const [speed, setSpeed] = useState<1 | 2>(1);
  const [isDark, setIsDark] = useState(true);
  const [logColor, setLogColor] = useState<string>(visualTokens.atlantisCyan);
  const [logMsg, setLogMsg] = useState<string>(dockCopy.defaultTicker);

  useEffect(() => {
    const syncTheme = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };
    const raf = requestAnimationFrame(syncTheme);

    const onThemeChanged = (e: Event) => {
      const detail = (e as CustomEvent<{ isDark: boolean }>).detail;
      if (detail) setIsDark(detail.isDark);
      else syncTheme();
    };
    const onLog = (e: Event) => {
      const detail = (e as CustomEvent<{ color: string; msg: string }>).detail;
      if (!detail) return;
      setLogColor(detail.color);
      setLogMsg(detail.msg);
    };

    window.addEventListener(ATLANTIS_EVENTS.themeChanged, onThemeChanged);
    window.addEventListener(ATLANTIS_EVENTS.log, onLog);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener(ATLANTIS_EVENTS.themeChanged, onThemeChanged);
      window.removeEventListener(ATLANTIS_EVENTS.log, onLog);
    };
  }, []);

  return (
    <div className="fixed bottom-3.5 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.25rem)] max-w-4xl">
      <div className="rounded-xl border border-[var(--line)] bg-[var(--surface-glass)] backdrop-blur-md shadow-2xl px-2.5 sm:px-3.5 py-2 flex flex-wrap lg:flex-nowrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {showReplayIntro ? (
            <button
              type="button"
              onClick={() => emitAtlantisEvent(ATLANTIS_EVENTS.replayIntro)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-amber-500 text-slate-950 hover:opacity-90 font-mono text-[11px] font-bold transition-opacity cursor-pointer"
            >
              <span aria-hidden="true">✦</span>
              <span>{dockCopy.replayBtn}</span>
            </button>
          ) : null}

          <button
            type="button"
            onClick={() => emitAtlantisEvent(ATLANTIS_EVENTS.redrawViewport)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface-muted)] hover:border-cyan-400 font-mono text-[11px] font-medium transition-colors cursor-pointer"
          >
            <span aria-hidden="true">↻</span>
            <span>{dockCopy.redrawBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSpeed((prev) => (prev === 1 ? 2 : 1));
              emitAtlantisEvent(ATLANTIS_EVENTS.toggleSpeed);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface-muted)] hover:border-amber-400 font-mono text-[11px] font-medium transition-colors cursor-pointer"
          >
            <span aria-hidden="true">⚡</span>
            <span>{`${speed}${dockCopy.speedSuffix}`}</span>
          </button>

          <button
            type="button"
            onClick={() => emitAtlantisEvent(ATLANTIS_EVENTS.revealAll)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] hover:border-emerald-400 font-mono text-[11px] font-medium transition-colors cursor-pointer"
          >
            <span aria-hidden="true">👁</span>
            <span>{dockCopy.revealAllBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              const nextDark = toggleAtlantisTheme(themeToastDark, themeToastLight);
              setIsDark(nextDark);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] hover:border-violet-400 font-mono text-[11px] font-medium transition-colors cursor-pointer"
          >
            <span>{isDark ? dockCopy.themeToLight : dockCopy.themeToDark}</span>
          </button>
        </div>

        <div className="hidden xl:flex items-center gap-2 min-w-0 flex-1 justify-end pl-2.5 border-l border-[var(--line)]">
          <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: logColor }} />
          <span className="font-mono text-[11px] text-[var(--ink-secondary)] truncate">{logMsg}</span>
        </div>
      </div>
    </div>
  );
}
