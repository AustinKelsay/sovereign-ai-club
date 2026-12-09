import { describe, expect, it } from "vitest";
import {
  buildNodeTooltip,
  getGraphPalette,
  getLinkColor,
  getLinkParticleCount,
  getLinkState,
  getLinkWidth,
  getNodeBaseColor,
  getTruncatedLabel,
  resetGraphPalette,
} from "./wikiGraphVisuals.js";

describe("wikiGraphVisuals", () => {
  it("classifies links relative to the active node", () => {
    const link = { source: { id: "a" }, target: "b", kind: "wiki" };
    expect(getLinkState(link, null)).toBe("idle");
    expect(getLinkState(link, "a")).toBe("highlight");
    expect(getLinkState(link, "b")).toBe("highlight");
    expect(getLinkState(link, "z")).toBe("dim");
  });

  it("keeps idle topic links faint but visible, and orders dim < idle < highlight", () => {
    resetGraphPalette();
    const alphaOf = (color) => Number(color.match(/([\d.]+)\)$/)[1]);
    const topic = alphaOf(getLinkColor({ kind: "topic" }, "idle"));
    const wiki = alphaOf(getLinkColor({ kind: "wiki" }, "idle"));
    expect(topic).toBeGreaterThan(0);
    expect(topic).toBeLessThanOrEqual(wiki * 1.5);
    expect(alphaOf(getLinkColor({ kind: "wiki" }, "dim"))).toBeLessThan(wiki);
    expect(alphaOf(getLinkColor({ kind: "wiki" }, "highlight"))).toBeGreaterThan(wiki);
  });

  it("widens highlighted links and honors the thickness multiplier", () => {
    expect(getLinkWidth({ kind: "wiki" }, "highlight")).toBeGreaterThan(getLinkWidth({ kind: "wiki" }, "idle"));
    expect(getLinkWidth({ kind: "wiki" }, "idle", 2)).toBeCloseTo(getLinkWidth({ kind: "wiki" }, "idle") * 2);
  });

  it("only runs particles on highlighted links and never under reduced motion", () => {
    expect(getLinkParticleCount("highlight")).toBeGreaterThan(0);
    expect(getLinkParticleCount("idle")).toBe(0);
    expect(getLinkParticleCount("dim")).toBe(0);
    expect(getLinkParticleCount("highlight", { animate: false })).toBe(0);
    expect(getLinkParticleCount("highlight", { reducedMotion: true })).toBe(0);
  });

  it("colors nodes by type, falling back to neutral, or by tag group", () => {
    const palette = getGraphPalette();
    expect(getNodeBaseColor({ id: "a", type: "entity" }, palette)).toBe(palette.types.entity);
    expect(getNodeBaseColor({ id: "a", type: "unknown" }, palette)).toBe(palette.fallback);
    const tagColors = new Map([["a", { r: 1, g: 2, b: 3 }]]);
    expect(getNodeBaseColor({ id: "a", type: "entity" }, palette, { colorBy: "tag", tagColors })).toEqual({ r: 1, g: 2, b: 3 });
    expect(getNodeBaseColor({ id: "b", type: "entity" }, palette, { colorBy: "tag", tagColors })).toBe(palette.fallback);
  });

  it("truncates long labels", () => {
    expect(getTruncatedLabel("short")).toBe("short");
    expect(getTruncatedLabel("x".repeat(50), 10)).toHaveLength(10);
    expect(getTruncatedLabel(null)).toBe("");
  });

  it("builds a tooltip with title, type, and link count", () => {
    const html = buildNodeTooltip({ label: "Open Models", type: "concept", degree: 3 });
    expect(html).toContain("Open Models");
    expect(html).toContain("concept");
    expect(html).toContain("3 links");
    expect(buildNodeTooltip({ label: "A", type: "entity", degree: 1 })).toContain("1 link<");
  });

  it("escapes HTML in tooltip labels", () => {
    const html = buildNodeTooltip({ label: "<img onerror=x>", type: "entity", degree: 0 });
    expect(html).not.toContain("<img");
    expect(html).toContain("&lt;img");
  });
});
