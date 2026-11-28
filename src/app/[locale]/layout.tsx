import { GeistMono } from "geist/font/mono";
import { archivoBlack, spaceGrotesk } from "@/lib/fonts";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { AtlantisHeader } from "@/components/atlantis/AtlantisHeader";
import { SubpageChrome } from "@/components/atlantis/SubpageChrome";
import { ATLANTIS_THEME_STORAGE_KEY } from "@/lib/visual-tokens";
import { Footer } from "@/components/layout/Footer";
import { getProfile } from "@/content/profile";
import { siteUrl } from "@/lib/site-url";
import { getRouteMetadata } from "@/content/metadata";
import { visualTokens } from "@/lib/visual-tokens";
import { isLocale, locales, localeMeta } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const home = getRouteMetadata(locale).home;
  const profile = getProfile(locale);
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: home.title,
      template: "%s — WU JINHONG // ATLANTIS.OS",
    },
    description: home.description,
    alternates: {
      canonical: `/${locale}`,
      languages: { en: "/en", "zh-CN": "/zh", "x-default": "/zh" },
    },
    openGraph: {
      title: "WU JINHONG // ATLANTIS.OS",
      description: profile.headline,
      type: "website",
      locale: localeMeta[locale].ogLocale,
      url: `/${locale}`,
      images: [{ url: home.ogImage, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", images: [home.ogImage] },
  };
}

export const viewport: Viewport = {
  themeColor: visualTokens.abyssBg,
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const profile = getProfile(locale);
  const t = getDictionary(locale).nav;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: profile.displayName,
        url: siteUrl,
        description: profile.headline,
      },
      {
        "@type": "WebSite",
        name: profile.brandName,
        url: siteUrl,
        inLanguage: localeMeta[locale].htmlLang,
      },
    ],
  };

  const themeBootScript = `try{var s=localStorage.getItem(${JSON.stringify(ATLANTIS_THEME_STORAGE_KEY)});if(s==="light"){document.documentElement.classList.remove("dark");}else{document.documentElement.classList.add("dark");}}catch(e){document.documentElement.classList.add("dark");}`;

  return (
    <html
      lang={localeMeta[locale].htmlLang}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`dark ${spaceGrotesk.variable} ${archivoBlack.variable} ${GeistMono.variable}`}
    >
      <body className="blueprint-grid overflow-x-hidden antialiased selection:bg-cyan-400/25 selection:text-cyan-400">
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:border focus:border-cyan-400 focus:bg-[var(--surface)] focus:px-4 focus:py-2 focus:text-[var(--ink)]"
        >
          {t.skipToContent}
        </a>
        <AtlantisHeader locale={locale} />
        <main id="main">{children}</main>
        <SubpageChrome locale={locale} footer={<Footer locale={locale} />} />
      </body>
    </html>
  );
}
