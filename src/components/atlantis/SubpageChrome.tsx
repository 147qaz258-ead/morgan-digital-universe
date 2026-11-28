"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { getAtlantisPortfolio } from "@/content/atlantis-portfolio";
import { localePath, type Locale } from "@/i18n/config";
import { AgentCanvasOverlay } from "./AgentCanvasOverlay";
import { BottomDock } from "./BottomDock";

export function SubpageChrome({ locale, footer }: { locale: Locale; footer: ReactNode }) {
  const pathname = usePathname();
  const homePath = localePath(locale, "/");
  const isHome = pathname === homePath || pathname === `${homePath}/`;

  if (isHome) return null;

  const copy = getAtlantisPortfolio(locale);

  return (
    <>
      <AgentCanvasOverlay agents={copy.agents} dockCopy={copy.dock} waitForIntro={false} />
      {footer}
      <BottomDock
        dockCopy={copy.dock}
        themeToastDark={copy.header.themeDarkToast}
        themeToastLight={copy.header.themeLightToast}
        showReplayIntro={false}
      />
    </>
  );
}
