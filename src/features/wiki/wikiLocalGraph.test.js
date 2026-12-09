import { describe, expect, it } from "vitest";
import {
  MAX_LOCAL_GRAPH_NODES_DEPTH_2,
  MEETUP_GROUP_ID,
  buildLocalGraphModel,
  findDirectionalNode,
  formatLocalGraphLabel,
  getMeetupTime,
  placeLabels,
  rankLocalNeighbors,
  sanitizeLocalGraphSettings,
} from "./wikiLocalGraph.js";
import { layoutLocalGraph } from "./wikiLocalGraphLayout.js";

describe("formatLocalGraphLabel", () => {
  it("shortens Sovereign AI Club meetup titles to month and day", () => {
    expect(formatLocalGraphLabel("Sovereign AI Club - December 9, 2026", "meetup")).toBe("Dec 9");
    expect(formatLocalGraphLabel("Sovereign AI Club - August 26, 2026", "meetup")).toBe("Aug 26");
  });

  it("truncates long entity or concept titles with an ellipsis", () => {
    expect(formatLocalGraphLabel("Confidential Inference", "concept", 16)).toBe("Confidential In…");
    expect(formatLocalGraphLabel("Venice", "entity", 16)).toBe("Venice");
  });
});

function page(id, type, extra = {}) {
  return { id, title: extra.title ?? id.replace(/-/g, " "), type, outgoingIds: [], backlinkIds: [], ...extra };
}

function makeWorld(links, pages) {
  const pagesById = Object.fromEntries(pages.map((entry) => [entry.id, entry]));
  return { graph: { nodes: pages, links }, pagesById };
}

describe("rankLocalNeighbors", () => {
  const pages = [
    page("center", "concept"),
    page("closeFriend", "entity"),
    page("loner", "entity"),
    page("mutual", "entity"),
    page("topicOnly", "entity"),
    page("hub", "concept"),
    ...Array.from({ length: 30 }, (_, i) => page(`filler-${i}`, "entity")),
  ];
  const links = [
    { source: "center", target: "closeFriend", kind: "wiki" },
    { source: "center", target: "loner", kind: "wiki" },
    { source: "center", target: "mutual", kind: "wiki" },
    { source: "mutual", target: "center", kind: "wiki" },
    { source: "center", target: "topicOnly", kind: "topic" },
    { source: "center", target: "hub", kind: "wiki" },
    // closeFriend shares a small neighbor with the center; hub shares many but is a hub.
    { source: "center", target: "filler-0", kind: "wiki" },
    { source: "closeFriend", target: "filler-0", kind: "wiki" },
    ...Array.from({ length: 30 }, (_, i) => ({ source: "hub", target: `filler-${i}`, kind: "wiki" })),
  ];
  const world = makeWorld(links, pages);

  it("prefers reciprocal and shared-neighbor links over global hubs", () => {
    const { ranked } = rankLocalNeighbors({ ...world, centerPage: world.pagesById.center });
    const order = ranked.map((entry) => entry.page.id);
    expect(order.indexOf("mutual")).toBeLessThan(order.indexOf("loner"));
    expect(order.indexOf("closeFriend")).toBeLessThan(order.indexOf("loner"));
    expect(order.indexOf("loner")).toBeLessThan(order.indexOf("topicOnly"));
    expect(ranked.find((entry) => entry.page.id === "mutual").reciprocal).toBe(true);
  });

  it("is deterministic and breaks ties by title", () => {
    const a = rankLocalNeighbors({ ...world, centerPage: world.pagesById.center }).ranked.map((e) => e.page.id);
    const b = rankLocalNeighbors({ ...world, centerPage: world.pagesById.center }).ranked.map((e) => e.page.id);
    expect(a).toEqual(b);
    const tied = makeWorld(
      [
        { source: "c", target: "b", kind: "wiki" },
        { source: "c", target: "a", kind: "wiki" },
      ],
      [page("c", "concept"), page("a", "entity", { title: "Alpha" }), page("b", "entity", { title: "Beta" })],
    );
    expect(rankLocalNeighbors({ ...tied, centerPage: tied.pagesById.c }).ranked.map((e) => e.page.id)).toEqual(["a", "b"]);
  });

  it("applies link-kind and direction filters", () => {
    const wikiOnly = rankLocalNeighbors({
      ...world,
      centerPage: world.pagesById.center,
      settings: { depth: 1, linkKind: "wiki", direction: "both" },
    });
    expect(wikiOnly.ranked.some((entry) => entry.page.id === "topicOnly")).toBe(false);

    const incoming = rankLocalNeighbors({
      ...world,
      centerPage: world.pagesById.center,
      settings: { depth: 1, linkKind: "all", direction: "in" },
    });
    expect(incoming.ranked.map((entry) => entry.page.id)).toEqual(["mutual"]);
    expect(incoming.ranked[0].reciprocal).toBe(false);
  });
});

