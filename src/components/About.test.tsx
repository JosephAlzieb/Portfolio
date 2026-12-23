import { renderToStaticMarkup } from "react-dom/server";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it } from "vitest";
import de from "@/messages/de.json";
import en from "@/messages/en.json";
import About from "./About";

function renderAbout(locale: "de" | "en") {
  return renderToStaticMarkup(
    <NextIntlClientProvider locale={locale} messages={locale === "de" ? de : en}>
      <About />
    </NextIntlClientProvider>,
  );
}

describe("About section", () => {
  it.each(["de", "en"] as const)("never mentions the employer (%s)", (locale) => {
    expect(renderAbout(locale).toLowerCase()).not.toContain("gebit");
  });

  it.each(["de", "en"] as const)("renders five info cards (%s)", (locale) => {
    expect(renderAbout(locale).match(/data-info-card/g)).toHaveLength(5);
  });

  it("shows the professional background and localized card values in German", () => {
    const html = renderAbout("de");

    for (const text of ["ECLASS", "Verwaltungsschale", "Digitalen Produktpass", "Einzelhandel", "Deutsch, Englisch, Arabisch", "Düsseldorf, Deutschland"]) {
      expect(html).toContain(text);
    }
  });

  it("links the highlighted freelance card to the contact form", () => {
    const html = renderAbout("en");

    expect(html).toMatch(/data-info-card="freelance"[\s\S]*href="#contact"/);
    expect(html).toContain("Software Solutions");
  });
});
