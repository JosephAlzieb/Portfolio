import { describe, expect, it } from "vitest";
import { getInitialTheme, getNextTheme } from "./theme";

describe("theme preference", () => {
  it("uses a valid saved preference before the system preference", () => {
    expect(getInitialTheme("dark", false)).toBe("dark");
  });

  it("uses the system preference when there is no valid saved preference", () => {
    expect(getInitialTheme(null, true)).toBe("dark");
    expect(getInitialTheme("invalid", false)).toBe("light");
  });

  it("toggles the current theme", () => {
    expect(getNextTheme("light")).toBe("dark");
    expect(getNextTheme("dark")).toBe("light");
  });
});
