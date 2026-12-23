import { describe, expect, it } from "vitest";
import { getRevealMargin } from "./viewport";

describe("getRevealMargin", () => {
  it("uses the closer trigger for a mobile viewport", () => {
    expect(getRevealMargin(375)).toBe("-30px");
  });

  it("uses the wider trigger at the tablet breakpoint", () => {
    expect(getRevealMargin(768)).toBe("-80px");
  });
});
