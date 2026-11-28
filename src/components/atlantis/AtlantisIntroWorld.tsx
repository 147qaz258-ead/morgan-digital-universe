"use client";

import { useEffect, useRef, useState } from "react";
import type * as ThreeTypes from "three";
import type { AtlantisPortfolioCopy } from "@/content/atlantis-portfolio";
import { visualTokens } from "@/lib/visual-tokens";
import { ATLANTIS_EVENTS, emitAtlantisEvent, showAtlantisToast } from "./AtlantisBridge";

interface AtlantisIntroWorldProps {
  introCopy: AtlantisPortfolioCopy["intro"];
}

export function AtlantisIntroWorld({ introCopy }: AtlantisIntroWorldProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mistRef = useRef<HTMLDivElement>(null);
  const irisRef = useRef<HTMLDivElement>(null);
  const telemetryRef = useRef<HTMLSpanElement>(null);
  const stageDotRef = useRef<HTMLSpanElement>(null);
  const leftTelRef = useRef<HTMLSpanElement>(null);
  const rightTelRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);

  const [isPaused, setIsPaused] = useState(false);
  const [activeStage, setActiveStage] = useState(0);

  const controlsRef = useRef<{
    setPaused: (paused: boolean) => void;
    jumpTo: (target: number) => void;
    fastForwardDive: () => void;
    skip: () => void;
    replay: () => void;
  } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const sectionEl = sectionRef.current;
    if (!canvas || !sectionEl) return;

    let disposed = false;
    let rafId = 0;
    let renderer: ThreeTypes.WebGLRenderer | null = null;

    const prefersReduced =
      typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const finishIntro = () => {
      if (sectionRef.current) sectionRef.current.classList.add("intro-dissolved");
      document.body.classList.remove("intro-locked");
      setTimeout(() => {
        irisRef.current?.classList.remove("iris-bloom");
      }, 420);
      emitAtlantisEvent(ATLANTIS_EVENTS.wakeAgents);
    };

    if (prefersReduced) {
      finishIntro();
      return;
    }

    document.body.classList.add("intro-locked");

    let cleanupListeners: (() => void) | null = null;

    (async () => {
      try {
        const THREE = await import("three");
        if (disposed || !canvasRef.current) return;

        const latLonToVec3 = (latDeg: number, lonDeg: number, r = 1) => {
          const u = (lonDeg + 180) / 360;
          const v = (90 - latDeg) / 180;
          const phi = u * Math.PI * 2;
          const theta = v * Math.PI;
          return new THREE.Vector3(
            -r * Math.cos(phi) * Math.sin(theta),
            r * Math.cos(theta),
            r * Math.sin(phi) * Math.sin(theta),
          );
        };

        const hash3 = (ix: number, iy: number, iz: number) => {
          let h = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(iz, 2147483647);
          h = Math.imul(h ^ (h >>> 13), 1274126177);
          return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
        };

        const noise3 = (x: number, y: number, z: number) => {
          const ix = Math.floor(x);
          const iy = Math.floor(y);
          const iz = Math.floor(z);
          const fx = x - ix;
          const fy = y - iy;
          const fz = z - iz;
          const ux = fx * fx * (3 - 2 * fx);
          const uy = fy * fy * (3 - 2 * fy);
          const uz = fz * fz * (3 - 2 * fz);

          const c000 = hash3(ix, iy, iz);
          const c100 = hash3(ix + 1, iy, iz);
          const c010 = hash3(ix, iy + 1, iz);
          const c110 = hash3(ix + 1, iy + 1, iz);
          const c001 = hash3(ix, iy, iz + 1);
          const c101 = hash3(ix + 1, iy, iz + 1);
          const c011 = hash3(ix, iy + 1, iz + 1);
          const c111 = hash3(ix + 1, iy + 1, iz + 1);

          const x00 = c000 + (c100 - c000) * ux;
          const x10 = c010 + (c110 - c010) * ux;
          const x01 = c001 + (c101 - c001) * ux;
          const x11 = c011 + (c111 - c011) * ux;
          const y0 = x00 + (x10 - x00) * uy;
          const y1 = x01 + (x11 - x01) * uy;
          return y0 + (y1 - y0) * uz;
        };

        const fbm3 = (x: number, y: number, z: number, octaves = 4) => {
          let sum = 0;
          let amp = 0.5;
          let freq = 1;
          for (let i = 0; i < octaves; i++) {
            sum += amp * noise3(x * freq, y * freq, z * freq);
            freq *= 2.04;
            amp *= 0.5;
          }
          return sum;
        };

        const getContinentMask = (lat: number, lon: number) => {
          const lobe = (cLat: number, cLon: number, rLat: number, rLon: number, w = 1.0) => {
            let dLon = lon - cLon;
            if (dLon > 180) dLon -= 360;
            if (dLon < -180) dLon += 360;
            const d = (lat - cLat) / rLat;
            const l = dLon / rLon;
            return w * Math.exp(-(d * d + l * l));
          };
          let m = -0.34;
          m += lobe(49, -104, 17, 25, 0.78) + lobe(60, -122, 11, 20, 0.58) + lobe(36, -96, 12, 18, 0.62) + lobe(21, -101, 8, 8, 0.44) + lobe(72, -42, 9, 14, 0.72);
          m += lobe(-7, -60, 14, 15, 0.78) + lobe(-22, -57, 13, 10, 0.68) + lobe(-41, -68, 12, 6, 0.52);
          m += lobe(49, 14, 10, 16, 0.62) + lobe(62, 18, 8, 11, 0.52) + lobe(41, -4, 5, 6, 0.44) + lobe(54, -2, 4.5, 4.5, 0.36);
          m += lobe(20, 12, 13, 21, 0.8) + lobe(4, 23, 12, 13, 0.72) + lobe(-17, 24, 14, 10, 0.68) + lobe(-19, 46, 6, 3.2, 0.48);
          m += lobe(57, 82, 14, 38, 0.82) + lobe(55, 125, 12, 24, 0.7) + lobe(36, 104, 14, 22, 0.78) + lobe(28, 46, 10, 11, 0.6) + lobe(20, 79, 10, 8, 0.64) + lobe(15, 102, 9, 7, 0.5) + lobe(36, 138, 7, 4, 0.46) + lobe(-1, 115, 6, 12, 0.42);
          m += lobe(-25, 134, 11, 16, 0.76) + lobe(-42, 172, 5, 4, 0.4);
          if (lat < -64) m += Math.min(0.95, (-64 - lat) * 0.09);
          m -= lobe(35.5, 17, 4.8, 16, 0.64) + lobe(21, 38.5, 7.5, 3.2, 0.52) + lobe(25, -90, 6.2, 8.5, 0.6) + lobe(60, -84, 6.5, 8.5, 0.55);
          m -= lobe(27, -40, 14, 18, 0.48);
          return m;
        };

        const smoothstep = (e0: number, e1: number, x: number) => {
          const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
          return t * t * (3 - 2 * t);
        };

        const createEarthAssets = () => {
          const W = 512;
          const H = 256;
          const albedoCanvas = document.createElement("canvas");
          albedoCanvas.width = W;
          albedoCanvas.height = H;
          const actx = albedoCanvas.getContext("2d")!;
          const albedoImg = actx.createImageData(W, H);
          const aData = albedoImg.data;

          const dataCanvas = document.createElement("canvas");
          dataCanvas.width = W;
          dataCanvas.height = H;
          const dctx = dataCanvas.getContext("2d")!;
          const dataImg = dctx.createImageData(W, H);
          const dData = dataImg.data;

          const cloudCanvas = document.createElement("canvas");
          cloudCanvas.width = W;
          cloudCanvas.height = H;
          const cctx = cloudCanvas.getContext("2d")!;
          const cloudImg = cctx.createImageData(W, H);
          const cData = cloudImg.data;

          const clamp255 = (v: number) => (v < 0 ? 0 : v > 255 ? 255 : v | 0);
          const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

          for (let py = 0; py < H; py++) {
            const v = py / (H - 1);
            const theta = v * Math.PI;
            const sinT = Math.sin(theta);
            const cosT = Math.cos(theta);
            const lat = 90 - v * 180;
            const absLat = Math.abs(lat);

            for (let px = 0; px < W; px++) {
              const u = px / W;
              const phi = u * Math.PI * 2;
              const lon = u * 360 - 180;
              const nx = -Math.cos(phi) * sinT;
              const ny = cosT;
              const nz = Math.sin(phi) * sinT;

              const warp = fbm3(nx * 2.6 + 4.1, ny * 2.6 - 1.7, nz * 2.6 + 2.3, 3) - 0.5;
              const detail = fbm3(nx * 7.5 + warp * 1.4, ny * 7.5 + warp * 1.4, nz * 7.5, 4) - 0.5;
              const elev = getContinentMask(lat, lon) + warp * 0.42 + detail * 0.34;

              let r: number, g: number, b: number;
              let oceanSpec = 0;
              let cityLight = 0;
              let snowMask = 0;

              if (elev < 0) {
                const depth = Math.min(1, -elev * 1.65);
                const shelf = 1 - smoothstep(0.0, 0.22, depth);
                const ridge = Math.max(0, detail * 1.6);
                r = lerp(4, 22, shelf) + ridge * 10;
                g = lerp(22, 134, shelf) + (1 - depth) * 26 + ridge * 16;
                b = lerp(54, 178, shelf) + (1 - depth) * 38 + ridge * 20;
                oceanSpec = 0.92 - shelf * 0.16;
              } else {
                const h = Math.min(1, elev * 1.55);
                const arid =
                  smoothstep(14, 27, absLat) *
                  (1 - smoothstep(32, 46, absLat)) *
                  smoothstep(0.38, 0.66, fbm3(nx * 3.2 + 9.0, ny * 3.2, nz * 3.2, 2));
                const mtn = smoothstep(0.32, 0.72, h);
                r = lerp(lerp(24, 58, detail + 0.5), 178, arid);
                g = lerp(lerp(74, 108, detail + 0.5), 148, arid);
                b = lerp(lerp(44, 62, detail + 0.5), 98, arid);
                r = lerp(r, 128, mtn);
                g = lerp(g, 122, mtn);
                b = lerp(b, 114, mtn);
                const snow = Math.max(smoothstep(0.64, 0.86, h), smoothstep(66, 78, absLat));
                r = lerp(r, 226, snow);
                g = lerp(g, 238, snow);
                b = lerp(b, 248, snow);
                snowMask = snow;
                oceanSpec = 0.08 + snow * 0.35;
                if (absLat < 60 && h < 0.36 && arid < 0.55) {
                  cityLight = smoothstep(0.56, 0.78, fbm3(nx * 19 + 3.2, ny * 19, nz * 19 + 6.1, 3)) * 0.85;
                }
              }

              const idx = (py * W + px) * 4;
              aData[idx] = clamp255(r);
              aData[idx + 1] = clamp255(g);
              aData[idx + 2] = clamp255(b);
              aData[idx + 3] = clamp255(((elev + 0.8) / 1.8) * 255);

              dData[idx] = clamp255(cityLight * 255);
              dData[idx + 1] = clamp255(oceanSpec * 255);
              dData[idx + 2] = 0;
              dData[idx + 3] = clamp255(snowMask * 255);

              const swirl = fbm3(nx * 3.1, ny * 3.1, nz * 3.1, 2) - 0.5;
              const cNoise = fbm3(nx * 4.2 + swirl * 1.4, ny * 7.6 + swirl * 0.6, nz * 4.2 - swirl * 1.4, 4);
              const cloudBand = smoothstep(0.47, 0.77, cNoise + Math.sin(lat * 0.12) * 0.04);
              cData[idx] = 242;
              cData[idx + 1] = 248;
              cData[idx + 2] = 255;
              cData[idx + 3] = clamp255(cloudBand * 235);
            }
          }
          actx.putImageData(albedoImg, 0, 0);
          dctx.putImageData(dataImg, 0, 0);
          cctx.putImageData(cloudImg, 0, 0);

          const setupTex = (c: HTMLCanvasElement) => {
            const tex = new THREE.CanvasTexture(c);
            tex.wrapS = THREE.RepeatWrapping;
            tex.wrapT = THREE.ClampToEdgeWrapping;
            tex.needsUpdate = true;
            return tex;
          };

          return {
            earthAlbedoMap: setupTex(albedoCanvas),
            earthDataMap: setupTex(dataCanvas),
            earthCloudMap: setupTex(cloudCanvas),
          };
        };

        const createProceduralTextures = () => {
          const stoneCanvas = document.createElement("canvas");
          stoneCanvas.width = 512;
          stoneCanvas.height = 512;
          const sctx = stoneCanvas.getContext("2d")!;
          sctx.fillStyle = visualTokens.stoneBase;
          sctx.fillRect(0, 0, 512, 512);
          const rows = 8;
          const rowH = 512 / rows;
          for (let r = 0; r < rows; r++) {
            const cols = 4;
            const colW = 512 / cols;
            const offset = (r % 2) * (colW * 0.5);
            for (let c = -1; c <= cols; c++) {
              const shade = 148 + Math.floor(Math.random() * 34);
              sctx.fillStyle = `rgb(${shade - 16}, ${shade + 6}, ${shade + 22})`;
              sctx.fillRect(c * colW + offset + 2, r * rowH + 2, colW - 4, rowH - 4);
            }
            sctx.strokeStyle = "rgba(20, 42, 62, 0.45)";
            sctx.lineWidth = 2;
            sctx.beginPath();
            sctx.moveTo(0, r * rowH);
            sctx.lineTo(512, r * rowH);
            sctx.stroke();
          }
          const stoneMap = new THREE.CanvasTexture(stoneCanvas);
          stoneMap.wrapS = stoneMap.wrapT = THREE.RepeatWrapping;
          stoneMap.repeat.set(3, 3);

          const stoneBumpCanvas = document.createElement("canvas");
          stoneBumpCanvas.width = 256;
          stoneBumpCanvas.height = 256;
          const bumpCtx = stoneBumpCanvas.getContext("2d")!;
          bumpCtx.fillStyle = visualTokens.stoneBumpBase;
          bumpCtx.fillRect(0, 0, 256, 256);
          const stoneBump = new THREE.CanvasTexture(stoneBumpCanvas);
          stoneBump.wrapS = stoneBump.wrapT = THREE.RepeatWrapping;
          stoneBump.repeat.set(3, 3);

          const goldCanvas = document.createElement("canvas");
          goldCanvas.width = 512;
          goldCanvas.height = 512;
          const gctx = goldCanvas.getContext("2d")!;
          const gGrad = gctx.createLinearGradient(0, 0, 512, 512);
          gGrad.addColorStop(0, visualTokens.goldStop0);
          gGrad.addColorStop(0.35, visualTokens.goldStop1);
          gGrad.addColorStop(0.65, visualTokens.goldStop2);
          gGrad.addColorStop(1, visualTokens.goldStop3);
          gctx.fillStyle = gGrad;
          gctx.fillRect(0, 0, 512, 512);
          const goldMap = new THREE.CanvasTexture(goldCanvas);
          goldMap.wrapS = goldMap.wrapT = THREE.RepeatWrapping;
          goldMap.repeat.set(2, 1);

          const pCanvas = document.createElement("canvas");
          pCanvas.width = 64;
          pCanvas.height = 64;
          const pctx = pCanvas.getContext("2d")!;
          const pGrad = pctx.createRadialGradient(32, 32, 0, 32, 32, 32);
          pGrad.addColorStop(0, "rgba(220, 255, 255, 1)");
          pGrad.addColorStop(0.35, "rgba(34, 211, 238, 0.75)");
          pGrad.addColorStop(0.7, "rgba(245, 158, 11, 0.2)");
          pGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
          pctx.fillStyle = pGrad;
          pctx.fillRect(0, 0, 64, 64);
          const particleMap = new THREE.CanvasTexture(pCanvas);

          const bubCanvas = document.createElement("canvas");
          bubCanvas.width = 64;
          bubCanvas.height = 64;
          const bubCtx = bubCanvas.getContext("2d")!;
          const bubGrad = bubCtx.createRadialGradient(26, 24, 2, 32, 32, 30);
          bubGrad.addColorStop(0, "rgba(255, 255, 255, 0.95)");
          bubGrad.addColorStop(0.28, "rgba(186, 230, 253, 0.35)");
          bubGrad.addColorStop(0.75, "rgba(34, 211, 238, 0.55)");
          bubGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
          bubCtx.fillStyle = bubGrad;
          bubCtx.beginPath();
          bubCtx.arc(32, 32, 30, 0, Math.PI * 2);
          bubCtx.fill();
          const bubbleMap = new THREE.CanvasTexture(bubCanvas);

          const wnSize = 256;
          const wnCanvas = document.createElement("canvas");
          wnCanvas.width = wnSize;
          wnCanvas.height = wnSize;
          const wnCtx = wnCanvas.getContext("2d")!;
          const wnImg = wnCtx.createImageData(wnSize, wnSize);
          const wnData = wnImg.data;
          const tau = Math.PI * 2;
          const waveHeight = (u: number, v: number) =>
            Math.sin((u * 3 + v * 2) * tau) * 0.35 +
            Math.cos((u * 5 - v * 4) * tau) * 0.25 +
            Math.sin((u * 8 + v * 7) * tau) * 0.16 +
            Math.cos((u * 13 - v * 11) * tau) * 0.1;
          const eps = 1 / wnSize;
          for (let py = 0; py < wnSize; py++) {
            const v = py / wnSize;
            for (let px = 0; px < wnSize; px++) {
              const u = px / wnSize;
              const dx = (waveHeight(u + eps, v) - waveHeight(u - eps, v)) * 18;
              const dy = (waveHeight(u, v + eps) - waveHeight(u, v - eps)) * 18;
              const len = Math.hypot(dx, dy, 1);
              const idx = (py * wnSize + px) * 4;
              wnData[idx] = Math.max(0, Math.min(255, ((-dx / len) * 0.5 + 0.5) * 255));
              wnData[idx + 1] = Math.max(0, Math.min(255, ((-dy / len) * 0.5 + 0.5) * 255));
              wnData[idx + 2] = Math.max(0, Math.min(255, ((1 / len) * 0.5 + 0.5) * 255));
              wnData[idx + 3] = 255;
            }
          }
          wnCtx.putImageData(wnImg, 0, 0);
          const waterNormalFallback = new THREE.CanvasTexture(wnCanvas);
          waterNormalFallback.wrapS = waterNormalFallback.wrapT = THREE.RepeatWrapping;
          waterNormalFallback.needsUpdate = true;

          return { stoneMap, stoneBump, goldMap, particleMap, bubbleMap, waterNormalFallback };
        };

        const createRingIslandMesh = (
          outerR: number,
          innerR: number,
          height: number,
          material: ThreeTypes.Material,
          bevel = 0.22,
        ) => {
          const shape = new THREE.Shape();
          shape.absarc(0, 0, outerR, 0, Math.PI * 2, false);
          if (innerR > 0) {
            const hole = new THREE.Path();
            hole.absarc(0, 0, innerR, 0, Math.PI * 2, true);
            shape.holes.push(hole);
          }
          const geo = new THREE.ExtrudeGeometry(shape, {
            depth: height,
            bevelEnabled: true,
            bevelSegments: 2,
            steps: 1,
            bevelSize: bevel,
            bevelThickness: bevel,
            curveSegments: 64,
          });
          geo.rotateX(-Math.PI / 2);
          return new THREE.Mesh(geo, material);
        };

        const createClassicalColumn = (
          height: number,
          radius: number,
          stoneMat: ThreeTypes.Material,
          goldMat: ThreeTypes.Material,
        ) => {
          const col = new THREE.Group();
          const base = new THREE.Mesh(new THREE.BoxGeometry(radius * 2.6, height * 0.08, radius * 2.6), stoneMat);
          base.position.y = height * 0.04;
          const torusBase = new THREE.Mesh(new THREE.TorusGeometry(radius * 1.05, radius * 0.16, 8, 16), goldMat);
          torusBase.rotation.x = Math.PI / 2;
          torusBase.position.y = height * 0.095;
          const shaft = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.84, radius * 1.0, height * 0.8, 12), stoneMat);
          shaft.position.y = height * 0.5;
          const capRing = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.25, radius * 0.86, height * 0.07, 12), goldMat);
          capRing.position.y = height * 0.92;
          const abacus = new THREE.Mesh(new THREE.BoxGeometry(radius * 2.5, height * 0.05, radius * 2.5), stoneMat);
          abacus.position.y = height * 0.975;
          col.add(base, torusBase, shaft, capRing, abacus);
          return col;
        };

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(visualTokens.hexSpaceVoid);
        const sceneFog = new THREE.FogExp2(visualTokens.hexSpaceVoid, 0.0012);
        scene.fog = sceneFog;

        const w = window.innerWidth;
        const h = window.innerHeight;
        const camera = new THREE.PerspectiveCamera(44, w / h, 0.25, 1100);

        renderer = new THREE.WebGLRenderer({
          canvas,
          antialias: true,
          powerPreference: "high-performance",
        });
        renderer.setSize(w, h);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.12;

        // ==================== SPACE & EARTH ====================
        const EARTH_R = 48.0;
        const targetNormal = latLonToVec3(27, -40, 1).normalize();
        const sunDir = latLonToVec3(22, -14, 1).normalize();

        const starGroup = new THREE.Group();
        const starCount = 2400;
        const sPos = new Float32Array(starCount * 3);
        const sCol = new Float32Array(starCount * 3);
        const cBlue = new THREE.Color(visualTokens.hexStarBlue);
        const cPure = new THREE.Color(visualTokens.hexStarPure);
        const cWarm = new THREE.Color(visualTokens.hexStarWarm);
        for (let i = 0; i < starCount; i++) {
          const u = Math.random();
          const v = Math.random();
          const theta = u * 2 * Math.PI;
          const phi = Math.acos(2 * v - 1);
          const dist = 340 + Math.random() * 180;
          sPos[i * 3] = dist * Math.sin(phi) * Math.cos(theta);
          sPos[i * 3 + 1] = dist * Math.cos(phi);
          sPos[i * 3 + 2] = dist * Math.sin(phi) * Math.sin(theta);
          const p = Math.random();
          const col = p < 0.4 ? cBlue : p < 0.8 ? cPure : cWarm;
          const bri = 0.55 + Math.random() * 0.45;
          sCol[i * 3] = col.r * bri;
          sCol[i * 3 + 1] = col.g * bri;
          sCol[i * 3 + 2] = col.b * bri;
        }
        const starGeo = new THREE.BufferGeometry();
        starGeo.setAttribute("position", new THREE.BufferAttribute(sPos, 3));
        starGeo.setAttribute("color", new THREE.BufferAttribute(sCol, 3));
        starGroup.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ size: 1.45, vertexColors: true, transparent: true, opacity: 0.9, depthWrite: false })));
        scene.add(starGroup);

        const earthGroup = new THREE.Group();
        scene.add(earthGroup);

        const { earthAlbedoMap, earthDataMap, earthCloudMap } = createEarthAssets();
        const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());

        const earthMat = new THREE.ShaderMaterial({
          uniforms: {
            uAlbedoMap: { value: earthAlbedoMap },
            uNormalMap: { value: earthAlbedoMap },
            uSpecularMap: { value: earthDataMap },
            uNightMap: { value: earthDataMap },
            uCloudMap: { value: earthCloudMap },
            uDataMap: { value: earthDataMap },
            uHasRealNormal: { value: 0.0 },
            uHasRealSpecular: { value: 0.0 },
            uHasRealNight: { value: 0.0 },
            uHasRealAlbedo: { value: 0.0 },
            uSunDir: { value: sunDir },
            uTime: { value: 0 },
            uOpacity: { value: 1.0 },
          },
          transparent: true,
          depthWrite: true,
          vertexShader: `
            varying vec2 vUv;
            varying vec3 vWorldPos;
            varying vec3 vWorldNormal;
            void main() {
              vUv = uv;
              vec4 wp = modelMatrix * vec4(position, 1.0);
              vWorldPos = wp.xyz;
              vWorldNormal = normalize(mat3(modelMatrix) * normal);
              gl_Position = projectionMatrix * viewMatrix * wp;
            }
          `,
          fragmentShader: `
            uniform sampler2D uAlbedoMap;
            uniform sampler2D uNormalMap;
            uniform sampler2D uSpecularMap;
            uniform sampler2D uNightMap;
            uniform sampler2D uCloudMap;
            uniform sampler2D uDataMap;
            uniform float uHasRealNormal;
            uniform float uHasRealSpecular;
            uniform float uHasRealNight;
            uniform float uHasRealAlbedo;
            uniform vec3 uSunDir;
            uniform float uTime;
            uniform float uOpacity;
            varying vec2 vUv;
            varying vec3 vWorldPos;
            varying vec3 vWorldNormal;

            void main() {
              vec3 geoN = normalize(vWorldNormal);
              vec3 V = normalize(cameraPosition - vWorldPos);
              vec3 L = normalize(uSunDir);
              vec4 alb = texture2D(uAlbedoMap, vUv);
              vec4 dat = texture2D(uDataMap, vUv);
              vec4 cld = texture2D(uCloudMap, vUv);
              float cloudAlpha = cld.r * cld.a;

              vec3 refUp = abs(geoN.y) > 0.96 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
              vec3 T = normalize(cross(refUp, geoN));
              vec3 B = normalize(cross(geoN, T));
              float poleFade = smoothstep(0.96, 0.65, abs(geoN.y));
              vec3 N = geoN;
              if (uHasRealNormal > 0.5) {
                vec3 tNorm = texture2D(uNormalMap, vUv).xyz * 2.0 - 1.0;
                tNorm.xy *= 1.35 * poleFade;
                N = normalize(T * tNorm.x + B * tNorm.y + geoN * tNorm.z);
              } else {
                vec2 texel = vec2(1.0 / 512.0, 1.0 / 256.0);
                float hL = texture2D(uAlbedoMap, vUv - vec2(texel.x, 0.0)).a;
                float hR = texture2D(uAlbedoMap, vUv + vec2(texel.x, 0.0)).a;
                float hD = texture2D(uAlbedoMap, vUv - vec2(0.0, texel.y)).a;
                float hU = texture2D(uAlbedoMap, vUv + vec2(0.0, texel.y)).a;
                N = normalize(geoN + (T * (hL - hR) + B * (hD - hU)) * 3.0 * poleFade);
              }

              float ndotl = dot(N, L);
              float geoNdotl = dot(geoN, L);
              float dayFactor = smoothstep(-0.14, 0.24, ndotl);
              float cloudShadow = 1.0 - cloudAlpha * 0.34 * dayFactor;
              float oceanMask = uHasRealSpecular > 0.5 ? texture2D(uSpecularMap, vUv).r : dat.g;
              vec3 LV = L + V;
              vec3 H = length(LV) > 0.001 ? normalize(LV) : N;
              float spec = pow(max(dot(N, H), 0.0), 42.0) * oceanMask * dayFactor * (1.0 - cloudAlpha * 0.85);
              float twilight = exp(-pow((geoNdotl + 0.02) * 7.2, 2.0));
              vec3 twilightTint = vec3(0.95, 0.45, 0.18) * twilight * 0.22;
              float fresnel = pow(1.0 - max(dot(geoN, V), 0.0), 3.4);
              vec3 rimColor = vec3(0.22, 0.68, 1.0) * fresnel * (0.20 + 0.80 * smoothstep(-0.3, 0.5, geoNdotl));
              vec3 dayColor = alb.rgb * (0.12 + 1.10 * max(ndotl, 0.0)) * cloudShadow;
              vec3 nightBase = alb.rgb * 0.03 + vec3(0.008, 0.02, 0.05);
              float nightMask = smoothstep(0.10, -0.22, geoNdotl);
              vec3 cityCol = uHasRealNight > 0.5 ? texture2D(uNightMap, vUv).rgb * 1.45 : vec3(1.0, 0.72, 0.32) * dat.r * 1.35;
              vec3 cityLights = cityCol * nightMask * (1.0 - cloudAlpha * 0.62);

              vec3 finalColor = mix(nightBase, dayColor, dayFactor)
                              + vec3(0.88, 0.95, 1.0) * spec * 0.58
                              + twilightTint + rimColor + cityLights;
              gl_FragColor = vec4(finalColor, uOpacity + uHasRealAlbedo * 0.0 + uTime * 0.0);
            }
          `,
        });
        earthGroup.add(new THREE.Mesh(new THREE.SphereGeometry(EARTH_R, 96, 64), earthMat));

        const cloudMat = new THREE.ShaderMaterial({
          uniforms: { uCloudMap: { value: earthCloudMap }, uSunDir: { value: sunDir }, uOpacity: { value: 1.0 } },
          transparent: true,
          depthWrite: false,
          vertexShader: `
            varying vec2 vUv;
            varying vec3 vWorldNormal;
            void main() {
              vUv = uv;
              vWorldNormal = normalize(mat3(modelMatrix) * normal);
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `,
          fragmentShader: `
            uniform sampler2D uCloudMap;
            uniform vec3 uSunDir;
            uniform float uOpacity;
            varying vec2 vUv;
            varying vec3 vWorldNormal;
            void main() {
              vec3 N = normalize(vWorldNormal);
              float ndotl = dot(N, normalize(uSunDir));
              vec4 cld = texture2D(uCloudMap, vUv);
              float cAlpha = cld.r * cld.a;
              if (cAlpha < 0.03) discard;
              float day = smoothstep(-0.18, 0.28, ndotl);
              float twilight = exp(-pow((ndotl + 0.04) * 6.5, 2.0));
              vec3 col = mix(vec3(0.05, 0.09, 0.18), vec3(0.96, 0.98, 1.0), day) + vec3(0.95, 0.55, 0.28) * twilight * 0.28;
              gl_FragColor = vec4(col, cAlpha * 0.72 * uOpacity);
            }
          `,
        });
        earthGroup.add(new THREE.Mesh(new THREE.SphereGeometry(EARTH_R + 0.65, 72, 48), cloudMat));

        const atmoMat = new THREE.ShaderMaterial({
          uniforms: { uSunDir: { value: sunDir }, uOpacity: { value: 1.0 } },
          side: THREE.BackSide,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          vertexShader: `
            varying vec3 vWorldPos;
            varying vec3 vWorldNormal;
            void main() {
              vec4 wp = modelMatrix * vec4(position, 1.0);
              vWorldPos = wp.xyz;
              vWorldNormal = normalize(mat3(modelMatrix) * normal);
              gl_Position = projectionMatrix * viewMatrix * wp;
            }
          `,
          fragmentShader: `
            uniform vec3 uSunDir;
            uniform float uOpacity;
            varying vec3 vWorldPos;
            varying vec3 vWorldNormal;
            void main() {
              vec3 N = normalize(vWorldNormal);
              vec3 V = normalize(cameraPosition - vWorldPos);
              float ndotv = -dot(N, V);
              float limb = pow(smoothstep(0.0, 0.43, ndotv), 2.3) * (1.0 - smoothstep(0.45, 0.85, ndotv));
              float sunMask = 0.22 + 0.78 * smoothstep(-0.35, 0.55, dot(N, normalize(uSunDir)));
              vec3 glowCol = mix(vec3(0.08, 0.38, 0.92), vec3(0.24, 0.85, 0.98), limb);
              gl_FragColor = vec4(glowCol, limb * sunMask * 0.78 * uOpacity);
            }
          `,
        });
        earthGroup.add(new THREE.Mesh(new THREE.SphereGeometry(EARTH_R + 5.2, 64, 48), atmoMat));

        const beaconGroup = new THREE.Group();
        beaconGroup.position.copy(targetNormal.clone().multiplyScalar(EARTH_R + 0.16));
        beaconGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), targetNormal);
        const earthBeaconRings: { mesh: ThreeTypes.Mesh; mat: ThreeTypes.MeshBasicMaterial; baseOp: number; idx: number }[] = [];
        [
          { r: 1.55, tube: 0.055, color: visualTokens.hexAtlantisCyan, op: 0.82 },
          { r: 2.65, tube: 0.045, color: visualTokens.hexOrichalcum, op: 0.65 },
          { r: 3.9, tube: 0.03, color: visualTokens.hexSkyBlue, op: 0.35 },
        ].forEach((spec, idx) => {
          const mat = new THREE.MeshBasicMaterial({ color: spec.color, transparent: true, opacity: spec.op, depthWrite: false });
          const ring = new THREE.Mesh(new THREE.TorusGeometry(spec.r, spec.tube, 8, 64), mat);
          ring.rotation.x = Math.PI / 2;
          beaconGroup.add(ring);
          earthBeaconRings.push({ mesh: ring, mat, baseOp: spec.op, idx });
        });
        earthGroup.add(beaconGroup);

        const texLoader = new THREE.TextureLoader();
        texLoader.setCrossOrigin("anonymous");
        const loadTex = (url: string, cb: (t: ThreeTypes.Texture) => void, repeat = false) => {
          texLoader.load(
            url,
            (tex) => {
              if (disposed) {
                tex.dispose();
                return;
              }
              tex.anisotropy = maxAniso;
              tex.wrapS = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
              tex.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
              tex.needsUpdate = true;
              cb(tex);
            },
            undefined,
            () => {},
          );
        };
        loadTex("https://cdn.jsdelivr.net/gh/mrdoob/three.js@r128/examples/textures/planets/earth_atmos_2048.jpg", (t) => {
          earthMat.uniforms.uAlbedoMap.value = t;
          earthMat.uniforms.uHasRealAlbedo.value = 1.0;
        });
        loadTex("https://cdn.jsdelivr.net/gh/mrdoob/three.js@r128/examples/textures/planets/earth_normal_2048.jpg", (t) => {
          earthMat.uniforms.uNormalMap.value = t;
          earthMat.uniforms.uHasRealNormal.value = 1.0;
        });
        loadTex("https://cdn.jsdelivr.net/gh/mrdoob/three.js@r128/examples/textures/planets/earth_specular_2048.jpg", (t) => {
          earthMat.uniforms.uSpecularMap.value = t;
          earthMat.uniforms.uHasRealSpecular.value = 1.0;
        });
        loadTex("https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-night.jpg", (t) => {
          earthMat.uniforms.uNightMap.value = t;
          earthMat.uniforms.uHasRealNight.value = 1.0;
        });
        loadTex("https://cdn.jsdelivr.net/gh/mrdoob/three.js@r128/examples/textures/planets/earth_clouds_1024.png", (t) => {
          earthMat.uniforms.uCloudMap.value = t;
          cloudMat.uniforms.uCloudMap.value = t;
        }, true);

        // ==================== OCEAN & ATLANTIS ====================
        const { stoneMap, stoneBump, goldMap, particleMap, bubbleMap, waterNormalFallback } = createProceduralTextures();

        const stoneMat = new THREE.MeshStandardMaterial({ map: stoneMap, bumpMap: stoneBump, bumpScale: 0.12, roughness: 0.62, metalness: 0.14 });
        const darkStoneMat = new THREE.MeshStandardMaterial({ map: stoneMap, color: visualTokens.hexStoneDark, bumpMap: stoneBump, bumpScale: 0.15, roughness: 0.7, metalness: 0.2 });
        const goldMat = new THREE.MeshStandardMaterial({ map: goldMap, color: visualTokens.hexGoldTint, roughness: 0.26, metalness: 0.88, emissive: visualTokens.hexGoldWarm, emissiveIntensity: 0.35 });
        const cyanEmissiveMat = new THREE.MeshStandardMaterial({ color: visualTokens.hexCyanBright, emissive: visualTokens.hexAtlantisCyan, emissiveIntensity: 2.1, roughness: 0.18, metalness: 0.1 });
        const goldEmissiveMat = new THREE.MeshStandardMaterial({ color: visualTokens.hexGoldEmissive, emissive: visualTokens.hexOrichalcum, emissiveIntensity: 1.6, roughness: 0.2, metalness: 0.6 });

        scene.add(new THREE.HemisphereLight(visualTokens.hexHemiSky, visualTokens.hexHemiGround, 0.95));
        const moonLight = new THREE.DirectionalLight(visualTokens.hexMoonLight, 1.15);
        moonLight.position.set(28, 52, 22);
        const rimLight = new THREE.DirectionalLight(visualTokens.hexAtlantisCyan, 0.85);
        rimLight.position.set(-36, 18, -32);
        const coreGoldLight = new THREE.PointLight(visualTokens.hexCoreGoldLight, 3.6, 46, 1.5);
        coreGoldLight.position.set(0, 8.2, 0);
        const coreCyanLight = new THREE.PointLight(visualTokens.hexAtlantisCyan, 2.4, 58, 1.6);
        coreCyanLight.position.set(0, 3.5, 0);
        scene.add(moonLight, rimLight, coreGoldLight, coreCyanLight);

        const atlantisGroup = new THREE.Group();
        atlantisGroup.visible = false;
        scene.add(atlantisGroup);

        const oceanCeilingUniforms = {
          uTime: { value: 0 },
          uOpacity: { value: 1.0 },
          uWaterNormalMap: { value: waterNormalFallback as ThreeTypes.Texture },
          uSunDir: { value: new THREE.Vector3(0.52, 0.72, 0.46).normalize() },
        };
        const oceanCeilingMat = new THREE.ShaderMaterial({
          uniforms: oceanCeilingUniforms,
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          vertexShader: `
            uniform float uTime;
            varying vec3 vWorldPos;
            varying float vCrest;
            void main() {
              vec3 pos = position;
              vec2 p = pos.xy;
              float h = sin(dot(p, vec2(0.086, 0.051)) + uTime * 1.45) * 0.72
                      + sin(dot(p, vec2(-0.062, 0.078)) - uTime * 1.15) * 0.52
                      + sin(dot(p, vec2(0.034, -0.094)) + uTime * 1.95) * 0.34;
              pos.z += h;
              vCrest = h;
              vec4 wp = modelMatrix * vec4(pos, 1.0);
              vWorldPos = wp.xyz;
              gl_Position = projectionMatrix * viewMatrix * wp;
            }
          `,
          fragmentShader: `
            uniform float uTime;
            uniform float uOpacity;
            uniform sampler2D uWaterNormalMap;
            uniform vec3 uSunDir;
            varying vec3 vWorldPos;
            varying float vCrest;
            void main() {
              float dist = length(vWorldPos.xz);
              float isUnderwater = step(cameraPosition.y, vWorldPos.y);
              vec3 V = normalize(cameraPosition - vWorldPos);
              vec3 L = normalize(uSunDir);
              vec2 uv1 = vWorldPos.xz * 0.026 + vec2(uTime * 0.028, uTime * 0.017);
              vec2 uv2 = vWorldPos.xz * 0.052 + vec2(-uTime * 0.021, uTime * 0.031);
              vec3 n1 = texture2D(uWaterNormalMap, uv1).xyz * 2.0 - 1.0;
              vec3 n2 = texture2D(uWaterNormalMap, uv2).xyz * 2.0 - 1.0;
              vec3 waveN = normalize(vec3((n1.x + n2.x) * 0.65, 1.65, (n1.y + n2.y) * 0.65));
              float fresnel = 0.04 + 0.96 * pow(1.0 - max(dot(waveN, V), 0.0), 4.0);
              vec3 refl = reflect(-L, waveN);
              float sunGlint = pow(max(dot(refl, V), 0.0), 120.0);
              vec3 topCol = mix(vec3(0.02, 0.14, 0.28), vec3(0.32, 0.68, 0.92), fresnel * 0.85) + vec3(1.0, 0.94, 0.8) * sunGlint * 1.5;
              vec3 underN = normalize(vec3(waveN.x * 0.9, -1.0, waveN.z * 0.9));
              float snellWindow = smoothstep(0.22, 0.86, max(0.0, dot(underN, V)));
              vec3 underCol = mix(vec3(0.015, 0.085, 0.16), vec3(0.18, 0.74, 0.90), snellWindow * 0.85);
              vec3 col = mix(topCol, underCol, isUnderwater);
              float edgeAlpha = (1.0 - smoothstep(120.0, 210.0, dist)) * mix(0.92, 0.78, isUnderwater);
              gl_FragColor = vec4(col, edgeAlpha * uOpacity + vCrest * 0.0);
            }
          `,
        });
        const oceanCeilingMesh = new THREE.Mesh(new THREE.PlaneGeometry(420, 420, 96, 96), oceanCeilingMat);
        oceanCeilingMesh.rotation.x = -Math.PI / 2;
        oceanCeilingMesh.position.y = 48.0;
        atlantisGroup.add(oceanCeilingMesh);

        const underwaterRayUniforms = { uTime: { value: 0 } };
        const uwRayMat = new THREE.ShaderMaterial({
          uniforms: underwaterRayUniforms,
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
          fragmentShader: `
            uniform float uTime; varying vec2 vUv;
            void main() {
              float fadeY = smoothstep(0.0, 0.25, vUv.y) * (1.0 - smoothstep(0.55, 1.0, vUv.y));
              float shimmer = 0.6 + 0.4 * sin(vUv.x * 24.0 + uTime * 0.9);
              gl_FragColor = vec4(mix(vec3(0.08, 0.55, 0.78), vec3(0.45, 0.95, 1.0), vUv.y), fadeY * shimmer * 0.13);
            }
          `,
        });
        [
          [-16, 26, 12, 0.18, 0.12],
          [18, 27, -14, -0.16, 0.14],
          [-24, 28, -20, 0.14, -0.15],
          [26, 26, 18, -0.15, -0.12],
          [0, 29, 26, 0.06, -0.18],
        ].forEach(([rx, ry, rz, rotX, rotZ]) => {
          const shaft = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 8.5, 48, 24, 1, true), uwRayMat);
          shaft.position.set(rx, ry, rz);
          shaft.rotation.set(rotX, 0, rotZ);
          atlantisGroup.add(shaft);
        });

        const oceanUniforms = {
          uTime: { value: 0 },
          uWaterNormalMap: { value: waterNormalFallback as ThreeTypes.Texture },
          uDeepColor: { value: new THREE.Color(visualTokens.hexAbyssDepth) },
          uMidColor: { value: new THREE.Color(visualTokens.hexOceanSurface) },
          uGlowColor: { value: new THREE.Color(visualTokens.hexAtlantisCyan) },
          uGoldColor: { value: new THREE.Color(visualTokens.hexOrichalcum) },
        };
        loadTex("https://cdn.jsdelivr.net/gh/mrdoob/three.js@r128/examples/textures/waternormals.jpg", (t) => {
          oceanCeilingUniforms.uWaterNormalMap.value = t;
          oceanUniforms.uWaterNormalMap.value = t;
        }, true);

        const oceanMat = new THREE.ShaderMaterial({
          uniforms: oceanUniforms,
          transparent: true,
          vertexShader: `
            uniform float uTime; varying vec3 vWorldPos; varying float vWave;
            void main() {
              vec3 pos = position;
              float dist = length(pos.xz);
              float w = (sin(pos.x * 0.16 + pos.z * 0.11 - uTime * 1.1) * 0.14 + cos(pos.x * 0.23 - pos.z * 0.19 + uTime * 0.85) * 0.09) * smoothstep(4.0, 16.0, dist);
              pos.y += w; vWave = w;
              vec4 wp = modelMatrix * vec4(pos, 1.0); vWorldPos = wp.xyz;
              gl_Position = projectionMatrix * viewMatrix * wp;
            }
          `,
          fragmentShader: `
            uniform float uTime; uniform sampler2D uWaterNormalMap; uniform vec3 uDeepColor; uniform vec3 uMidColor; uniform vec3 uGlowColor; uniform vec3 uGoldColor;
            varying vec3 vWorldPos; varying float vWave;
            vec2 hash22(vec2 p) {
              vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
              p3 += dot(p3, p3.yzx + 33.33);
              return fract((p3.xx + p3.yz) * p3.zy);
            }
            float voronoiCaustic(vec2 uv, float t) {
              vec2 i = floor(uv); vec2 f = fract(uv); float minD = 1.0;
              for (int y = -1; y <= 1; y++) {
                for (int x = -1; x <= 1; x++) {
                  vec2 nb = vec2(float(x), float(y));
                  vec2 pt = 0.5 + 0.42 * sin(t * 0.85 + 6.2831 * hash22(i + nb));
                  minD = min(minD, length(nb + pt - f));
                }
              }
              return pow(clamp(minD, 0.0, 1.0), 3.6);
            }
            void main() {
              float dist = length(vWorldPos.xz);
              float caustic = voronoiCaustic(vWorldPos.xz * 0.14 + vec2(uTime * 0.06, -uTime * 0.04), uTime) * 0.65 + voronoiCaustic(vWorldPos.xz * 0.21 + vec2(-uTime * 0.05, uTime * 0.07), uTime * 1.15) * 0.55;
              vec3 wn = texture2D(uWaterNormalMap, vWorldPos.xz * 0.03 + vec2(uTime * 0.02, -uTime * 0.015)).xyz * 2.0 - 1.0;
              float ripple = pow(max(0.0, wn.z * 0.5 + wn.x * 0.5), 4.0) * 0.12;
              float canal1 = exp(-pow((dist - 11.4) * 0.65, 2.0));
              float canal2 = exp(-pow((dist - 23.4) * 0.65, 2.0));
              float centerGlow = exp(-dist * 0.07);
              vec3 col = mix(uDeepColor, uMidColor, clamp(0.28 + vWave * 1.2 + centerGlow * 0.65, 0.0, 1.0)) + uGlowColor * (caustic * 0.34 + ripple + canal1 * 0.52 + canal2 * 0.36) + uGoldColor * (centerGlow * 0.22);
              col = mix(col, vec3(0.0118, 0.043, 0.078), smoothstep(46.0, 136.0, dist));
              gl_FragColor = vec4(col, 0.95);
            }
          `,
        });
        const oceanMesh = new THREE.Mesh(new THREE.CircleGeometry(155, 96), oceanMat);
        oceanMesh.rotation.x = -Math.PI / 2;
        oceanMesh.position.y = -0.35;
        atlantisGroup.add(oceanMesh);

        [11.4, 23.4].forEach((r) => {
          const conduit = new THREE.Mesh(new THREE.TorusGeometry(r, 0.14, 10, 96), cyanEmissiveMat);
          conduit.rotation.x = Math.PI / 2;
          conduit.position.y = -0.22;
          atlantisGroup.add(conduit);
        });

        // Rings & Architecture
        const a1 = new THREE.Mesh(new THREE.CylinderGeometry(9.4, 10.1, 1.4, 64), darkStoneMat);
        a1.position.y = 0.2;
        const a2 = new THREE.Mesh(new THREE.CylinderGeometry(7.9, 8.4, 1.15, 64), stoneMat);
        a2.position.y = 1.35;
        const a3 = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.7, 0.9, 64), stoneMat);
        a3.position.y = 2.3;
        atlantisGroup.add(a1, a2, a3);

        [{ r: 9.45, y: 0.9, tube: 0.11 }, { r: 7.95, y: 1.92, tube: 0.1 }, { r: 5.25, y: 2.75, tube: 0.12 }].forEach((t) => {
          const trim = new THREE.Mesh(new THREE.TorusGeometry(t.r, t.tube, 10, 72), goldMat);
          trim.rotation.x = Math.PI / 2;
          trim.position.y = t.y;
          atlantisGroup.add(trim);
        });

        const ring2 = createRingIslandMesh(21.2, 13.6, 1.25, stoneMat, 0.22);
        ring2.position.y = -0.25;
        const ring3 = createRingIslandMesh(31.6, 25.6, 1.05, darkStoneMat, 0.2);
        ring3.position.y = -0.3;
        atlantisGroup.add(ring2, ring3);

        for (let i = 0; i < 4; i++) {
          const bg = new THREE.Group();
          bg.rotation.y = (i * Math.PI) / 2;
          [{ x: 11.4, len: 5.4 }, { x: 23.4, len: 5.8 }].forEach((span) => {
            const deck = new THREE.Mesh(new THREE.BoxGeometry(span.len, 0.55, 3.2), stoneMat);
            deck.position.set(span.x, 1.05, 0);
            bg.add(deck);
            [-1.45, 1.45].forEach((zOff) => {
              const rail = new THREE.Mesh(new THREE.BoxGeometry(span.len, 0.36, 0.22), goldMat);
              rail.position.set(span.x, 1.46, zOff);
              const strip = new THREE.Mesh(new THREE.BoxGeometry(span.len * 0.92, 0.08, 0.08), cyanEmissiveMat);
              strip.position.set(span.x, 1.15, zOff * 1.08);
              bg.add(rail, strip);
            });
          });
          // Archway
          const arch = new THREE.Group();
          const pGeo = new THREE.BoxGeometry(1.15, 4.4, 1.35);
          const lP = new THREE.Mesh(pGeo, stoneMat);
          lP.position.set(-2.25, 2.2, 0);
          const rP = new THREE.Mesh(pGeo, stoneMat);
          rP.position.set(2.25, 2.2, 0);
          const lintel = new THREE.Mesh(new THREE.BoxGeometry(6.3, 0.85, 1.6), stoneMat);
          lintel.position.set(0, 4.75, 0);
          const crown = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.24, 1.75), goldMat);
          crown.position.set(0, 5.26, 0);
          arch.add(lP, rP, lintel, crown);
          arch.position.set(28.6, 0.95, 0);
          arch.rotation.y = Math.PI / 2;
          bg.add(arch);
          atlantisGroup.add(bg);
        }

        for (let i = 0; i < 16; i++) {
          const a = (i / 16) * Math.PI * 2 + Math.PI / 16;
          const col = createClassicalColumn(4.8, 0.32, stoneMat, goldMat);
          col.position.set(Math.cos(a) * 6.85, 1.9, Math.sin(a) * 6.85);
          atlantisGroup.add(col);
        }
        const entab = createRingIslandMesh(7.45, 6.25, 0.65, stoneMat, 0.08);
        entab.position.y = 6.72;
        atlantisGroup.add(entab);

        const beacons: ThreeTypes.Mesh[] = [];
        for (let q = 0; q < 4; q++) {
          const baseAngle = q * (Math.PI / 2);
          for (let j = 0; j < 9; j++) {
            const a = baseAngle + 0.19 + (j / 8) * (Math.PI / 2 - 0.38);
            const col = createClassicalColumn(3.35, 0.25, stoneMat, goldMat);
            col.position.set(Math.cos(a) * 15.2, 1.2, Math.sin(a) * 15.2);
            atlantisGroup.add(col);
          }
          const diagA = baseAngle + Math.PI / 4;
          const zig = new THREE.Group();
          [
            { w: 4.8, h: 0.75, y: 0.375 },
            { w: 3.7, h: 0.75, y: 1.125 },
            { w: 2.6, h: 0.72, y: 1.86 },
            { w: 1.6, h: 0.65, y: 2.54 },
          ].forEach((t) => {
            const b = new THREE.Mesh(new THREE.BoxGeometry(t.w, t.h, t.w), stoneMat);
            b.position.y = t.y;
            zig.add(b);
          });
          const cry = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), cyanEmissiveMat);
          cry.position.y = 3.55;
          zig.add(cry);
          beacons.push(cry);
          zig.position.set(Math.cos(diagA) * 18.4, 1.2, Math.sin(diagA) * 18.4);
          zig.rotation.y = -diagA;
          atlantisGroup.add(zig);
        }

        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
          const ob = new THREE.Group();
          const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.8, 1.7), stoneMat);
          plinth.position.y = 0.4;
          const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.64, 4.6, 4), stoneMat);
          shaft.rotation.y = Math.PI / 4;
          shaft.position.y = 3.1;
          const tip = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.9, 4), goldMat);
          tip.rotation.y = Math.PI / 4;
          tip.position.y = 5.85;
          const g1 = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.6, 0.82), cyanEmissiveMat);
          g1.position.y = 3.0;
          ob.add(plinth, shaft, tip, g1);
          ob.position.set(Math.cos(a) * 28.6, 0.95, Math.sin(a) * 28.6);
          ob.rotation.y = -a;
          atlantisGroup.add(ob);
        }

        // Central Astrolabe
        const crystalGroup = new THREE.Group();
        crystalGroup.position.set(0, 7.6, 0);
        atlantisGroup.add(crystalGroup);
        const gyroRings: { mesh: ThreeTypes.Group; idx: number }[] = [];
        [
          { r: 3.15, tube: 0.11, rot: [0.4, 0, 0.2] },
          { r: 2.55, tube: 0.095, rot: [1.1, 0.6, 0] },
          { r: 1.95, tube: 0.08, rot: [0.2, 1.2, 0.8] },
        ].forEach((spec, idx) => {
          const rg = new THREE.Group();
          rg.add(new THREE.Mesh(new THREE.TorusGeometry(spec.r, spec.tube, 14, 72), goldMat));
          rg.rotation.set(spec.rot[0], spec.rot[1], spec.rot[2]);
          crystalGroup.add(rg);
          gyroRings.push({ mesh: rg, idx });
        });
        crystalGroup.add(
          new THREE.Mesh(new THREE.OctahedronGeometry(1.12, 0), cyanEmissiveMat),
          new THREE.Mesh(new THREE.IcosahedronGeometry(1.48, 0), new THREE.MeshBasicMaterial({ color: visualTokens.hexGoldTint, wireframe: true, transparent: true, opacity: 0.72 })),
          new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 20), goldEmissiveMat),
        );

        const godRayUniforms = {
          uTime: { value: 0 },
          uColorA: { value: new THREE.Color(visualTokens.hexAtlantisCyan) },
          uColorB: { value: new THREE.Color(visualTokens.hexOrichalcum) },
        };
        const godRayMat = new THREE.ShaderMaterial({
          uniforms: godRayUniforms,
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          blending: THREE.AdditiveBlending,
          vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
          fragmentShader: `
            uniform float uTime; uniform vec3 uColorA; uniform vec3 uColorB; varying vec2 vUv;
            void main() {
              float vf = smoothstep(0.0, 0.18, vUv.y) * (1.0 - smoothstep(0.28, 1.0, vUv.y));
              float st = 0.55 + 0.45 * sin(vUv.x * 37.699 + uTime * 0.75);
              gl_FragColor = vec4(mix(uColorB, uColorA, smoothstep(0.0, 0.55, vUv.y)), vf * st * 0.24);
            }
          `,
        });
        const rayOuter = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 2.2, 34, 48, 1, true), godRayMat);
        rayOuter.position.set(0, 21.5, 0);
        atlantisGroup.add(rayOuter);

        // Orbital outer rings (stationary)
        [37.5, 42.0, 46.5].forEach((r, idx) => {
          const ring = new THREE.Mesh(
            new THREE.TorusGeometry(r, 0.08, 8, 128),
            new THREE.MeshBasicMaterial({ color: idx === 1 ? visualTokens.hexOrichalcum : visualTokens.hexAtlantisCyan, transparent: true, opacity: 0.24 }),
          );
          ring.rotation.x = Math.PI / 2 + (idx - 1) * 0.16;
          ring.position.y = 5.0;
          atlantisGroup.add(ring);
        });

        // Particles & Bubbles
        const pCount = 1200;
        const pPos = new Float32Array(pCount * 3);
        const pCol = new Float32Array(pCount * 3);
        const cCyan = new THREE.Color(visualTokens.hexAtlantisCyan);
        const cGold = new THREE.Color(visualTokens.hexOrichalcum);
        const cWhite = new THREE.Color(visualTokens.hexParticleWhite);
        for (let i = 0; i < pCount; i++) {
          const rad = 3.5 + Math.random() * 58;
          const th = Math.random() * Math.PI * 2;
          pPos[i * 3] = Math.cos(th) * rad;
          pPos[i * 3 + 1] = -0.5 + Math.random() * 44;
          pPos[i * 3 + 2] = Math.sin(th) * rad;
          const pick = Math.random();
          const ch = pick < 0.62 ? cCyan : pick < 0.88 ? cGold : cWhite;
          pCol[i * 3] = ch.r;
          pCol[i * 3 + 1] = ch.g;
          pCol[i * 3 + 2] = ch.b;
        }
        const pGeo = new THREE.BufferGeometry();
        pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
        pGeo.setAttribute("color", new THREE.BufferAttribute(pCol, 3));
        const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({ size: 0.56, map: particleMap, vertexColors: true, transparent: true, opacity: 0.82, depthWrite: false, blending: THREE.AdditiveBlending }));
        atlantisGroup.add(particles);

        const bCount = 600;
        const bPos = new Float32Array(bCount * 3);
        for (let i = 0; i < bCount; i++) {
          const rad = 4 + Math.random() * 68;
          const th = Math.random() * Math.PI * 2;
          bPos[i * 3] = Math.cos(th) * rad;
          bPos[i * 3 + 1] = Math.random() * 48;
          bPos[i * 3 + 2] = Math.sin(th) * rad;
        }
        const bGeo = new THREE.BufferGeometry();
        bGeo.setAttribute("position", new THREE.BufferAttribute(bPos, 3));
        const bubbles = new THREE.Points(bGeo, new THREE.PointsMaterial({ size: 0.45, map: bubbleMap, transparent: true, opacity: 0.62, depthWrite: false }));
        atlantisGroup.add(bubbles);

        const underwaterPosCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-28, 63, 58),
          new THREE.Vector3(-18, 42, 45),
          new THREE.Vector3(14, 27, 48),
          new THREE.Vector3(44, 15.5, 18),
          new THREE.Vector3(22, 9.2, 2.2),
          new THREE.Vector3(1.3, 7.6, 0.2),
        ]);
        const underwaterLookCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(0, 44, 0),
          new THREE.Vector3(0, 12, 0),
          new THREE.Vector3(0, 5.2, 0),
          new THREE.Vector3(0, 4.6, 0),
          new THREE.Vector3(0, 6.4, 0),
          new THREE.Vector3(0, 7.6, 0),
        ]);

        // ==================== CHOREOGRAPHY STATE ====================
        let state: "playing" | "done" = "playing";
        let isRunning = true;
        let progress = 0;
        let targetProgress = 0;
        const totalDuration = 10.2;
        let pausedLocal = false;
        let fastForward = false;
        let isDragging = false;
        let dragLast = { x: 0, y: 0 };
        let userYaw = 0;
        let userPitch = 0;
        const mouseNdc = { x: 0, y: 0 };
        const smoothMouse = { x: 0, y: 0 };
        let clockStart = performance.now();
        let lastTime = clockStart;
        let touchStartY: number | null = null;
        let lastStageIdx = -1;

        const cSpace = new THREE.Color(visualTokens.hexSpaceVoid);
        const cOceanSurface = new THREE.Color(visualTokens.hexOceanSurface);
        const cAbyss = new THREE.Color(visualTokens.hexAbyssDepth);
        const bgCol = new THREE.Color();

        const updateHud = (p: number) => {
          let stageIdx = 0;
          if (p >= 0.84) stageIdx = 3;
          else if (p >= 0.58) stageIdx = 2;
          else if (p >= 0.42) stageIdx = 1;

          if (stageIdx !== lastStageIdx) {
            lastStageIdx = stageIdx;
            setActiveStage(stageIdx);
            if (leftTelRef.current) leftTelRef.current.textContent = introCopy.leftTelemetry[stageIdx];
            if (rightTelRef.current) rightTelRef.current.textContent = introCopy.rightTelemetry[stageIdx];
            if (stageDotRef.current) {
              stageDotRef.current.style.backgroundColor = stageIdx === 3 ? visualTokens.orichalcum : visualTokens.atlantisCyan;
            }
          }

          if (telemetryRef.current) {
            if (p < 0.45) {
              const altKm = Math.round(420 * (1 - p / 0.45));
              telemetryRef.current.textContent = `${introCopy.stageBadge1} // ORBITAL EARTH · ALT +${Math.max(2, altKm)} KM`;
            } else if (p < 0.59) {
              const depthM = Math.round(((p - 0.45) / 0.14) * 850);
              telemetryRef.current.textContent = `${introCopy.stageBadge2} // OCEAN DESCENT · -${depthM} M`;
            } else if (p < 0.86) {
              const depthM = Math.round(850 + ((p - 0.59) / 0.27) * 450);
              telemetryRef.current.textContent = `${introCopy.stageBadge3} // ATLANTIS SANCTUARY · -${depthM} M`;
            } else {
              telemetryRef.current.textContent = `${introCopy.stageBadge4} // CORE PORTAL · ENTERING ATLANTIS.OS`;
            }
          }
          if (ringRef.current) {
            ringRef.current.setAttribute("stroke-dashoffset", String((69.115 * (1 - p)).toFixed(2)));
          }
          if (pctRef.current) {
            pctRef.current.textContent = `${Math.round(p * 100)}%`;
          }
        };

        const animate = (now: number) => {
          if (!isRunning || disposed || !renderer) return;
          rafId = requestAnimationFrame(animate);

          const dt = Math.min(0.05, (now - lastTime) / 1000);
          lastTime = now;
          const elapsed = (now - clockStart) / 1000;

          if (!pausedLocal && !isDragging) {
            const startRamp = Math.min(1, elapsed / 0.95);
            const speedScale = fastForward ? 2.9 : 0.35 + 0.65 * startRamp;
            targetProgress = Math.min(1, targetProgress + (dt / totalDuration) * speedScale);
          }
          progress += (targetProgress - progress) * Math.min(1, dt * 6.5);
          if (targetProgress >= 1 && progress >= 0.996) progress = 1;

          earthMat.uniforms.uTime.value = elapsed;
          earthBeaconRings.forEach((item) => {
            const s = 1 + 0.12 * Math.sin(elapsed * 2.4 - item.idx * 0.9);
            item.mesh.scale.set(s, s, 1);
            item.mat.opacity = item.baseOp * (0.72 + 0.28 * Math.sin(elapsed * 2.4 - item.idx * 0.9));
          });

          if (atlantisGroup.visible) {
            oceanUniforms.uTime.value = elapsed;
            oceanCeilingUniforms.uTime.value = elapsed;
            godRayUniforms.uTime.value = elapsed;
            underwaterRayUniforms.uTime.value = elapsed;
            crystalGroup.position.y = 7.6 + Math.sin(elapsed * 1.15) * 0.28;
            gyroRings.forEach((g) => {
              const dir = g.idx % 2 === 0 ? 1 : -1;
              g.mesh.rotation.x += dt * (0.2 + g.idx * 0.09) * dir;
              g.mesh.rotation.y += dt * (0.26 - g.idx * 0.04);
              g.mesh.rotation.z += dt * 0.12 * dir;
            });
            beacons.forEach((b, i) => {
              b.rotation.y += dt * 0.75;
              b.position.y = 3.55 + Math.sin(elapsed * 1.8 + i) * 0.14;
            });
            const pArr = particles.geometry.attributes.position.array as Float32Array;
            for (let i = 0; i < pArr.length; i += 3) {
              pArr[i + 1] += dt * 0.42;
              if (pArr[i + 1] > 44) pArr[i + 1] = -0.4;
            }
            particles.geometry.attributes.position.needsUpdate = true;
            const bArr = bubbles.geometry.attributes.position.array as Float32Array;
            for (let i = 0; i < bArr.length; i += 3) {
              bArr[i + 1] += dt * 2.15;
              bArr[i] += Math.sin(elapsed * 2.0 + i) * dt * 0.15;
              if (bArr[i + 1] > 48) bArr[i + 1] = -0.5;
            }
            bubbles.geometry.attributes.position.needsUpdate = true;
          }

          smoothMouse.x += (mouseNdc.x - smoothMouse.x) * Math.min(1, dt * 3.2);
          smoothMouse.y += (mouseNdc.y - smoothMouse.y) * Math.min(1, dt * 3.2);
          if (!isDragging && !pausedLocal) {
            const decay = Math.exp(-dt * 1.45);
            userYaw *= decay;
            userPitch *= decay;
          }

          const earthFade = 1 - smoothstep(0.42, 0.46, progress);
          earthGroup.visible = progress < 0.46;
          earthMat.uniforms.uOpacity.value = earthFade;
          cloudMat.uniforms.uOpacity.value = earthFade;
          atmoMat.uniforms.uOpacity.value = earthFade;
          starGroup.visible = progress < 0.46;
          atlantisGroup.visible = progress >= 0.46;

          if (mistRef.current) {
            const mistIn = smoothstep(0.425, 0.458, progress);
            const mistOut = 1 - smoothstep(0.462, 0.515, progress);
            const mistOp = Math.max(0, mistIn * mistOut * 0.56);
            mistRef.current.style.opacity = mistOp.toFixed(3);
            mistRef.current.style.transform = `scale(${(1 + mistOp * 0.12).toFixed(3)})`;
          }

          if (progress < 0.43) {
            bgCol.copy(cSpace);
            sceneFog.density = 0.0011;
          } else if (progress < 0.54) {
            const k = smoothstep(0.43, 0.5, progress);
            bgCol.copy(cSpace).lerp(cOceanSurface, k);
            sceneFog.density = 0.0011 + k * 0.0085;
          } else {
            const k = smoothstep(0.54, 0.72, progress);
            bgCol.copy(cOceanSurface).lerp(cAbyss, k);
            sceneFog.density = 0.0096 + (1 - smoothstep(0.76, 0.96, progress)) * 0.0022;
          }
          scene.background = bgCol;
          sceneFog.color.copy(bgCol);

          const camPos = new THREE.Vector3();
          const lookAt = new THREE.Vector3();
          if (progress < 0.46) {
            const t1 = Math.max(0, Math.min(1, progress / 0.46));
            const easeOrbit = smoothstep(0, 1, t1);
            const camLon = 48 + (-36.5 - 48) * easeOrbit;
            const camLat = 14 + (24.5 - 14) * easeOrbit;
            const diveT = smoothstep(0.48, 1.0, t1);
            const orbitRadius = 136 - 34 * easeOrbit - 52.6 * diveT * diveT;
            const baseCam = latLonToVec3(camLat, camLon, orbitRadius);
            const yaw = userYaw - smoothMouse.x * 0.075 * (1 - diveT * 0.7);
            const pitch = userPitch + smoothMouse.y * 0.055 * (1 - diveT * 0.7);
            baseCam.applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
            const sideAxis = new THREE.Vector3().crossVectors(baseCam, new THREE.Vector3(0, 1, 0)).normalize();
            if (sideAxis.lengthSq() > 0.001) baseCam.applyAxisAngle(sideAxis, pitch);
            camPos.copy(baseCam);
            lookAt.set(0, 0, 0).lerp(targetNormal.clone().multiplyScalar(47.4), smoothstep(0.44, 0.96, t1));
            camera.fov = 44 + diveT * 10;
          } else {
            const u = Math.max(0, Math.min(1, (progress - 0.46) / 0.54));
            underwaterPosCurve.getPoint(u, camPos);
            underwaterLookCurve.getPoint(u, lookAt);
            const portalDamp = 1 - smoothstep(0.78, 0.98, u);
            const rel = camPos.clone().sub(lookAt);
            const yaw = (userYaw - smoothMouse.x * 0.09) * portalDamp;
            const pitch = (userPitch + smoothMouse.y * 0.06) * portalDamp;
            rel.applyAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
            const sideAxis = new THREE.Vector3().crossVectors(rel, new THREE.Vector3(0, 1, 0)).normalize();
            if (sideAxis.lengthSq() > 0.001) rel.applyAxisAngle(sideAxis, pitch);
            camPos.copy(lookAt).add(rel);
            const breachFov = (1 - smoothstep(0.0, 0.22, u)) * 7;
            const portalFov = smoothstep(0.75, 1.0, u) * 23;
            camera.fov = 45 + breachFov + portalFov;
          }

          camera.position.copy(camPos);
          camera.lookAt(lookAt);
          camera.updateProjectionMatrix();

          if (progress >= 0.9) {
            irisRef.current?.classList.add("iris-bloom");
            sectionRef.current?.classList.add("intro-diving");
          } else {
            irisRef.current?.classList.remove("iris-bloom");
            sectionRef.current?.classList.remove("intro-diving");
          }

          updateHud(progress);
          renderer.render(scene, camera);

          if (progress >= 0.996) {
            state = "done";
            isRunning = false;
            finishIntro();
          }
        };

        const onMouseMove = (e: MouseEvent) => {
          if (!isRunning) return;
          mouseNdc.x = (e.clientX / window.innerWidth) * 2 - 1;
          mouseNdc.y = (e.clientY / window.innerHeight) * 2 - 1;
          if (isDragging) {
            userYaw -= (e.clientX - dragLast.x) * 0.0045;
            userPitch = Math.max(-0.65, Math.min(0.65, userPitch - (e.clientY - dragLast.y) * 0.004));
            dragLast = { x: e.clientX, y: e.clientY };
          }
        };
        const onCanvasDown = (e: MouseEvent) => {
          if (e.button !== 0 || state !== "playing") return;
          isDragging = true;
          dragLast = { x: e.clientX, y: e.clientY };
        };
        const onMouseUp = () => {
          isDragging = false;
        };
        const onWheel = (e: WheelEvent) => {
          if (state !== "playing") return;
          targetProgress = Math.max(0, Math.min(1, targetProgress + e.deltaY * 0.00052));
          if (targetProgress < 0.9) irisRef.current?.classList.remove("iris-bloom");
        };
        const onTouchStart = (e: TouchEvent) => {
          if (e.touches.length === 1) touchStartY = e.touches[0].clientY;
        };
        const onTouchMove = (e: TouchEvent) => {
          if (state !== "playing" || touchStartY === null || e.touches.length !== 1) return;
          const dy = touchStartY - e.touches[0].clientY;
          touchStartY = e.touches[0].clientY;
          targetProgress = Math.max(0, Math.min(1, targetProgress + dy * 0.0018));
        };
        const onTouchEnd = () => {
          touchStartY = null;
        };
        const onKeyDown = (e: KeyboardEvent) => {
          if (state === "playing" && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            pausedLocal = false;
            fastForward = true;
            setIsPaused(false);
          }
        };
        const onResize = () => {
          if (!renderer) return;
          const nw = window.innerWidth;
          const nh = window.innerHeight;
          camera.aspect = nw / nh;
          camera.updateProjectionMatrix();
          renderer.setSize(nw, nh);
        };
        const onReplay = () => {
          window.scrollTo({ top: 0, behavior: "auto" });
          irisRef.current?.classList.remove("iris-bloom");
          if (mistRef.current) mistRef.current.style.opacity = "0";
          sectionRef.current?.classList.remove("intro-dissolved", "intro-diving");
          document.body.classList.add("intro-locked");
          state = "playing";
          progress = 0;
          targetProgress = 0;
          userYaw = 0;
          userPitch = 0;
          pausedLocal = false;
          fastForward = false;
          lastStageIdx = -1;
          setIsPaused(false);
          camera.fov = 44;
          camera.updateProjectionMatrix();
          if (!isRunning) {
            isRunning = true;
            clockStart = performance.now();
            lastTime = clockStart;
            rafId = requestAnimationFrame(animate);
          }
        };

        controlsRef.current = {
          setPaused: (p) => {
            pausedLocal = p;
            fastForward = false;
            setIsPaused(p);
          },
          jumpTo: (target) => {
            targetProgress = Math.max(0, Math.min(0.99, target));
            fastForward = false;
            if (targetProgress < 0.9) irisRef.current?.classList.remove("iris-bloom");
          },
          fastForwardDive: () => {
            pausedLocal = false;
            fastForward = true;
            setIsPaused(false);
            if (targetProgress < 0.46) targetProgress = Math.max(targetProgress, 0.36);
          },
          skip: () => {
            state = "done";
            isRunning = false;
            cancelAnimationFrame(rafId);
            finishIntro();
          },
          replay: onReplay,
        };

        window.addEventListener("mousemove", onMouseMove, { passive: true });
        canvas.addEventListener("mousedown", onCanvasDown);
        window.addEventListener("mouseup", onMouseUp);
        sectionEl.addEventListener("wheel", onWheel, { passive: true });
        sectionEl.addEventListener("touchstart", onTouchStart, { passive: true });
        sectionEl.addEventListener("touchmove", onTouchMove, { passive: true });
        sectionEl.addEventListener("touchend", onTouchEnd, { passive: true });
        window.addEventListener("keydown", onKeyDown);
        window.addEventListener("resize", onResize);
        window.addEventListener(ATLANTIS_EVENTS.replayIntro, onReplay);

        cleanupListeners = () => {
          window.removeEventListener("mousemove", onMouseMove);
          canvas.removeEventListener("mousedown", onCanvasDown);
          window.removeEventListener("mouseup", onMouseUp);
          sectionEl.removeEventListener("wheel", onWheel);
          sectionEl.removeEventListener("touchstart", onTouchStart);
          sectionEl.removeEventListener("touchmove", onTouchMove);
          sectionEl.removeEventListener("touchend", onTouchEnd);
          window.removeEventListener("keydown", onKeyDown);
          window.removeEventListener("resize", onResize);
          window.removeEventListener(ATLANTIS_EVENTS.replayIntro, onReplay);
        };

        rafId = requestAnimationFrame(animate);
      } catch {
        showAtlantisToast(introCopy.webglFallbackToast);
        finishIntro();
      }
    })();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      cleanupListeners?.();
      renderer?.dispose();
      document.body.classList.remove("intro-locked");
    };
  }, [introCopy]);

  return (
    <section
      ref={sectionRef}
      className="atlantis-intro fixed inset-0 z-[90] bg-[var(--bg-deep)] overflow-hidden select-none"
      aria-label={introCopy.ariaLabel}
    >
      <canvas ref={canvasRef} className="block w-full h-full cursor-grab active:cursor-grabbing" />
      <div ref={mistRef} className="dive-mist-overlay pointer-events-none absolute inset-0 z-10" />
      <div className="underwater-vignette pointer-events-none absolute inset-0 z-10" />
      <div ref={irisRef} className="portal-iris-flash fixed inset-0 z-30" />

      <div className="intro-hud-fade pointer-events-none absolute top-0 left-0 right-0 z-20 px-4 sm:px-8 py-4 sm:py-6 flex items-center justify-between gap-3">
        <div className="pointer-events-auto flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-cyan-400/25 bg-slate-950/70 backdrop-blur-md">
          <span ref={stageDotRef} className="w-2 h-2 rounded-full bg-cyan-400 pulse-dot shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
          <span ref={telemetryRef} className="font-mono text-[10px] sm:text-xs tracking-wider text-cyan-100/95">
            {`${introCopy.stageBadge1} // ORBITAL EARTH · ALT +420 KM`}
          </span>
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => controlsRef.current?.setPaused(!isPaused)}
            className="px-3 py-1.5 rounded-full border border-cyan-300/25 bg-slate-950/70 hover:bg-cyan-400/15 hover:border-cyan-300/60 backdrop-blur-md font-mono text-[11px] sm:text-xs text-cyan-100/85 hover:text-white transition-all cursor-pointer"
          >
            {isPaused ? introCopy.resumeLabel : introCopy.pauseLabel}
          </button>
          <button
            type="button"
            onClick={() => controlsRef.current?.skip()}
            className="px-3.5 py-1.5 rounded-full border border-cyan-300/25 bg-slate-950/70 hover:bg-cyan-400/15 hover:border-cyan-300/60 backdrop-blur-md font-mono text-[11px] sm:text-xs text-cyan-100/85 hover:text-white transition-all cursor-pointer"
          >
            {introCopy.skipLabel}
          </button>
        </div>
      </div>

      <div className="intro-hud-fade pointer-events-none hidden md:flex absolute inset-x-10 top-1/2 -translate-y-1/2 items-center justify-between font-mono text-[10px] text-cyan-300/45 tracking-widest">
        <span ref={leftTelRef}>{introCopy.leftTelemetry[0]}</span>
        <span ref={rightTelRef}>{introCopy.rightTelemetry[0]}</span>
      </div>

      <div className="intro-hud-fade pointer-events-none absolute bottom-5 sm:bottom-8 left-0 right-0 z-20 px-4 flex flex-col items-center text-center">
        <p className="font-mono text-[10px] sm:text-xs tracking-[0.28em] text-amber-300/90 uppercase mb-1.5">
          {introCopy.kicker}
        </p>
        <h1 className="font-display text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white drop-shadow-[0_2px_20px_rgba(34,211,238,0.35)]">
          {introCopy.headline}
        </h1>
        <p className="mt-2 text-xs sm:text-base text-cyan-100/85 max-w-xl font-normal tracking-wide">
          {introCopy.subline}
        </p>

        <div className="pointer-events-auto mt-4 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
          {introCopy.stages.map((st, idx) => (
            <div key={st.label} className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => controlsRef.current?.jumpTo(st.target)}
                className={`stage-pill px-2.5 py-1 rounded-full border border-cyan-400/25 bg-slate-950/70 backdrop-blur-md font-mono text-[10px] sm:text-[11px] text-cyan-100/80 hover:border-cyan-300/70 cursor-pointer ${
                  idx === activeStage ? "stage-active" : idx < activeStage ? "stage-done" : ""
                }`}
              >
                {st.label}
              </button>
              {idx < introCopy.stages.length - 1 ? (
                <span className="text-cyan-400/40 font-mono text-[10px]">→</span>
              ) : null}
            </div>
          ))}
        </div>

        <div className="pointer-events-auto mt-4 flex flex-col items-center gap-2.5">
          <button
            type="button"
            onClick={() => controlsRef.current?.fastForwardDive()}
            className="group relative inline-flex items-center gap-3 pl-5 pr-4 py-2.5 sm:py-3 rounded-full border border-amber-400/55 bg-gradient-to-r from-slate-950/90 via-slate-900/90 to-cyan-950/90 hover:border-cyan-300 shadow-[0_0_30px_rgba(34,211,238,0.22)] hover:shadow-[0_0_40px_rgba(245,158,11,0.35)] backdrop-blur-md transition-all duration-300 cursor-pointer"
          >
            <span className="font-mono text-xs sm:text-sm font-semibold tracking-wider text-white group-hover:text-cyan-200 transition-colors">
              {introCopy.enterBtn}
            </span>
            <span className="relative w-7 h-7 flex items-center justify-center">
              <svg className="w-7 h-7 -rotate-90" viewBox="0 0 28 28">
                <circle cx="14" cy="14" r="11" fill="none" stroke="rgba(148, 163, 184, 0.25)" strokeWidth="2" />
                <circle
                  ref={ringRef}
                  cx="14"
                  cy="14"
                  r="11"
                  fill="none"
                  stroke={visualTokens.orichalcum}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="69.115"
                  strokeDashoffset="69.115"
                />
              </svg>
              <span ref={pctRef} className="absolute font-mono text-[8px] font-bold text-amber-300">
                0%
              </span>
            </span>
          </button>

          <span className="font-mono text-[10px] text-cyan-200/60 tracking-widest">{introCopy.hint}</span>
        </div>
      </div>
    </section>
  );
}
