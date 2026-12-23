import { describe, expect, it } from "vitest";
import { formspreeEndpoint, loadImprint, readImprint } from "./env";
import { getImprint } from "./env.server";

describe("readImprint", () => {
  it("trims required fields and uses the fallback email when optional fields are blank", () => {
    expect(
      readImprint(
        {
          IMPRINT_STREET: "  Main Street 1  ",
          IMPRINT_POSTAL_CODE: "  40210 ",
          IMPRINT_CITY: " Düsseldorf  ",
          IMPRINT_PHONE: "   ",
        },
        "fallback@example.com",
      ),
    ).toEqual({
      street: "Main Street 1",
      postalCode: "40210",
      city: "Düsseldorf",
      email: "fallback@example.com",
      phone: undefined,
    });
  });

  it("rejects whitespace-only required values and names the missing variable", () => {
    expect(() =>
      readImprint(
        {
          IMPRINT_STREET: "Main Street 1",
          IMPRINT_POSTAL_CODE: "40210",
          IMPRINT_CITY: "  ",
        },
        "fallback@example.com",
      ),
    ).toThrow(/IMPRINT_CITY/);
  });

  it("reports every missing required environment variable", () => {
    expect(() => readImprint({}, "fallback@example.com")).toThrow(
      /IMPRINT_STREET.*IMPRINT_POSTAL_CODE.*IMPRINT_CITY/,
    );
  });

  it("uses and trims an explicitly configured email", () => {
    expect(
      readImprint(
        {
          IMPRINT_STREET: "Main Street 1",
          IMPRINT_POSTAL_CODE: "40210",
          IMPRINT_CITY: "Düsseldorf",
          IMPRINT_EMAIL: "  contact@example.com  ",
        },
        "fallback@example.com",
      ).email,
    ).toBe("contact@example.com");
  });
});

describe("getImprint", () => {
  it("reads the required public imprint details from process.env", () => {
    const names = [
      "IMPRINT_STREET",
      "IMPRINT_POSTAL_CODE",
      "IMPRINT_CITY",
      "IMPRINT_EMAIL",
      "IMPRINT_PHONE",
    ] as const;
    const previous = Object.fromEntries(names.map((name) => [name, process.env[name]]));

    process.env.IMPRINT_STREET = "Example Street 1";
    process.env.IMPRINT_POSTAL_CODE = "40210";
    process.env.IMPRINT_CITY = "Düsseldorf";
    delete process.env.IMPRINT_EMAIL;
    delete process.env.IMPRINT_PHONE;

    try {
      expect(getImprint()).toEqual({
        street: "Example Street 1",
        postalCode: "40210",
        city: "Düsseldorf",
        email: "josephalzieb@gmail.com",
        phone: undefined,
      });
    } finally {
      for (const name of names) {
        const value = previous[name];
        if (value === undefined) delete process.env[name];
        else process.env[name] = value;
      }
    }
  });
});

describe("loadImprint", () => {
  const complete = {
    IMPRINT_STREET: "Main Street 1",
    IMPRINT_POSTAL_CODE: "40210",
    IMPRINT_CITY: "Düsseldorf",
  };

  it("returns the imprint when all required values are set", () => {
    expect(loadImprint(complete, "fallback@example.com", "development")).toEqual({
      imprint: {
        street: "Main Street 1",
        postalCode: "40210",
        city: "Düsseldorf",
        email: "fallback@example.com",
        phone: undefined,
      },
    });
  });

  it("reports missing values instead of throwing during development", () => {
    expect(loadImprint({ IMPRINT_STREET: "Main Street 1" }, "x@y.de", "development")).toEqual({
      missing: ["IMPRINT_POSTAL_CODE", "IMPRINT_CITY"],
    });
  });

  it("still fails a production build when required values are missing", () => {
    expect(() => loadImprint({}, "x@y.de", "production")).toThrow(
      /IMPRINT_STREET.*IMPRINT_POSTAL_CODE.*IMPRINT_CITY/,
    );
  });
});

describe("formspreeEndpoint", () => {
  it("trims the form id before building the endpoint", () => {
    expect(formspreeEndpoint(" abc ")).toBe("https://formspree.io/f/abc");
  });

  it.each([undefined, "", "   "])("returns null for an unset or blank id (%s)", (id) => {
    expect(formspreeEndpoint(id)).toBeNull();
  });
});
