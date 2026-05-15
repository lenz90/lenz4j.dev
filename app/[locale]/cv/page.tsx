import { notFound } from "next/navigation";
import { CvPage } from "@/components/cv/cv-page";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export default async function PrintableCvPage({ params }: PageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return <CvPage dictionary={getDictionary(locale)} locale={locale} />;
}
