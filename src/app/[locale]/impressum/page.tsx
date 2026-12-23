import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getImprintOrMissing } from "@/lib/env.server";
import { routing } from "@/i18n/routing";
import ImprintContent from "@/content/legal/ImprintContent";
import MissingImprintNotice from "@/content/legal/MissingImprintNotice";
import LegalPageLayout from "@/components/LegalPageLayout";

type LegalPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: LegalPageProps): Promise<Metadata> {
  const { locale } = await params;

  return {
    title: locale === "de" ? "Impressum | Joseph Alzieb" : "Legal Notice | Joseph Alzieb",
    robots: { index: true, follow: true },
  };
}

export default async function ImprintPage({ params }: LegalPageProps) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) notFound();

  setRequestLocale(locale);
  const t = await getTranslations("legal.imprint");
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

  return (
    <LegalPageLayout title={t("title")}>
      <ImprintContent
        imprint={result.imprint}
        labels={{
          businessName: t("businessName"),
          addressHeading: t("addressHeading"),
          country: t("country"),
          contactHeading: t("contactHeading"),
          emailLabel: t("emailLabel"),
          phoneLabel: t("phoneLabel"),
          vatHeading: t("vatHeading"),
          vatNotice: t("vatNotice"),
          responsibleHeading: t("responsibleHeading"),
          disputeHeading: t("disputeHeading"),
          disputeNotice: t("disputeNotice"),
          liabilityHeading: t("liabilityHeading"),
          liabilityNotice: t("liabilityNotice"),
        }}
      />
    </LegalPageLayout>
  );
}
