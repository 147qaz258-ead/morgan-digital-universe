"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, ArrowUpRight } from "lucide-react";
import { getAtlantisPortfolio } from "@/content/atlantis-portfolio";
import { getPublicRepositories, repositoryUrl } from "@/content/repositories";
import type { Locale } from "@/i18n/config";
import { AgentCanvasOverlay } from "./AgentCanvasOverlay";
import { AtlantisIntroWorld } from "./AtlantisIntroWorld";
import { BottomDock } from "./BottomDock";
import { HeroAstrolabe } from "./HeroAstrolabe";
import { ProjectMatrixSection } from "./ProjectMatrixSection";
import { copyAtlantisText } from "./AtlantisBridge";

export function AtlantisHomeView({ locale }: { locale: Locale }) {
  const copy = getAtlantisPortfolio(locale);
  const repos = getPublicRepositories(locale);
  const [reposOpen, setReposOpen] = useState(false);

  return (
    <>
      <AtlantisIntroWorld introCopy={copy.intro} />
      <AgentCanvasOverlay agents={copy.agents} dockCopy={copy.dock} waitForIntro />

      <div id="top" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pb-28">
        {/* ==================== HERO SECTION ==================== */}
        <section className="pt-10 pb-14 sm:pt-14 sm:pb-16 border-b border-[var(--line)]">
          <div
            data-draw-agent="ux"
            data-label={copy.hero.badgeLabel}
            className="draw-hidden flex flex-wrap items-center justify-between gap-3 mb-6"
          >
            <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] font-mono text-[11px] sm:text-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="font-semibold">{copy.hero.schoolTag}</span>
            </div>
            <div className="hidden sm:inline-flex items-center gap-2 font-mono text-[11px] text-[var(--ink-secondary)]">
              <span className="px-1.5 py-0.5 rounded border border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-300 font-semibold">
                {copy.hero.dragHintBadge}
              </span>
              <span>{copy.hero.dragHintText}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div
              data-draw-agent="arch"
              data-label={copy.hero.frameLabel}
              className="draw-hidden lg:col-span-8 rounded-xl border border-[var(--line)] bg-[var(--surface-glass)] backdrop-blur-sm p-6 sm:p-8 flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--ink-secondary)] pb-4 mb-5 border-b border-[var(--line)]">
                  <span>{copy.hero.frameLabel}</span>
                  <span className="text-cyan-600 dark:text-cyan-400 font-semibold">{copy.hero.domainTag}</span>
                </div>

                <div className="flex flex-wrap items-baseline gap-3">
                  <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">{copy.hero.namePrimary}</h1>
                  <span className="font-display text-lg sm:text-2xl font-semibold text-amber-600 dark:text-amber-400 tracking-wider">
                    {copy.hero.nameSecondary}
                  </span>
                </div>

                <p className="mt-3 font-mono text-xs sm:text-sm font-semibold text-cyan-700 dark:text-cyan-400 tracking-wide">
                  {copy.hero.roleLine}
                </p>

                <p className="mt-4 text-lg sm:text-2xl font-semibold leading-snug">{copy.hero.tagline}</p>

                <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)] max-w-2xl">
                  {copy.hero.bio}
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-[var(--line)] flex flex-wrap items-center gap-2.5 sm:gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-cyan-600 dark:bg-cyan-400 text-white dark:text-slate-950 hover:opacity-90 text-xs sm:text-sm font-mono font-bold transition-opacity"
                >
                  <span>{copy.hero.ctaProjects}</span>
                  <span aria-hidden="true">↓</span>
                </a>

                <a
                  href="https://cozmio.net/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-[var(--line)] bg-[var(--surface-muted)] hover:border-amber-400 text-xs sm:text-sm font-mono font-medium transition-colors"
                >
                  <span>{copy.hero.ctaCozmio}</span>
                  <span aria-hidden="true">↗</span>
                </a>

                <a
                  href="https://github.com/147qaz258-ead"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] hover:border-cyan-400 text-xs sm:text-sm font-mono font-medium transition-colors"
                >
                  <span>{copy.hero.ctaGithub}</span>
                  <span aria-hidden="true">↗</span>
                </a>

                <button
                  type="button"
                  onClick={() =>
                    copyAtlantisText(
                      "2991389808@qq.com",
                      copy.hero.copiedEmailToast,
                      copy.hero.copyFailedToast,
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] hover:border-emerald-400 text-xs sm:text-sm font-mono font-medium transition-colors cursor-pointer"
                >
                  <span>2991389808@qq.com</span>
                  <span className="text-[10px] opacity-65">{copy.hero.copyLabel}</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    copyAtlantisText(
                      "17342856420",
                      copy.hero.copiedPhoneToast,
                      copy.hero.copyFailedToast,
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] hover:border-violet-400 text-xs sm:text-sm font-mono font-medium transition-colors cursor-pointer"
                >
                  <span>17342856420</span>
                  <span className="text-[10px] opacity-65">{copy.hero.copyLabel}</span>
                </button>
              </div>
            </div>

            {/* Right: Interactive 3D Wireframe Astrolabe */}
            <div
              data-draw-agent="owner"
              data-label={copy.hero.emblemLabel}
              className="draw-hidden lg:col-span-4 rounded-xl border border-[var(--line)] bg-[var(--surface-glass)] backdrop-blur-sm p-5 sm:p-6 flex flex-col justify-between shadow-sm"
            >
              <HeroAstrolabe
                emblemLabel={copy.hero.emblemLabel}
                dragLabel={copy.hero.emblemDragLabel}
                coreLabel={copy.hero.emblemCoreLabel}
              />

              <dl className="mt-4 space-y-2 text-xs">
                {copy.hero.specs.map((spec, idx) => (
                  <div
                    key={spec.term}
                    className={`flex justify-between gap-2 ${
                      idx < copy.hero.specs.length - 1 ? "pb-2 border-b border-[var(--line)]/60" : ""
                    }`}
                  >
                    <dt className="font-mono text-[var(--ink-secondary)]">{spec.term}</dt>
                    <dd
                      className={`text-right ${
                        spec.highlight
                          ? "font-mono font-semibold text-amber-600 dark:text-amber-400"
                          : "font-semibold"
                      }`}
                    >
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* 5 Key Metrics Strip */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {copy.hero.metrics.map((m, idx) => (
              <div
                key={m.code}
                data-draw-agent={m.agent}
                data-label={m.label}
                className={`draw-hidden rounded-xl border border-[var(--line)] bg-[var(--surface-glass)] p-4 hover:border-cyan-400 transition-colors ${
                  idx === 4 ? "col-span-2 sm:col-span-1" : ""
                }`}
              >
                <div className={`font-mono text-[10px] font-bold ${m.accentClass}`}>{m.code}</div>
                <div className="mt-1.5 font-display text-xl sm:text-2xl font-bold">{m.value}</div>
                <p className="mt-1 text-[11px] leading-snug text-[var(--ink-secondary)]">{m.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ==================== SECTION 01: PROJECT MATRIX ==================== */}
        <ProjectMatrixSection
          locale={locale}
          sectionCopy={copy.projectsSection}
          projects={copy.projects}
        />

        {/* ==================== SECTION 02: 4-LAYER STACK ==================== */}
        <section id="stack" className="py-14 sm:py-16 border-b border-[var(--line)] scroll-mt-14">
          <div data-draw-agent="plc" data-label={copy.stackSection.drawLabel} className="draw-hidden mb-8">
            <p className="font-mono text-xs font-semibold tracking-wider text-emerald-600 dark:text-emerald-400 uppercase">
              {copy.stackSection.eyebrow}
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight">{copy.stackSection.title}</h2>
            <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">{copy.stackSection.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {copy.stackSection.layers.map((layer) => (
              <div
                key={layer.title}
                data-draw-agent={layer.agent}
                data-label={layer.title}
                className="draw-hidden rounded-xl border border-[var(--line)] bg-[var(--surface-glass)] p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--line)]">
                    <span className="font-mono text-xs font-bold" style={{ color: layer.colorToken }}>
                      {layer.title}
                    </span>
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: layer.colorToken }} />
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {layer.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 rounded-md bg-[var(--surface-muted)] font-mono text-[11px]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="mt-5 pt-3 border-t border-[var(--line)]/60 font-mono text-[11px] text-[var(--ink-secondary)]">
                  {layer.footer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ==================== SECTION 03: MILESTONES & REPOS ==================== */}
        <section id="milestones" className="py-14 sm:py-16 border-b border-[var(--line)] scroll-mt-14">
          <div data-draw-agent="owner" data-label={copy.milestonesSection.drawLabel} className="draw-hidden mb-8">
            <p className="font-mono text-xs font-semibold tracking-wider text-amber-600 dark:text-amber-400 uppercase">
              {copy.milestonesSection.eyebrow}
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight">{copy.milestonesSection.title}</h2>
            <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">{copy.milestonesSection.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <article
              data-draw-agent="owner"
              data-label={copy.milestonesSection.xbotpark.drawLabel}
              className="draw-hidden lg:col-span-7 rounded-xl border border-[var(--line)] bg-[var(--surface-glass)] p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-[var(--line)]">
                  <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-md bg-amber-500/15 text-amber-600 dark:text-amber-400">
                    {copy.milestonesSection.xbotpark.tag}
                  </span>
                  <span className="font-mono text-xs text-[var(--ink-secondary)]">
                    {copy.milestonesSection.xbotpark.date}
                  </span>
                </div>

                <h3 className="text-xl font-bold">{copy.milestonesSection.xbotpark.title}</h3>
                <p className="mt-1 font-mono text-xs text-[var(--ink-secondary)]">
                  {copy.milestonesSection.xbotpark.role}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {copy.milestonesSection.xbotpark.body}
                </p>
              </div>

              <div>
                <blockquote className="mt-5 p-4 rounded-lg border-l-4 border-amber-500 bg-[var(--surface-muted)]">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1">
                    {copy.milestonesSection.xbotpark.quoteTitle}
                  </p>
                  <p className="text-sm font-medium">{copy.milestonesSection.xbotpark.quoteText}</p>
                </blockquote>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {copy.milestonesSection.xbotpark.chips.map((c) => (
                    <span key={c} className="px-2 py-0.5 rounded bg-[var(--surface-muted)] font-mono text-[11px]">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </article>

            <div className="lg:col-span-5 flex flex-col gap-5">
              <article
                data-draw-agent="plc"
                data-label={copy.milestonesSection.fieldwork.drawLabel}
                className="draw-hidden rounded-xl border border-[var(--line)] bg-[var(--surface-glass)] p-5 sm:p-6"
              >
                <div className="font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 mb-2">
                  {copy.milestonesSection.fieldwork.tag}
                </div>
                <h3 className="text-base font-bold mb-3">{copy.milestonesSection.fieldwork.title}</h3>
                <div className="space-y-3 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {copy.milestonesSection.fieldwork.items.map((item) => (
                    <div key={item.title} className="pb-2.5 border-b border-[var(--line)]/60 last:border-0 last:pb-0">
                      <p className="font-semibold text-[var(--ink)]">{item.title}</p>
                      <p className="mt-1">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </article>

              <article
                data-draw-agent="hw"
                data-label={copy.milestonesSection.honors.drawLabel}
                className="draw-hidden rounded-xl border border-[var(--line)] bg-[var(--surface-glass)] p-5 sm:p-6"
              >
                <div className="font-mono text-[11px] font-semibold text-cyan-600 dark:text-cyan-400 mb-2">
                  {copy.milestonesSection.honors.tag}
                </div>
                <ul className="space-y-2.5 text-xs">
                  {copy.milestonesSection.honors.items.map((honor) => {
                    const borderClass =
                      honor.accent === "gold"
                        ? "border-amber-500"
                        : honor.accent === "cyan"
                          ? "border-cyan-400"
                          : honor.accent === "emerald"
                            ? "border-emerald-500"
                            : "border-violet-400";
                    return (
                      <li key={honor.title} className={`pl-3 border-l-2 ${borderClass}`}>
                        <span className="font-semibold block">{honor.title}</span>
                        <span className="text-[var(--ink-secondary)]">{honor.detail}</span>
                      </li>
                    );
                  })}
                </ul>
              </article>
            </div>
          </div>

          {/* Collapsible 40 Public Repositories Drawer */}
          <div className="mt-6 rounded-xl border border-[var(--line)] bg-[var(--surface-glass)] p-4 sm:p-5">
            <button
              type="button"
              onClick={() => setReposOpen((v) => !v)}
              className="w-full flex items-center justify-between gap-3 font-mono text-xs font-semibold text-[var(--ink)] hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors cursor-pointer"
            >
              <span>{copy.milestonesSection.reposToggleLabel}</span>
              <span className="inline-flex items-center gap-1.5 text-[var(--ink-secondary)]">
                <span>{`${repos.length} ${copy.milestonesSection.reposCountSuffix}`}</span>
                {reposOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </span>
            </button>

            {reposOpen ? (
              <div className="mt-4 pt-4 border-t border-[var(--line)]">
                <p className="font-mono text-[10px] text-[var(--ink-secondary)] mb-3">
                  {copy.milestonesSection.reposHeading}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {repos.map((repo) => (
                    <a
                      key={repo.name}
                      href={repositoryUrl(repo.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group p-3 rounded-lg border border-[var(--line)] bg-[var(--surface-muted)]/60 hover:border-cyan-400 transition-colors flex flex-col justify-between gap-1"
                    >
                      <div className="flex items-center justify-between gap-2 font-mono text-xs font-semibold group-hover:text-cyan-600 dark:group-hover:text-cyan-400">
                        <span className="truncate">{repo.name}</span>
                        <ArrowUpRight size={12} className="shrink-0" aria-hidden="true" />
                      </div>
                      {repo.description ? (
                        <p className="text-[11px] text-[var(--ink-secondary)] line-clamp-2">{repo.description}</p>
                      ) : null}
                    </a>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </section>

        {/* ==================== SECTION 04: CONTACT & FOOTER ==================== */}
        <footer id="contact" className="pt-14 pb-8 scroll-mt-14">
          <div
            data-draw-agent="arch"
            data-label={copy.contactSection.drawLabel}
            className="draw-hidden rounded-xl border border-[var(--line)] bg-[var(--surface-glass)] p-6 sm:p-8"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[var(--line)]">
              <div>
                <p className="font-mono text-xs font-semibold tracking-wider text-cyan-600 dark:text-cyan-400 uppercase">
                  {copy.contactSection.eyebrow}
                </p>
                <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight">{copy.contactSection.title}</h2>
                <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">{copy.contactSection.subtitle}</p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              <a
                href="https://cozmio.net/"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 rounded-lg border border-[var(--line)] bg-[var(--surface-muted)]/60 hover:border-cyan-400 transition-colors"
              >
                <div className="flex justify-between font-mono text-[11px] text-[var(--ink-secondary)]">
                  <span>{copy.contactSection.websiteLabel}</span>
                  <span className="group-hover:text-cyan-500">↗</span>
                </div>
                <p className="mt-2 font-mono text-sm font-semibold">cozmio.net</p>
              </a>

              <a
                href="https://github.com/147qaz258-ead"
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 rounded-lg border border-[var(--line)] bg-[var(--surface-muted)]/60 hover:border-amber-400 transition-colors"
              >
                <div className="flex justify-between font-mono text-[11px] text-[var(--ink-secondary)]">
                  <span>{copy.contactSection.githubLabel}</span>
                  <span className="group-hover:text-amber-500">↗</span>
                </div>
                <p className="mt-2 font-mono text-sm font-semibold break-all">github.com/147qaz258-ead</p>
              </a>

              <button
                type="button"
                onClick={() =>
                  copyAtlantisText(
                    "2991389808@qq.com",
                    copy.hero.copiedEmailToast,
                    copy.hero.copyFailedToast,
                  )
                }
                className="text-left group p-4 rounded-lg border border-[var(--line)] bg-[var(--surface-muted)]/60 hover:border-emerald-400 transition-colors cursor-pointer"
              >
                <div className="flex justify-between font-mono text-[11px] text-[var(--ink-secondary)]">
                  <span>{copy.contactSection.emailLabel}</span>
                  <span className="group-hover:text-emerald-500">{copy.contactSection.clickCopy}</span>
                </div>
                <p className="mt-2 font-mono text-sm font-semibold break-all">2991389808@qq.com</p>
              </button>

              <button
                type="button"
                onClick={() =>
                  copyAtlantisText(
                    "17342856420",
                    copy.hero.copiedPhoneToast,
                    copy.hero.copyFailedToast,
                  )
                }
                className="text-left group p-4 rounded-lg border border-[var(--line)] bg-[var(--surface-muted)]/60 hover:border-violet-400 transition-colors cursor-pointer"
              >
                <div className="flex justify-between font-mono text-[11px] text-[var(--ink-secondary)]">
                  <span>{copy.contactSection.phoneLabel}</span>
                  <span className="group-hover:text-violet-500">{copy.contactSection.clickCopy}</span>
                </div>
                <p className="mt-2 font-mono text-sm font-semibold">17342856420</p>
              </button>
            </div>

            <div className="mt-6 pt-5 border-t border-[var(--line)] flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[11px] text-[var(--ink-secondary)]">
              <span>{copy.contactSection.footerLeft}</span>
              <span>{copy.contactSection.footerRight}</span>
            </div>
          </div>
        </footer>
      </div>

      <BottomDock
        dockCopy={copy.dock}
        themeToastDark={copy.header.themeDarkToast}
        themeToastLight={copy.header.themeLightToast}
        showReplayIntro
      />
    </>
  );
}
