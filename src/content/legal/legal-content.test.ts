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
};

describe("imprint content", () => {
  it("renders the name, address and email required by § 5 DDG", () => {
    const html = renderToStaticMarkup(createElement(ImprintContent, { imprint, labels: imprintLabels }));

    expect(html).toContain("Joseph Alzieb – Software Solutions");
    expect(html).toContain("Example Street 1");
    expect(html).toContain("40210 Düsseldorf");
    expect(html).toContain('href="mailto:joseph@example.invalid"');
  });

  it("contains only the § 5 DDG sections, no optional legal boilerplate", () => {
    const html = renderToStaticMarkup(createElement(ImprintContent, { imprint, labels: imprintLabels }));

    expect(html.match(/<h2>/g)).toHaveLength(2);
    for (const removed of ["Einzelunternehmer", "§ 19 UStG", "MStV", "Streitbeilegung", "Haftung"]) {
      expect(html).not.toContain(removed);
    }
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
  it("covers the Art. 13 GDPR essentials in German", () => {
    const html = renderToStaticMarkup(createElement(PrivacyDe, { imprint }));

    expect(html).toContain("Example Street 1");
    expect(html).toContain('href="mailto:joseph@example.invalid"');
    expect(html).toContain("Vercel Inc.");
    expect(html).toContain("Data Privacy Framework");
    expect(html).toContain("Formspree, Inc.");
    expect(html).toContain("Standardvertragsklauseln");
    expect(html).toContain("Gmail");
    expect(html).toContain("localStorage");
    expect(html).toContain("Art. 6 Abs. 1 lit. f DSGVO");
    expect(html).toContain("ldi.nrw.de");
  });

  it("covers the Art. 13 GDPR essentials in English", () => {
    const html = renderToStaticMarkup(createElement(PrivacyEn, { imprint }));

    expect(html).toContain("Example Street 1");
    expect(html).toContain('href="mailto:joseph@example.invalid"');
    expect(html).toContain("Vercel Inc.");
    expect(html).toContain("Data Privacy Framework");
    expect(html).toContain("Formspree, Inc.");
    expect(html).toContain("Standard Contractual Clauses");
    expect(html).toContain("Gmail");
    expect(html).toContain("localStorage");
    expect(html).toContain("Article 6(1)(f) GDPR");
    expect(html).toContain("ldi.nrw.de");
  });

  it.each([
    ["de", PrivacyDe],
    ["en", PrivacyEn],
  ] as const)("keeps the %s policy to five sections without visitor-irrelevant details", (_, Policy) => {
    const html = renderToStaticMarkup(createElement(Policy, { imprint }));

    expect(html.match(/<h2>/g)).toHaveLength(5);
    for (const removed of ["Google Fonts", "GitHub", "vercel.com/legal/dpa", "participant/"]) {
      expect(html).not.toContain(removed);
    }
  });
});
