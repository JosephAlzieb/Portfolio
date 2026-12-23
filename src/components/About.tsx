"use client";

import { useTranslations } from "next-intl";
import { personalInfo } from "@/lib/data";
import AnimatedSection from "./AnimatedSection";
import { FiMapPin, FiTarget, FiBook, FiGlobe, FiZap, FiArrowRight } from "react-icons/fi";

type Tone = "primary" | "secondary" | "accent";

const toneClasses: Record<Tone, { icon: string; hover: string }> = {
  primary: { icon: "bg-primary/10 text-primary", hover: "hover:border-primary/40" },
  secondary: { icon: "bg-secondary/10 text-secondary", hover: "hover:border-secondary/40" },
  accent: { icon: "bg-accent/10 text-accent", hover: "hover:border-accent/40" },
};

function InfoCard({
  id,
  icon,
  label,
  value,
  detail,
  tone,
}: {
  id: string;
  icon: React.ReactNode;
  label: string;
  value: string;
  detail?: string;
  tone: Tone;
}) {
  const classes = toneClasses[tone];

  return (
    <div
      data-info-card={id}
      className={`group flex h-full items-start gap-4 rounded-2xl border border-card-border/60 bg-card/60 p-4 sm:p-5 backdrop-blur-sm transition-all duration-300 motion-safe:hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/5 ${classes.hover}`}
    >
      <div
        className={`flex size-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 motion-safe:group-hover:scale-110 ${classes.icon}`}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <p className="mb-1 text-[11px] font-medium uppercase tracking-wider text-muted/80">{label}</p>
        <p className="text-sm sm:text-[15px] font-semibold leading-snug text-foreground break-words">{value}</p>
        {detail && <p className="mt-1 text-xs leading-snug text-muted">{detail}</p>}
      </div>
    </div>
  );
}

/**
 * About section: background story on the left, profile facts as cards on the right.
 * Stacks below `lg` so the cards keep enough width on tablets and phones.
 */
export default function About() {
  const t = useTranslations("about");

  const cards = [
    { id: "location", icon: <FiMapPin className="size-5" />, tone: "primary" as const },
    { id: "focus", icon: <FiTarget className="size-5" />, tone: "secondary" as const, detail: true },
    { id: "education", icon: <FiBook className="size-5" />, tone: "accent" as const, detail: true },
    { id: "languages", icon: <FiGlobe className="size-5" />, tone: "primary" as const },
  ];

  return (
    <section id="about" className="py-24 px-4 bg-background relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/[0.03] rounded-full blur-[100px] -translate-y-1/2 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/[0.03] rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <AnimatedSection>
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 sm:mb-14 gradient-text">
            {t("heading")}
          </h2>
        </AnimatedSection>

        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:items-center">
          <AnimatedSection delay={0.1}>
            <div className="relative lg:pl-8">
              <div className="absolute left-0 top-2 bottom-2 hidden w-[3px] rounded-full bg-gradient-to-b from-primary via-secondary to-accent lg:block" />
              <div className="space-y-5 text-[15px] sm:text-base leading-[1.8] text-muted">
                <p className="text-base sm:text-lg font-medium leading-relaxed text-foreground/90">{t("p1")}</p>
                <p>{t("p2")}</p>
              </div>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            {cards.map((card, i) => (
              <AnimatedSection key={card.id} delay={0.15 + i * 0.08}>
                <InfoCard
                  id={card.id}
                  icon={card.icon}
                  tone={card.tone}
                  label={t(`cards.${card.id}.label`)}
                  value={t(`cards.${card.id}.value`)}
                  detail={card.detail ? t(`cards.${card.id}.detail`) : undefined}
                />
              </AnimatedSection>
            ))}

            <AnimatedSection delay={0.15 + cards.length * 0.08} className="sm:col-span-2">
              <div
                data-info-card="freelance"
                className="rounded-2xl bg-gradient-to-r from-primary via-secondary to-accent p-px shadow-lg shadow-primary/10"
              >
                <div className="flex flex-col gap-4 rounded-[15px] bg-card p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                  <div className="flex items-start gap-4">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-white">
                      <FiZap className="size-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="mb-1 text-[11px] font-medium uppercase tracking-wider text-muted/80">
                        {t("cards.freelance.label")}
                      </p>
                      <p className="font-heading text-lg font-bold leading-tight text-foreground">
                        {personalInfo.freelanceBusiness}
                      </p>
                      <p className="mt-1.5 inline-flex items-center gap-2 text-xs font-medium text-emerald-500">
                        <span className="relative flex size-2" aria-hidden="true">
                          <span className="absolute inline-flex size-full rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
                          <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                        </span>
                        {t("cards.freelance.status")}
                      </p>
                    </div>
                  </div>
                  <a
                    href="#contact"
                    className="group inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-dark sm:w-auto"
                  >
                    {t("cards.freelance.cta")}
                    <FiArrowRight className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
