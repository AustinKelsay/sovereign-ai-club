import { describe, expect, it } from "vitest";
import {
  computeFitCamera,
  createCollideForce,
  getLabelAlpha,
  getLabelRevealScale,
  getLinkDistance,
  getLinkStrength,
  getNodeCharge,
  getNodeRadius,
  pickDirectionalNode,
  planLabels,
} from "./wikiGraphLayout.js";

describe("node sizing", () => {
  it("keeps growing across the real degree range instead of saturating at 28", () => {
    expect(getNodeRadius(28)).toBeLessThan(getNodeRadius(79));
    expect(getNodeRadius(79)).toBeLessThan(getNodeRadius(188));
    expect(getNodeRadius(0)).toBeGreaterThan(0);
    expect(getNodeRadius(10, 2)).toBeCloseTo(getNodeRadius(10) * 2);
  });
});

describe("hub dampening", () => {
  it("makes topic links weaker and longer than wiki links", () => {
    const wiki = getLinkStrength({ kind: "wiki" }, 5, 8, 0.6);
    const topic = getLinkStrength({ kind: "topic" }, 5, 8, 0.6);
    expect(topic).toBeLessThan(wiki / 3);
    expect(getLinkDistance({ kind: "topic" }, 50)).toBeGreaterThan(getLinkDistance({ kind: "wiki" }, 50));
  });

  it("loosens links on hubs and caps strength at 1", () => {
    expect(getLinkStrength({ kind: "wiki" }, 150, 150, 0.6)).toBeLessThan(getLinkStrength({ kind: "wiki" }, 2, 2, 0.6));
    expect(getLinkStrength({ kind: "wiki" }, 1, 1, 1)).toBeLessThanOrEqual(1);
    expect(getLinkStrength({ kind: "wiki" }, 0, undefined, 1)).toBeLessThanOrEqual(1);
  });

  it("scales charge sub-linearly with degree and by the repel slider", () => {
    expect(getNodeCharge(100, 9)).toBeLessThan(getNodeCharge(4, 9));
    expect(Math.abs(getNodeCharge(100, 9))).toBeLessThan(Math.abs(getNodeCharge(4, 9)) * 25);
    expect(getNodeCharge(10, 0)).toBeCloseTo(0);
  });

  it("collide force separates overlapping nodes and respects pins", () => {
    const a = { x: 0, y: 0, vx: 0, vy: 0, r: 5 };
    const b = { x: 1, y: 0, vx: 0, vy: 0, r: 5 };
    const force = createCollideForce((node) => node.r, 0);
    force.initialize([a, b]);
    force();
    expect(a.vx).toBeLessThan(0);
    expect(b.vx).toBeGreaterThan(0);

    const pinned = { x: 0, y: 0, vx: 0, vy: 0, fx: 0, fy: 0, r: 5 };
    const free = { x: 1, y: 0, vx: 0, vy: 0, r: 5 };
    const pinForce = createCollideForce((node) => node.r, 0);
    pinForce.initialize([pinned, free]);
    pinForce();
    expect(pinned.vx).toBe(0);
    expect(free.vx).toBeGreaterThan(0);
  });
});

describe("computeFitCamera", () => {
  it("centers on the bounds and clamps zoom", () => {
    const camera = computeFitCamera(
      [{ x: 0, y: 0 }, { x: 200, y: 100 }],
      { width: 1000, height: 600, padding: 50, maxZoom: 3 },
    );
    expect(camera.x).toBe(100);
    expect(camera.y).toBe(50);
    expect(camera.zoom).toBe(3);
    const wide = computeFitCamera([{ x: -2000, y: 0 }, { x: 2000, y: 0 }], { width: 1000, height: 600, padding: 50, minZoom: 0.2 });
    expect(wide.zoom).toBeCloseTo(0.225, 3);
  });

  it("accounts for node radius, ignores bad points and handles empty or zero-size input", () => {
    const withRadius = computeFitCamera([{ x: 0, y: 0, r: 100 }], { width: 400, height: 400, padding: 0, maxZoom: 10 });
    expect(withRadius.zoom).toBeCloseTo(2);
    expect(computeFitCamera([{ x: NaN, y: 0 }], { width: 100, height: 100 })).toBeNull();
    expect(computeFitCamera([], { width: 100, height: 100 })).toBeNull();
    expect(computeFitCamera([{ x: 1, y: 1 }], { width: 0, height: 100 })).toBeNull();
  });
});

describe("label LOD", () => {
  it("reveals hub labels sooner than leaf labels and later as the threshold rises", () => {
    expect(getLabelRevealScale(100, 0.5)).toBeLessThan(getLabelRevealScale(1, 0.5));
    expect(getLabelRevealScale(5, 0.9)).toBeGreaterThan(getLabelRevealScale(5, 0.1));
  });

  it("fades in across a band above the reveal scale", () => {
    expect(getLabelAlpha(0.5, 1)).toBe(0);
    expect(getLabelAlpha(1.1, 1)).toBeGreaterThan(0);
    expect(getLabelAlpha(1.1, 1)).toBeLessThan(1);
    expect(getLabelAlpha(2, 1)).toBe(1);
  });
});

describe("planLabels", () => {
  const box = (id, x, priority, extra = {}) => ({ id, x, y: 0, width: 10, height: 4, priority, ...extra });

  it("skips lower-priority labels that overlap a placed one", () => {
    const placed = planLabels([box("low", 5, 1), box("high", 0, 9), box("far", 50, 0)]);
    expect([...placed].sort()).toEqual(["far", "high"]);
  });

  it("always places forced labels first, even over a higher-degree hub", () => {
    const placed = planLabels([box("hub", 0, 500), box("selected", 4, 0, { forced: true })]);
    expect(placed.has("selected")).toBe(true);
    expect(placed.has("hub")).toBe(false);
  });

  it("allows adjacent, non-overlapping boxes", () => {
    expect(planLabels([box("a", 0, 1), box("b", 10, 1)]).size).toBe(2);
  });
});

describe("pickDirectionalNode", () => {
  const origin = { id: "o", x: 0, y: 0 };
  it("chooses the nearest candidate in the requested direction", () => {
    const candidates = [
      { id: "right-far", x: 300, y: 0 },
      { id: "right-near", x: 50, y: 10 },
      { id: "left", x: -50, y: 0 },
    ];
    expect(pickDirectionalNode(origin, candidates, { x: 1, y: 0 }).id).toBe("right-near");
    expect(pickDirectionalNode(origin, candidates, { x: -1, y: 0 }).id).toBe("left");
    expect(pickDirectionalNode(origin, candidates, { x: 0, y: -1 })).toBeNull();
  });
});
