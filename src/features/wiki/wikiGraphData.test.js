import { describe, expect, it } from "vitest";
import { buildGraphModel, buildTagGroups, getNeighborhoodIds, isLinkKindVisible, matchNodes } from "./wikiGraphData.js";

const graph = {
  nodes: [
    { id: "m1", label: "Sovereign AI Club - December 9, 2026", type: "meetup", tags: ["meetup"] },
    { id: "e1", label: "Entity One", type: "entity", tags: ["gpu", "hardware"] },
    { id: "c1", label: "Concept One", type: "concept", tags: ["gpu"] },
    { id: "o1", label: "Orphan", type: "entity", tags: [] },
  ],
  links: [
    { source: "m1", target: "e1", kind: "topic" },
    { source: "m1", target: "c1", kind: "topic" },
    { source: "e1", target: "c1", kind: "wiki" },
  ],
};
const baseSettings = { showOrphans: true, showWikiLinks: true, showTopicLinks: true, meetups: "links" };
const allTypes = new Set(["meetup", "entity", "concept"]);

function build(settings = {}, visibleTypes = allTypes, store = new Map()) {
  return buildGraphModel({ graph, visibleTypes, settings: { ...baseSettings, ...settings }, nodeStore: store });
}

describe("buildGraphModel", () => {
  it("keeps meetups visible by default", () => {
    const model = build();
    expect(model.nodes.map((node) => node.id)).toContain("m1");
    expect(model.links).toHaveLength(3);
  });

  it("meetups=off removes meetup nodes and their links", () => {
    const model = build({ meetups: "off" });
    expect(model.nodes.map((node) => node.id)).not.toContain("m1");
    expect(model.links).toEqual([{ source: "e1", target: "c1", kind: "wiki" }]);
  });

  it("meetups=nodes keeps the nodes but drops topic links", () => {
    const model = build({ meetups: "nodes" });
    expect(model.nodes.map((node) => node.id)).toContain("m1");
    expect(model.links.every((link) => link.kind === "wiki")).toBe(true);
  });

  it("filters by link kind and hides orphans computed after link filtering", () => {
    const noTopic = build({ showTopicLinks: false, showOrphans: false });
    expect(noTopic.nodes.map((node) => node.id).sort()).toEqual(["c1", "e1"]);
    expect(isLinkKindVisible({ kind: "topic" }, { ...baseSettings, meetups: "nodes" })).toBe(false);
  });

  it("respects the type legend", () => {
    const model = build({}, new Set(["entity"]));
    expect(model.nodes.map((node) => node.id).sort()).toEqual(["e1", "o1"]);
  });

  it("reuses node objects so positions survive refiltering, and shortens meetup labels", () => {
    const store = new Map();
    const first = build({}, allTypes, store);
    const e1 = first.nodes.find((node) => node.id === "e1");
    e1.x = 42;
    const second = build({ meetups: "off" }, allTypes, store);
    expect(second.nodes.find((node) => node.id === "e1")).toBe(e1);
    expect(e1.x).toBe(42);
    expect(first.nodes.find((node) => node.id === "m1").shortLabel).toBe("Dec 9");
  });

  it("builds undirected adjacency", () => {
    const { adjacency } = build();
    expect([...adjacency.get("e1")].sort()).toEqual(["c1", "m1"]);
    expect([...getNeighborhoodIds(adjacency, "e1")].sort()).toEqual(["c1", "e1", "m1"]);
    expect(getNeighborhoodIds(adjacency, "nope").size).toBe(0);
  });
});

describe("matchNodes", () => {
  it("matches label, id and tags with AND semantics", () => {
    expect(matchNodes(graph.nodes, "gpu").size).toBe(2);
    expect(matchNodes(graph.nodes, "gpu hardware")).toEqual(new Set(["e1"]));
    expect(matchNodes(graph.nodes, "ORPHAN")).toEqual(new Set(["o1"]));
    expect(matchNodes(graph.nodes, "  ").size).toBe(0);
  });
});

describe("buildTagGroups", () => {
  it("ranks non-generic tags by count and assigns the top tag to each node", () => {
    const { groups, tagByNode } = buildTagGroups(graph.nodes);
    expect(groups[0]).toMatchObject({ tag: "gpu", count: 2 });
    expect(groups.some((group) => group.tag === "meetup")).toBe(false);
    expect(tagByNode.get("e1")).toBe("gpu");
    expect(tagByNode.has("o1")).toBe(false);
  });
});
