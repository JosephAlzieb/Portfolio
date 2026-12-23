import { describe, expect, it } from "vitest";
import { personalInfo } from "./data";

describe("personalInfo", () => {
  it("keeps the approved freelance business name for the portfolio disclosures", () => {
    expect(personalInfo.freelanceBusiness).toBe("Software Solutions");
  });
});
