import { notFound } from "next/navigation";
import { AtlantisHomeView } from "@/components/atlantis/AtlantisHomeView";
import { isLocale } from "@/i18n/config";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <AtlantisHomeView locale={locale} />;
}
