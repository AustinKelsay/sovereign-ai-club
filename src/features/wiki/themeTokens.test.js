import { describe, expect, it } from "vitest";
import { formatRgba, parseColor, resolveThemeColor } from "./themeTokens.js";

describe("parseColor", () => {
  it("parses hex in 3, 6 and 8 digit forms", () => {
    expect(parseColor("#abc")).toEqual({ r: 170, g: 187, b: 204, a: 1 });
    expect(parseColor("#5ccb89")).toEqual({ r: 92, g: 203, b: 137, a: 1 });
    expect(parseColor("#5ccb8980").a).toBeCloseTo(0.5, 1);
  });

  it("parses rgb()/rgba() in comma and space syntax", () => {
    expect(parseColor("rgb(10, 20, 30)")).toEqual({ r: 10, g: 20, b: 30, a: 1 });
    expect(parseColor("rgba(10, 20, 30, 0.4)")).toEqual({ r: 10, g: 20, b: 30, a: 0.4 });
    expect(parseColor("rgb(10 20 30 / 50%)")).toEqual({ r: 10, g: 20, b: 30, a: 0.5 });
  });

  it("parses hsl() and browser-serialized color(srgb)", () => {
    expect(parseColor("hsl(0 100% 50%)")).toEqual({ r: 255, g: 0, b: 0, a: 1 });
    expect(parseColor("hsla(120, 100%, 25%, 0.5)")).toEqual({ r: 0, g: 128, b: 0, a: 0.5 });
    expect(parseColor("color(srgb 0.5 0.25 1 / 0.45)")).toEqual({ r: 128, g: 64, b: 255, a: 0.45 });
  });

  it("returns null for unsupported input instead of NaN channels", () => {
    expect(parseColor("color-mix(in srgb, red 50%, blue)")).toBeNull();
    expect(parseColor("#12")).toBeNull();
    expect(parseColor("not a color")).toBeNull();
    expect(parseColor(undefined)).toBeNull();
  });
});

describe("resolveThemeColor", () => {
  it("falls back to the built-in token default when no stylesheet is present", () => {
    expect(resolveThemeColor("--graph-meetup")).toEqual({ r: 92, g: 203, b: 137, a: 1 });
    expect(formatRgba({ r: 1, g: 2, b: 3 }, 0.5)).toBe("rgba(1, 2, 3, 0.5)");
  });
});
