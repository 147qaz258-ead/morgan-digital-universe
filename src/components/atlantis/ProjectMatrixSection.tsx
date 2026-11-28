"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { X, ArrowUpRight, Image as ImageIcon, PlayCircle } from "lucide-react";
import type {
  AtlantisPortfolioCopy,
  AtlantisProject,
  ProjectFilterKey,
} from "@/content/atlantis-portfolio";
import { localePath, type Locale } from "@/i18n/config";
import { ATLANTIS_EVENTS, emitAtlantisEvent } from "./AtlantisBridge";

interface ProjectMatrixSectionProps {
  locale: Locale;
  sectionCopy: AtlantisPortfolioCopy["projectsSection"];
  projects: AtlantisProject[];
}

export function ProjectMatrixSection({ locale, sectionCopy, projects }: ProjectMatrixSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectFilterKey>("all");
  const [selectedProject, setSelectedProject] = useState<AtlantisProject | null>(null);
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.categories.includes(activeCategory));

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      emitAtlantisEvent(ATLANTIS_EVENTS.registerNodes);
    });
    return () => cancelAnimationFrame(raf);
  }, [activeCategory]);

  useEffect(() => {
    if (!selectedProject) return;
    document.body.classList.add("overflow-hidden");
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.classList.remove("overflow-hidden");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  const openModal = (p: AtlantisProject) => {
    setActiveMediaIndex(0);
    setSelectedProject(p);
  };

  const activeMedia = selectedProject?.media[activeMediaIndex] ?? null;

  return (
    <section id="projects" className="py-14 sm:py-16 border-b border-[var(--line)] scroll-mt-14">
      <div
        data-draw-agent="arch"
        data-label={sectionCopy.drawLabel}
        className="draw-hidden flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8"
      >
        <div>
          <p className="font-mono text-xs font-semibold tracking-wider text-cyan-600 dark:text-cyan-400 uppercase">
            {sectionCopy.eyebrow}
          </p>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight">{sectionCopy.title}</h2>
          <p className="mt-1.5 text-sm text-[var(--ink-secondary)] max-w-2xl">{sectionCopy.subtitle}</p>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label={sectionCopy.filterAria}>
          {sectionCopy.tabs.map((tab) => {
            const active = tab.key === activeCategory;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(tab.key)}
                className={`px-3 py-1.5 rounded-lg border font-mono text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-cyan-600 dark:bg-cyan-400 text-white dark:text-slate-950 border-cyan-600 dark:border-cyan-400 font-bold"
                    : "bg-[var(--surface)] text-[var(--ink-secondary)] border-[var(--line)] hover:border-cyan-400"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredProjects.map((p) => {
          const thumb = p.media.find((m) => m.kind === "image") ?? null;
          const hasVideo = p.media.some((m) => m.kind === "video");
          return (
            <article
              key={p.id}
              data-draw-agent={p.agent}
              data-label={p.title}
              onClick={() => openModal(p)}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openModal(p);
                }
              }}
              className="draw-hidden group cursor-pointer rounded-xl border border-[var(--line)] bg-[var(--surface-glass)] p-5 sm:p-6 flex flex-col justify-between hover:border-cyan-500 dark:hover:border-cyan-400 hover:shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-cyan-400"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3 font-mono text-[11px]">
                  <div className="flex items-center gap-2">
                    <span className="px-1.5 py-0.5 rounded bg-[var(--surface-muted)] font-bold text-cyan-700 dark:text-cyan-400">
                      {p.id}
                    </span>
                    <span className="text-[var(--ink-secondary)]">{p.timeline}</span>
                  </div>
                  <span className="text-[var(--ink-secondary)] truncate max-w-[55%]">{p.role}</span>
                </div>

                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md font-mono text-[11px] font-semibold"
                    style={{
                      backgroundColor: `${p.badgeColor}1a`,
                      color: p.badgeColor,
                      border: `1px solid ${p.badgeColor}45`,
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: p.badgeColor }} />
                    {p.badge}
                  </span>

                  {p.media.length > 0 ? (
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-cyan-600 dark:text-cyan-400">
                      {hasVideo ? <PlayCircle size={12} aria-hidden="true" /> : <ImageIcon size={12} aria-hidden="true" />}
                      <span>{`${p.media.length} ${sectionCopy.mediaCountSuffix}`}</span>
                    </span>
                  ) : null}
                </div>

                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg sm:text-xl font-bold group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                      {p.title}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-[var(--ink-secondary)]">{p.subtitle}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">{p.summary}</p>
                  </div>

                  {thumb ? (
                    <div className="hidden sm:block relative w-24 h-16 shrink-0 rounded-lg overflow-hidden border border-[var(--line)] bg-[var(--surface-muted)]">
                      <Image
                        src={thumb.src}
                        alt={thumb.alt}
                        fill
                        sizes="96px"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ) : null}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[var(--line)]/75">
                <div className="flex flex-wrap gap-1.5 mb-3.5">
                  {p.tech.map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded bg-[var(--surface-muted)] font-mono text-[11px]">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between font-mono text-xs font-semibold group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                  <span>{sectionCopy.openSpecText}</span>
                  <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Spec Sheet Modal */}
      {selectedProject ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modalTitle"
        >
          <div
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm"
          />
          <div className="relative z-10 w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-xl border border-[var(--line)] bg-[var(--surface)] shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-6 py-3.5 border-b border-[var(--line)] bg-[var(--surface)]/95 backdrop-blur-md">
              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="px-2 py-0.5 rounded bg-[var(--surface-muted)] font-bold text-cyan-700 dark:text-cyan-400">
                  {selectedProject.id}
                </span>
                <span className="text-[var(--ink-secondary)]">
                  {selectedProject.timeline} · {selectedProject.role}
                </span>
              </div>
              <button
                type="button"
                aria-label={sectionCopy.modalCloseAria}
                onClick={() => setSelectedProject(null)}
                className="p-1.5 rounded-lg border border-[var(--line)] hover:border-amber-400 text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              <div>
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-mono text-xs font-semibold"
                  style={{
                    backgroundColor: `${selectedProject.badgeColor}1a`,
                    color: selectedProject.badgeColor,
                    border: `1px solid ${selectedProject.badgeColor}45`,
                  }}
                >
                  {selectedProject.badge}
                </span>
                <h3 id="modalTitle" className="mt-2.5 text-xl sm:text-2xl font-bold">
                  {selectedProject.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[var(--ink-secondary)]">{selectedProject.subtitle}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedProject.metrics.map((m) => (
                    <span
                      key={m}
                      className="px-2.5 py-1 rounded-md border border-emerald-500/35 bg-emerald-500/10 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-400"
                    >
                      ✓ {m}
                    </span>
                  ))}
                </div>
              </div>

              {/* System Architecture Flow */}
              <div className="rounded-lg border border-[var(--line)] bg-[var(--surface-muted)] p-4">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--ink-secondary)] mb-2.5">
                  {sectionCopy.modalFlowLabel}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {selectedProject.pipeline.map((step, i) => (
                    <div key={step} className="flex items-center gap-2">
                      <span className="px-2.5 py-1.5 rounded-md border border-[var(--line)] bg-[var(--surface)] font-mono text-xs font-medium">
                        <strong className="text-cyan-600 dark:text-cyan-400 mr-1">{`0${i + 1}`}</strong>
                        {step}
                      </span>
                      {i < selectedProject.pipeline.length - 1 ? (
                        <span className="font-mono text-amber-500 font-bold">→</span>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>

              {/* Real Media Showcase Gallery */}
              {activeMedia ? (
                <div className="rounded-lg border border-[var(--line)] bg-[var(--surface-muted)] p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                      {sectionCopy.modalMediaLabel}
                    </p>
                    <span
                      className={`font-mono text-[10px] px-2 py-0.5 rounded border ${
                        activeMedia.isConcept
                          ? "border-amber-500/45 bg-amber-500/10 text-amber-600 dark:text-amber-300"
                          : "border-emerald-500/45 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                      }`}
                    >
                      {activeMedia.provenanceLabel}
                    </span>
                  </div>

                  <div className="relative w-full aspect-video rounded-lg overflow-hidden border border-[var(--line)] bg-slate-950">
                    {activeMedia.kind === "video" ? (
                      <video
                        key={activeMedia.src}
                        src={activeMedia.src}
                        poster={activeMedia.poster}
                        controls
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <Image
                        src={activeMedia.src}
                        alt={activeMedia.alt}
                        fill
                        sizes="(max-width: 768px) 92vw, 720px"
                        className="object-contain"
                      />
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-[var(--ink-secondary)]">{activeMedia.caption}</span>
                    {selectedProject.media.length > 1 ? (
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.media.map((item, idx) => (
                          <button
                            key={item.src}
                            type="button"
                            onClick={() => setActiveMediaIndex(idx)}
                            className={`px-2 py-1 rounded font-mono text-[10px] border transition-colors cursor-pointer ${
                              idx === activeMediaIndex
                                ? "border-cyan-400 bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 font-bold"
                                : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:border-cyan-400/60"
                            }`}
                          >
                            {String(idx + 1).padStart(2, "0")}
                          </button>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
              ) : null}

              {/* STAR Breakdown */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="rounded-lg border border-[var(--line)] p-4">
                  <p className="font-mono text-[11px] font-bold text-cyan-600 dark:text-cyan-400 mb-1">
                    {sectionCopy.starLabels.s}
                  </p>
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">{selectedProject.star.s}</p>
                </div>
                <div className="rounded-lg border border-[var(--line)] p-4">
                  <p className="font-mono text-[11px] font-bold text-amber-600 dark:text-amber-400 mb-1">
                    {sectionCopy.starLabels.t}
                  </p>
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">{selectedProject.star.t}</p>
                </div>
                <div className="rounded-lg border border-[var(--line)] p-4 sm:col-span-2">
                  <p className="font-mono text-[11px] font-bold text-violet-600 dark:text-violet-400 mb-1">
                    {sectionCopy.starLabels.a}
                  </p>
                  <p className="text-sm leading-relaxed">{selectedProject.star.a}</p>
                </div>
                <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-4 sm:col-span-2">
                  <p className="font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-400 mb-1">
                    {sectionCopy.starLabels.r}
                  </p>
                  <p className="text-sm font-medium leading-relaxed">{selectedProject.star.r}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
                {selectedProject.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[var(--line)] bg-[var(--surface-muted)] hover:border-cyan-400 font-mono text-xs font-medium transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                ))}
                <Link
                  href={localePath(locale, `/experiments/${selectedProject.slug}`)}
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-cyan-600 dark:bg-cyan-400 text-white dark:text-slate-950 font-mono text-xs font-bold hover:opacity-90 transition-opacity"
                >
                  <span>{sectionCopy.modalOpenCaseBtn}</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
