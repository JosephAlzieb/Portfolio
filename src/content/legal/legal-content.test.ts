import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import type { ImprintData } from "@/lib/env";
import ImprintContent from "./ImprintContent";
import MissingImprintNotice from "./MissingImprintNotice";
import PrivacyDe from "./privacy-de";
import PrivacyEn from "./privacy-en";

describe("missing imprint notice", () => {
  it("names every missing variable and points to .env.local", () => {
    const html = renderToStaticMarkup(
      createElement(MissingImprintNotice, {
        missing: ["IMPRINT_STREET", "IMPRINT_CITY"],
        title: "Impressumsdaten fehlen",
        description: "Lege die Werte in .env.local an.",
      }),
    );

    expect(html).toContain('role="alert"');
    expect(html).toContain("Impressumsdaten fehlen");
    expect(html).toContain("<code>IMPRINT_STREET</code>");
    expect(html).toContain("<code>IMPRINT_CITY</code>");
    expect(html).toContain(".env.local");
  });
});

const imprint: ImprintData = {
  street: "Example Street 1",
  postalCode: "40210",
  city: "Düsseldorf",
  email: "joseph@example.invalid",
};

const imprintLabels = {
  businessName: "Joseph Alzieb – Software Solutions",
  addressHeading: "Angaben gemäß § 5 DDG",
  country: "Deutschland",
  contactHeading: "Kontakt",
  emailLabel: "E-Mail",
  phoneLabel: "Telefon",
  vatHeading: "Umsatzsteuer",
  vatNotice: "Gemäß § 19 UStG wird keine Umsatzsteuer berechnet.",
  responsibleHeading: "Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV",
  disputeHeading: "Verbraucherstreitbeilegung",
  disputeNotice: "Ich bin nicht bereit, an Streitbeilegungsverfahren teilzunehmen.",
  liabilityHeading: "Haftung für Links",
  liabilityNotice: "Für externe Inhalte sind deren Betreiber verantwortlich.",
};

describe("imprint content", () => {
  it("renders the address and email supplied by the environment", () => {
    const html = renderToStaticMarkup(createElement(ImprintContent, { imprint, labels: imprintLabels }));

    expect(html).toContain("Example Street 1");
    expect(html).toContain("40210 Düsseldorf");
    expect(html).toContain('href="mailto:joseph@example.invalid"');
    expect(html).not.toContain("Einzelunternehmer");
  });

  it("omits an optional phone number when it is not configured", () => {
    const html = renderToStaticMarkup(createElement(ImprintContent, { imprint, labels: imprintLabels }));

    expect(html).not.toContain("Telefon");
  });

  it("renders a configured phone number as a telephone link", () => {
    const html = renderToStaticMarkup(
      createElement(ImprintContent, {
        imprint: { ...imprint, phone: "+49 211 123456" },
        labels: imprintLabels,
      }),
    );

    expect(html).toContain('href="tel:+49211123456"');
    expect(html).toContain("+49 211 123456");
  });
});

describe("privacy policy content", () => {
  it("documents the German processing providers and EU SCC transfer basis", () => {
    const html = renderToStaticMarkup(createElement(PrivacyDe, { imprint }));

    expect(html).toContain("Vercel Inc.");
    expect(html).toContain("Formspree, Inc.");
    expect(html).toContain("Standardvertragsklauseln");
    expect(html).toContain("Vercel handelt je nach Datenkategorie als Auftragsverarbeiter");
    expect(html).toContain("Wenn die im Formspree-Konto konfigurierte Empfängeradresse bei Gmail gehostet ist");
    expect(html).toContain("Example Street 1");
    expect(html).toContain("localStorage");
  });

  it("documents the English processing providers and EU SCC transfer basis", () => {
    const html = renderToStaticMarkup(createElement(PrivacyEn, { imprint }));

    expect(html).toContain("Vercel Inc.");
    expect(html).toContain("Formspree, Inc.");
    expect(html).toContain("Standard Contractual Clauses");
    expect(html).toContain("Vercel may act as a data processor");
    expect(html).toContain("If the recipient address configured in Formspree is hosted by Gmail");
    expect(html).toContain("Example Street 1");
    expect(html).toContain("localStorage");
  });
});
