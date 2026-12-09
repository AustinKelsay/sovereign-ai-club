import { describe, expect, it } from "vitest";
import { buildLocalEgoGraph, formatLocalGraphLabel } from "./wikiLocalGraph.js";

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

describe("buildLocalEgoGraph", () => {
  const pagesById = {
    "confidential-inference": {
      id: "confidential-inference",
      title: "Confidential Inference",
      type: "concept",
      outgoingIds: ["venice", "maple-ai"],
      backlinkIds: ["sovereign-ai-club-december-9-2026"],
    },
    venice: {
      id: "venice",
      title: "Venice",
      type: "entity",
      outgoingIds: ["maple-ai"],
      backlinkIds: [],
    },
    "maple-ai": {
      id: "maple-ai",
      title: "Maple AI",
      type: "entity",
      outgoingIds: [],
      backlinkIds: [],
    },
    "sovereign-ai-club-december-9-2026": {
      id: "sovereign-ai-club-december-9-2026",
      title: "Sovereign AI Club - December 9, 2026",
      type: "meetup",
      outgoingIds: [],
      backlinkIds: [],
    },
  };

  const graph = {
    nodes: Object.values(pagesById),
    links: [
      { source: "confidential-inference", target: "venice" },
      { source: "confidential-inference", target: "maple-ai" },
      { source: "sovereign-ai-club-december-9-2026", target: "confidential-inference" },
      { source: "venice", target: "maple-ai" },
    ],
  };

  it("returns center node, radial neighbors, and inter-neighbor secondary edges", () => {
    const ego = buildLocalEgoGraph({
      graph,
      pagesById,
      centerPage: pagesById["confidential-inference"],
    });

    expect(ego.center?.id).toBe("confidential-inference");
    expect(ego.totalNeighborCount).toBe(3);
    expect(ego.neighbors.map((n) => n.id)).toEqual(
      expect.arrayContaining(["venice", "maple-ai", "sovereign-ai-club-december-9-2026"]),
    );

    const primaryEdges = ego.edges.filter((edge) => edge.primary);
    const secondaryEdges = ego.edges.filter((edge) => !edge.primary);
    expect(primaryEdges).toHaveLength(3);
    expect(secondaryEdges).toHaveLength(1);
    expect([secondaryEdges[0].sourceId, secondaryEdges[0].targetId].sort()).toEqual([
      "maple-ai",
      "venice",
    ]);
  });

  it("caps displayed neighbors while preserving totalNeighborCount", () => {
    const manyPages = { ...pagesById };
    const manyLinks = [...graph.links];
    for (let i = 1; i <= 14; i += 1) {
      const id = `entity-${i}`;
      manyPages[id] = { id, title: `Entity ${i}`, type: "entity", outgoingIds: [], backlinkIds: [] };
      manyLinks.push({ source: "confidential-inference", target: id });
    }

    const ego = buildLocalEgoGraph({
      graph: { nodes: Object.values(manyPages), links: manyLinks },
      pagesById: manyPages,
      centerPage: manyPages["confidential-inference"],
      maxNeighbors: 10,
    });

    expect(ego.neighbors).toHaveLength(10);
    expect(ego.totalNeighborCount).toBe(17);
    expect(ego.neighbors.some((node) => node.type === "meetup")).toBe(true);
  });

  it("falls back to page outgoingIds and backlinkIds for non-graph pages", () => {
    const summaryPage = {
      id: "summary-dec-9",
      title: "Dec 9 Sources",
      type: "summary",
      outgoingIds: ["venice"],
      backlinkIds: ["sovereign-ai-club-december-9-2026"],
    };

    const ego = buildLocalEgoGraph({
      graph,
      pagesById: { ...pagesById, "summary-dec-9": summaryPage },
      centerPage: summaryPage,
    });

    expect(ego.totalNeighborCount).toBe(2);
    expect(ego.neighbors.map((n) => n.id)).toEqual(["venice", "sovereign-ai-club-december-9-2026"]);
  });
});
