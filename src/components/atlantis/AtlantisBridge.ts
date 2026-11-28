"use client";

import { ATLANTIS_THEME_STORAGE_KEY } from "@/lib/visual-tokens";

export const ATLANTIS_EVENTS = {
  wakeAgents: "atlantis:wake-agents",
  replayIntro: "atlantis:replay-intro",
  redrawViewport: "atlantis:redraw-viewport",
  revealAll: "atlantis:reveal-all",
  toggleSpeed: "atlantis:toggle-speed",
  registerNodes: "atlantis:register-nodes",
  status: "atlantis:status",
  log: "atlantis:log",
  coords: "atlantis:coords",
  toast: "atlantis:toast",
  themeChanged: "atlantis:theme-changed",
} as const;

export const THEME_STORAGE_KEY = ATLANTIS_THEME_STORAGE_KEY;

export function emitAtlantisEvent<T = unknown>(name: string, detail?: T) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(name, { detail }));
}

export function showAtlantisToast(message: string) {
  emitAtlantisEvent(ATLANTIS_EVENTS.toast, { message });
}

export function copyAtlantisText(text: string, successMsg: string, fallbackMsg: string) {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(
      () => showAtlantisToast(successMsg),
      () => legacyCopy(text, successMsg, fallbackMsg),
    );
    return;
  }
  legacyCopy(text, successMsg, fallbackMsg);
}

function legacyCopy(text: string, successMsg: string, fallbackMsg: string) {
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, ta.value.length);
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    showAtlantisToast(ok ? successMsg : fallbackMsg);
  } catch {
    showAtlantisToast(fallbackMsg);
  }
}

export function toggleAtlantisTheme(darkMsg: string, lightMsg: string): boolean {
  if (typeof document === "undefined") return true;
  document.documentElement.classList.toggle("dark");
  const isDark = document.documentElement.classList.contains("dark");
  try {
    localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
  } catch {
    // ignore storage errors
  }
  emitAtlantisEvent(ATLANTIS_EVENTS.themeChanged, { isDark });
  showAtlantisToast(isDark ? darkMsg : lightMsg);
  return isDark;
}
