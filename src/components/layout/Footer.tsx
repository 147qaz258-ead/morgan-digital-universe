import { ArrowUpRight, Mail } from "lucide-react";
import { getSite } from "@/content/site";
import { getProfile } from "@/content/profile";
import { getDictionary } from "@/i18n/dictionary";
import type { Locale } from "@/i18n/config";
import { Meta } from "../ui/typography";

export function Footer({ locale }: { locale: Locale }) {
  const year = new Date().getFullYear();
  const site = getSite(locale);
  const profile = getProfile(locale);
  const t = getDictionary(locale);

  return (
    <footer className="border-t border-[var(--line)] bg-[var(--surface-glass)] backdrop-blur-sm pb-28">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-lg font-bold tracking-tight text-[var(--ink)]">{site.brandName}</p>
            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[var(--ink-secondary)]">{site.mission}</p>
            <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[var(--ink-secondary)] opacity-75">
              {t.footer.legal}
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            {profile.github ? (
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] hover:border-cyan-400 font-mono text-xs font-semibold text-[var(--ink)] transition-colors"
              >
                <span>GITHUB</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ) : null}
            {profile.email ? (
              <a
                href={`mailto:${profile.email}`}
                aria-label={t.contact.email}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] hover:border-amber-400 text-[var(--ink)] transition-colors"
              >
                <Mail size={16} />
              </a>
            ) : null}
          </div>
        </div>
        <hr className="my-6 border-0 border-t border-[var(--line)]" aria-hidden="true" />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Meta className="text-[var(--ink-secondary)]">© {year} {site.brandName}</Meta>
          <Meta className="text-[var(--ink-secondary)]">{t.footer.focusLine}</Meta>
        </div>
      </div>
    </footer>
  );
}
