import { describe, expect, it } from "vitest";
import { getStickyTop, getWikiLayoutMode } from "./useWikiLayout.js";

describe("getWikiLayoutMode", () => {
  it.each([
    [320, "phone"],
    [699, "phone"],
    [700, "tablet"],
    [999, "tablet"],
    [1000, "mid"],
    [1499, "mid"],
    [1500, "wide"],
    [2200, "wide"],
  ])("maps a %ipx workspace to %s", (width, mode) => {
    expect(getWikiLayoutMode(width)).toBe(mode);
  });
});

describe("getStickyTop", () => {
  it("clears a sticky header plus its gaps", () => {
    expect(getStickyTop({ headerSticky: true, headerHeight: 87 })).toBe(111);
  });
  it("only keeps the viewport gap when the header scrolls away", () => {
    expect(getStickyTop({ headerSticky: false, headerHeight: 87 })).toBe(12);
  });
});
