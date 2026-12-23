import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import Footer from "./Footer";

export default async function LegalPageLayout({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const t = await getTranslations("legal");

  return (
    <>
      <section className="px-4 pt-28 pb-16">
        <article className="max-w-3xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors mb-8"
          >
            <span aria-hidden="true">←</span>
            {t("backHome")}
          </Link>

          <header className="pb-7 mb-8 border-b border-card-border/50">
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-foreground tracking-tight">
              {title}
            </h1>
          </header>

          <div className="space-y-8 text-muted leading-relaxed [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground [&_h2]:mb-3 [&_p]:mb-3 [&_a]:text-primary [&_a]:underline-offset-4 [&_a:hover]:underline">
            {children}
          </div>
        </article>
      </section>
      <Footer />
    </>
  );
}
