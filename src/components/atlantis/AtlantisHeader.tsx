"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Layers, ChevronDown } from "lucide-react";
import { getAtlantisPortfolio } from "@/content/atlantis-portfolio";
import { localePath, type Locale } from "@/i18n/config";
import { LocaleSwitch } from "@/components/layout/LocaleSwitch";
import { ATLANTIS_EVENTS, toggleAtlantisTheme } from "./AtlantisBridge";

export function AtlantisHeader({ locale }: { locale: Locale }) {
  const copy = getAtlantisPortfolio(locale);
  const header = copy.header;
  const pathname = usePathname();
  const homePath = localePath(locale, "/");
  const isHome = pathname === homePath || pathname === `${homePath}/`;

  const [isDark, setIsDark] = useState(true);
  const [coords, setCoords] = useState({ x: "0000", y: "0000" });
  const [agentStatus, setAgentStatus] = useState<{ isDrawing: boolean; activeCount: number } | null>(null);
  const [pagesOpen, setPagesOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    const syncTheme = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };
    const raf = requestAnimationFrame(syncTheme);

    let toastTimer: ReturnType<typeof setTimeout> | null = null;
    const onThemeChanged = (e: Event) => {
      const detail = (e as CustomEvent<{ isDark: boolean }>).detail;
      if (detail) setIsDark(detail.isDark);
      else syncTheme();
    };
    const onCoords = (e: Event) => {
      const detail = (e as CustomEvent<{ x: number; y: number }>).detail;
      if (!detail) return;
      setCoords({
        x: String(detail.x).padStart(4, "0"),
        y: String(detail.y).padStart(4, "0"),
      });
    };
    const onStatus = (e: Event) => {
      const detail = (e as CustomEvent<{ isDrawing: boolean; activeCount: number }>).detail;
      if (detail) setAgentStatus(detail);
    };
    const onToast = (e: Event) => {
      const detail = (e as CustomEvent<{ message: string }>).detail;
      if (!detail?.message) return;
      setToastMsg(detail.message);
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => setToastMsg(null), 2400);
    };

    window.addEventListener(ATLANTIS_EVENTS.themeChanged, onThemeChanged);
    window.addEventListener(ATLANTIS_EVENTS.coords, onCoords);
    window.addEventListener(ATLANTIS_EVENTS.status, onStatus);
    window.addEventListener(ATLANTIS_EVENTS.toast, onToast);

    return () => {
      cancelAnimationFrame(raf);
      if (toastTimer) clearTimeout(toastTimer);
      window.removeEventListener(ATLANTIS_EVENTS.themeChanged, onThemeChanged);
      window.removeEventListener(ATLANTIS_EVENTS.coords, onCoords);
      window.removeEventListener(ATLANTIS_EVENTS.status, onStatus);
      window.removeEventListener(ATLANTIS_EVENTS.toast, onToast);
    };
  }, []);

  const statusText = !agentStatus
    ? header.standbyText
    : agentStatus.isDrawing
      ? `${agentStatus.activeCount} ${header.drawingSuffix}`
      : header.syncedText;

  return (
    <>
      <header className="sticky top-0 z-30 w-full border-b border-[var(--line)] bg-[var(--header-bg)] backdrop-blur-md transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link href={homePath} className="flex items-center gap-2 shrink-0 group focus:outline-none">
              <span className="w-7 h-7 rounded-md bg-gradient-to-br from-cyan-500 to-amber-500 text-slate-950 flex items-center justify-center font-mono text-xs font-bold shadow-sm">
                W
              </span>
              <span className="font-mono text-xs sm:text-sm font-bold tracking-tight text-[var(--ink)]">
                {header.brandPrefix} <span className="text-[var(--ink-secondary)] font-normal">{"//"}</span>{" "}
                <span className="text-cyan-600 dark:text-cyan-400">{header.brandSuffix}</span>
              </span>
            </Link>

            <div className="hidden sm:inline-flex items-center gap-2 px-2.5 py-1 rounded-md border border-[var(--line)] bg-[var(--surface)] font-mono text-[11px]">
              <span
                className={`w-2 h-2 rounded-full ${
                  agentStatus && !agentStatus.isDrawing ? "bg-emerald-500" : "bg-amber-500 pulse-dot"
                }`}
              />
              <span className="font-medium text-[var(--ink)]">{statusText}</span>
            </div>
          </div>

          <nav aria-label={header.navAria} className="hidden lg:flex items-center gap-1 font-mono text-xs">
            {header.navItems.map((item) => (
              <Link
                key={item.href}
                href={isHome ? item.href : `${homePath}${item.href}`}
                className="px-2.5 py-1.5 rounded-md text-[var(--ink-secondary)] hover:text-[var(--ink)] dark:hover:text-cyan-400 hover:bg-[var(--surface-muted)] transition-colors"
              >
                {item.label}
              </Link>
            ))}

            <div className="relative">
              <button
                type="button"
                onClick={() => setPagesOpen((v) => !v)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-[var(--ink-secondary)] hover:text-[var(--ink)] dark:hover:text-cyan-400 hover:bg-[var(--surface-muted)] transition-colors cursor-pointer"
              >
                <Layers size={12} aria-hidden="true" />
                <span>{header.morePagesLabel}</span>
                <ChevronDown size={12} aria-hidden="true" />
              </button>
              {pagesOpen ? (
                <div
                  onMouseLeave={() => setPagesOpen(false)}
                  className="absolute right-0 mt-1.5 w-44 rounded-lg border border-[var(--line)] bg-[var(--surface)] shadow-xl p-1.5 flex flex-col gap-0.5 z-50"
                >
                  {header.subpageLinks.map((sub) => (
                    <Link
                      key={sub.href}
                      href={localePath(locale, sub.href)}
                      onClick={() => setPagesOpen(false)}
                      className="px-2.5 py-1.5 rounded-md font-mono text-[11px] text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)] transition-colors"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <div className="hidden md:flex items-center gap-2 px-2.5 py-1 rounded-md border border-[var(--line)] bg-[var(--surface)] font-mono text-[11px] text-[var(--ink-secondary)] tabular-nums">
              <span>
                X:<strong className="text-[var(--ink)] ml-0.5">{coords.x}</strong>
              </span>
              <span className="opacity-40">|</span>
              <span>
                Y:<strong className="text-[var(--ink)] ml-0.5">{coords.y}</strong>
              </span>
            </div>

            <div className="hidden xl:flex items-center -space-x-1.5" title={header.avatarTooltip}>
              {copy.agents.map((ag) => (
                <span
                  key={ag.id}
                  className="w-6 h-6 rounded-full text-[10px] font-mono font-bold flex items-center justify-center ring-2 ring-[var(--bg)]"
                  style={{ backgroundColor: ag.color, color: ag.textColor }}
                >
                  {ag.id === "owner" ? "W" : ag.id[0].toUpperCase()}
                </span>
              ))}
            </div>

            <LocaleSwitch locale={locale} />

            <button
              type="button"
              aria-label={header.themeAria}
              onClick={() => {
                const nextDark = toggleAtlantisTheme(header.themeDarkToast, header.themeLightToast);
                setIsDark(nextDark);
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[var(--line)] bg-[var(--surface)] hover:border-cyan-400 text-xs font-mono font-medium transition-colors cursor-pointer"
            >
              <span aria-hidden="true">{isDark ? "☾" : "☀"}</span>
              <span className="hidden sm:inline">{isDark ? header.themeDarkLabel : header.themeLightLabel}</span>
            </button>
          </div>
        </div>
      </header>

      <div
        role="status"
        aria-live="polite"
        className={`fixed top-16 left-1/2 -translate-x-1/2 z-[95] pointer-events-none transition-all duration-200 px-4 py-2 rounded-lg bg-slate-900 dark:bg-cyan-400 text-white dark:text-slate-950 font-mono text-xs font-semibold shadow-xl flex items-center gap-2 ${
          toastMsg ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
        }`}
      >
        <span className="w-2 h-2 rounded-full bg-emerald-400 dark:bg-slate-950" />
        <span>{toastMsg ?? ""}</span>
      </div>
    </>
  );
}