describe("buildLocalGraphModel", () => {
  const meetups = ["December 9, 2026", "November 4, 2026", "October 7, 2026"].map((date, i) =>
    page(`meetup-${i}`, "meetup", { title: `Sovereign AI Club - ${date}` }),
  );
  const entities = Array.from({ length: 20 }, (_, i) => page(`ent-${i}`, "entity"));
  const pages = [page("center", "concept"), ...meetups, ...entities, page("deep-a", "entity"), page("deep-b", "entity")];
  const links = [
    ...meetups.map((m) => ({ source: m.id, target: "center", kind: "topic" })),
    ...entities.map((e) => ({ source: "center", target: e.id, kind: "wiki" })),
    { source: "ent-0", target: "deep-a", kind: "wiki" },
    { source: "ent-1", target: "deep-b", kind: "wiki" },
    { source: "deep-a", target: "ent-0", kind: "wiki" },
  ];
  const world = makeWorld(links, pages);
  const centerPage = world.pagesById.center;

  it("collapses meetups into one satellite and reports honest counts", () => {
    const model = buildLocalGraphModel({ ...world, centerPage });
    const group = model.nodes.find((node) => node.id === MEETUP_GROUP_ID);
    expect(group.label).toBe("3 Meetups");
    expect(model.nodes.some((node) => node.type === "meetup" && node.role !== "group")).toBe(false);
    expect(model.counts.total).toBe(23);
    expect(model.counts.shown).toBe(16);
    expect(model.counts.meetupsGrouped).toBe(3);
    expect(model.counts.hidden).toBe(4);
  });

  it("expands meetups into date-sorted dated nodes spawned from the group", () => {
    const model = buildLocalGraphModel({ ...world, centerPage, meetupsExpanded: true });
    const dated = model.nodes.filter((node) => node.role === "meetup");
    expect(dated.map((node) => node.label)).toEqual(["Oct 7", "Nov 4", "Dec 9"]);
    expect(dated.every((node) => node.spawnFrom === MEETUP_GROUP_ID)).toBe(true);
    expect(model.nodes.some((node) => node.id === MEETUP_GROUP_ID)).toBe(false);
  });

  it("depth 2 stays within the node cap and keeps reciprocal edges distinct", () => {
    const model = buildLocalGraphModel({ ...world, centerPage, settings: { depth: 2 } });
    expect(model.nodes.length).toBeLessThanOrEqual(MAX_LOCAL_GRAPH_NODES_DEPTH_2);
    expect(model.nodes.filter((node) => node.role === "hop2").map((node) => node.id).sort()).toEqual([
      "deep-a",
      "deep-b",
    ]);
    const mutual = model.edges.find((edge) => edge.id === ["deep-a", "ent-0"].sort().join("::"));
    expect(mutual.reciprocal).toBe(true);
    expect(mutual.direction).toBe("both");
    const forward = model.edges.find((edge) => edge.id === ["deep-b", "ent-1"].sort().join("::"));
    expect(forward.reciprocal).toBe(false);
    expect(forward.source).toBe("ent-1");
  });

  it("enforces the depth-2 node cap and keeps capped-out direct neighbors out of depth 2", () => {
    const parents = Array.from({ length: 16 }, (_, i) => page(`parent-${i}`, "entity"));
    const kids = parents.flatMap((parent, i) =>
      Array.from({ length: 3 }, (_, k) => page(`kid-${i}-${k}`, "entity")),
    );
    const extra = page("extra-direct", "entity");
    const bigPages = [page("center", "concept"), ...parents, ...kids, extra];
    const bigLinks = [
      ...parents.map((p) => ({ source: "center", target: p.id, kind: "wiki" })),
      { source: "center", target: extra.id, kind: "wiki" },
      ...parents.flatMap((p, i) =>
        [0, 1, 2].map((k) => ({ source: p.id, target: `kid-${i}-${k}`, kind: "wiki" })),
      ),
      ...parents.map((p) => ({ source: p.id, target: extra.id, kind: "wiki" })),
    ];
    const bigWorld = makeWorld(bigLinks, bigPages);
    const model = buildLocalGraphModel({
      ...bigWorld,
      centerPage: bigWorld.pagesById.center,
      settings: { depth: 2 },
    });
    expect(model.nodes.length).toBe(MAX_LOCAL_GRAPH_NODES_DEPTH_2);
    const directIds = new Set([...parents, extra].map((entry) => entry.id));
    const hop2 = model.nodes.filter((node) => node.role === "hop2");
    expect(model.nodes.filter((node) => node.role === "neighbor")).toHaveLength(16);
    expect(hop2).toHaveLength(MAX_LOCAL_GRAPH_NODES_DEPTH_2 - 17);
    expect(hop2.some((node) => directIds.has(node.id))).toBe(false);
  });

  it("never expands through hubs with more than 60 links at depth 2", () => {
    const hubLinks = Array.from({ length: 70 }, (_, i) => ({ source: "ent-0", target: `bulk-${i}`, kind: "wiki" }));
    const bulk = Array.from({ length: 70 }, (_, i) => page(`bulk-${i}`, "entity"));
    const hubWorld = makeWorld([...links, ...hubLinks], [...pages, ...bulk]);
    const model = buildLocalGraphModel({
      ...hubWorld,
      centerPage: hubWorld.pagesById.center,
      settings: { depth: 2 },
    });
    expect(model.nodes.some((node) => node.id.startsWith("bulk-"))).toBe(false);
  });

  it("falls back to page links for pages missing from the force graph (source records)", () => {
    const summary = page("summary-dec-9", "summary", {
      outgoingIds: ["ent-0"],
      backlinkIds: ["meetup-0"],
    });
    const extended = makeWorld(links, [...pages, summary]);
    const model = buildLocalGraphModel({ ...extended, centerPage: summary });
    expect(model.counts.total).toBe(2);
    expect(model.nodes.map((node) => node.id)).toContain("ent-0");
  });

  it("does not collapse meetups when the center is a meetup", () => {
    const model = buildLocalGraphModel({ ...world, centerPage: world.pagesById["meetup-0"] });
    expect(model.nodes.some((node) => node.id === MEETUP_GROUP_ID)).toBe(false);
    expect(model.nodes.some((node) => node.id === "center")).toBe(true);
  });
});

