import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import LegalPageLayout from "@/components/LegalPageLayout";
import { getImprintOrMissing } from "@/lib/env.server";
import { routing } from "@/i18n/routing";
import MissingImprintNotice from "@/content/legal/MissingImprintNotice";
import PrivacyDe from "@/content/legal/privacy-de";
import PrivacyEn from "@/content/legal/privacy-en";

type LegalPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: LegalPageProps): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: locale === "de" ? "Datenschutzerklärung | Joseph Alzieb" : "Privacy Policy | Joseph Alzieb",
    robots: { index: true, follow: true },
  };
}

export default async function PrivacyPage({ params }: LegalPageProps) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) notFound();

  setRequestLocale(locale);
  const t = await getTranslations("legal.privacy");
  const tLegal = await getTranslations("legal");
  const result = getImprintOrMissing();

  if ("missing" in result) {
    return (
      <LegalPageLayout title={t("title")}>
        <MissingImprintNotice
          missing={result.missing}
          title={tLegal("missingConfig.title")}
          description={tLegal("missingConfig.description")}
        />
      </LegalPageLayout>
    );
  }

  const imprint = result.imprint;

  return (
    <LegalPageLayout title={t("title")}>
      {locale === "de" ? <PrivacyDe imprint={imprint} /> : <PrivacyEn imprint={imprint} />}
    </LegalPageLayout>
  );
}
