"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, localeMeta, switchLocaleInPath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";

export function LocaleSwitch({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const t = getDictionary(locale).nav;
  const current = pathname && pathname.length > 0 ? pathname : `/${locale}`;

  return (
    <div
      className="inline-flex items-center rounded-md border border-[var(--line)] bg-[var(--surface)] p-0.5 font-mono text-[11px]"
      aria-label={t.languageAria}
      role="group"
    >
      {locales.map((code) => {
        const active = code === locale;
        return (
          <Link
            key={code}
            href={switchLocaleInPath(current, code)}
            hrefLang={localeMeta[code].htmlLang}
            aria-current={active ? "true" : undefined}
            className={`px-2 py-1 rounded font-semibold uppercase tracking-wider transition-colors ${
              active
                ? "bg-cyan-600 dark:bg-cyan-400 text-white dark:text-slate-950"
                : "text-[var(--ink-secondary)] hover:text-[var(--ink)]"
            }`}
          >
            {localeMeta[code].short}
          </Link>
        );
      })}
    </div>
  );
}