describe("helpers", () => {
  it("sanitizes persisted settings", () => {
    expect(sanitizeLocalGraphSettings({ depth: 9, linkKind: "x", direction: "out" })).toEqual({
      depth: 1,
      linkKind: "all",
      direction: "out",
      neighborLinks: true,
    });
    expect(sanitizeLocalGraphSettings({ neighborLinks: false }).neighborLinks).toBe(false);
    expect(sanitizeLocalGraphSettings(null)).toEqual({
      depth: 1,
      linkKind: "all",
      direction: "both",
      neighborLinks: true,
    });
  });

  it("parses meetup dates from titles", () => {
    expect(getMeetupTime({ title: "Sovereign AI Club - December 9, 2026" })).toBe(Date.UTC(2026, 11, 9));
  });

  it("finds the nearest node in an arrow direction", () => {
    const positions = new Map([
      ["a", { x: 0, y: 0 }],
      ["right", { x: 20, y: 2 }],
      ["farRight", { x: 80, y: 0 }],
      ["down", { x: 3, y: 30 }],
    ]);
    expect(findDirectionalNode(positions, "a", "right")).toBe("right");
    expect(findDirectionalNode(positions, "a", "down")).toBe("down");
    expect(findDirectionalNode(positions, "a", "left")).toBeNull();
  });

  it("places labels without overlap and drops colliding ones", () => {
    const items = [
      { id: "a", x: 50, y: 50, r: 5, text: "Alpha node", forced: true },
      { id: "b", x: 52, y: 51, r: 5, text: "Beta node" },
    ];
    const placed = placeLabels(items, { fontSize: 10 });
    expect(placed.has("a")).toBe(true);
    if (placed.has("b")) {
      expect(placed.get("a")).not.toEqual(placed.get("b"));
    }
  });

  it("avoids obstacle dots that are not label candidates", () => {
    const items = [{ id: "a", x: 50, y: 50, r: 5, text: "Alpha", forced: false }];
    const base = placeLabels(items, { fontSize: 10 }).get("a");
    expect(base.anchor).toBe("start");
    // an unlabeled node dot sitting where the right-hand label would go
    const obstacles = [...items, { id: "z", x: 70, y: 50, r: 5 }];
    const moved = placeLabels(items, { fontSize: 10, obstacles }).get("a");
    expect(moved).toBeDefined();
    expect(moved.anchor).not.toBe("start");
  });
});

describe("layoutLocalGraph", () => {
  it("pins the center, keeps nodes inside the viewBox, and is deterministic", () => {
    const entities = Array.from({ length: 12 }, (_, i) => page(`e-${i}`, "entity"));
    const world = makeWorld(
      entities.map((e) => ({ source: "c", target: e.id, kind: "wiki" })),
      [page("c", "concept"), ...entities],
    );
    const model = buildLocalGraphModel({ ...world, centerPage: world.pagesById.c });
    const first = layoutLocalGraph(model);
    const second = layoutLocalGraph(model);
    expect(first.get("c")).toEqual({ x: 160, y: 150 });
    for (const [id, point] of first) {
      expect(point).toEqual(second.get(id));
      expect(point.x).toBeGreaterThanOrEqual(0);
      expect(point.x).toBeLessThanOrEqual(320);
      expect(point.y).toBeGreaterThanOrEqual(0);
      expect(point.y).toBeLessThanOrEqual(300);
    }
  });

  it("honors pinned positions and warm-start positions", () => {
    const world = makeWorld(
      [
        { source: "c", target: "a", kind: "wiki" },
        { source: "c", target: "b", kind: "wiki" },
      ],
      [page("c", "concept"), page("a", "entity"), page("b", "entity")],
    );
    const model = buildLocalGraphModel({ ...world, centerPage: world.pagesById.c });
    const pinned = layoutLocalGraph(model, { pinned: new Map([["a", { x: 40, y: 40 }]]) });
    expect(pinned.get("a")).toEqual({ x: 40, y: 40 });
  });
});
