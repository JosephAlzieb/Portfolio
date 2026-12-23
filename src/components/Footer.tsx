import { getTranslations } from "next-intl/server";
import { personalInfo } from "@/lib/data";
import { Link } from "@/i18n/routing";
import SocialLinks from "./SocialLinks";

/**
 * Footer with gradient top border, social links, and copyright.
 * Server component - no client JS needed.
 */
export default async function Footer() {
  const t = await getTranslations("footer");

  return (
    <footer className="relative pt-10 pb-8 px-4">
      {/* Gradient top border */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center gap-5">
          {/* Social links */}
          <SocialLinks size={18} />

          {/* Copyright */}
          <p className="text-sm text-muted">
            &copy; {new Date().getFullYear()} {personalInfo.name}. {t("rights")}
          </p>

          <p className="text-xs text-muted/70">
            {personalInfo.freelanceBusiness} · {t("business")}
          </p>

          <nav aria-label={t("legal_navigation")} className="flex items-center gap-3 text-xs text-muted/70">
            <Link href="/impressum" className="hover:text-primary transition-colors">
              {t("imprint")}
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/datenschutz" className="hover:text-primary transition-colors">
              {t("privacy")}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
