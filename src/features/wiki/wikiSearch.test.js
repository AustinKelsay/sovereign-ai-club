import { describe, expect, it } from "vitest";
import {
  buildPageSearchHaystack,
  filterPagesByQuery,
  fuzzyWordMatches,
  getBodySnippet,
  getHighlightSegments,
  getPageBodyText,
  isWithinOneEdit,
  matchesPageSearch,
  searchPages,
} from "./wikiSearch.js";

function page(overrides) {
  return {
    id: "p",
    title: "P",
    type: "entity",
    tags: [],
    excerpt: "",
    outgoingIds: [],
    backlinkIds: [],
    referencedTopicSources: [],
    ...overrides,
  };
}

describe("wikiSearch", () => {
  it("returns true for empty query", () => {
    expect(matchesPageSearch(page({ title: "OpenAI" }), "", {})).toBe(true);
  });

  it("matches against title", () => {
    const haystack = buildPageSearchHaystack(page({ title: "Anthropic" }), {});
    expect(haystack).toContain("anthropic");
  });

  it("matches against excerpt", () => {
    expect(
      matchesPageSearch(page({ excerpt: "Claude Mythos and Opus" }), "mythos", {}),
    ).toBe(true);
  });

  it("matches against tags", () => {
    expect(
      matchesPageSearch(page({ tags: ["agent-infrastructure", "track"] }), "agent-infra", {}),
    ).toBe(true);
    expect(
      matchesPageSearch(page({ tags: ["entity"] }), "track", {}),
    ).toBe(false);
  });

  it("matches against outgoing page titles", () => {
    const pagesById = {
      target: page({ id: "target", title: "Compute Strategy" }),
    };
    expect(
      matchesPageSearch(
        page({ id: "src", outgoingIds: ["target"] }),
        "compute",
        pagesById,
      ),
    ).toBe(true);
  });

  it("matches against backlink page titles", () => {
    const pagesById = {
      mentioner: page({ id: "mentioner", title: "World Models" }),
    };
    expect(
      matchesPageSearch(
        page({ id: "subject", backlinkIds: ["mentioner"] }),
        "world",
        pagesById,
      ),
    ).toBe(true);
  });

  it("matches multi-term queries across different haystack fields", () => {
    const pagesById = {
      spacex: page({ id: "spacex", title: "SpaceX" }),
    };

    expect(
      matchesPageSearch(
        page({ id: "cursor", title: "Cursor", backlinkIds: ["spacex"] }),
        "cursor spacex",
        pagesById,
      ),
    ).toBe(true);
    expect(
      matchesPageSearch(
        page({ id: "cursor", title: "Cursor", backlinkIds: ["spacex"] }),
        "cursor anthropic",
        pagesById,
      ),
    ).toBe(false);
  });

  it("matches against referenced topic source titles", () => {
    expect(
      matchesPageSearch(
        page({
          referencedTopicSources: [
            { href: "https://x", title: "Vector compression hits 10x", section: "Agent Infrastructure" },
          ],
        }),
        "compression",
        {},
      ),
    ).toBe(true);
  });

  it("matches against source link urls", () => {
    expect(
      matchesPageSearch(
        page({ sourceLinks: ["https://openai.com/research/gpt-5"] }),
        "openai.com/research",
        {},
      ),
    ).toBe(true);
  });

  it("matches against source reference titles and sections", () => {
    expect(
      matchesPageSearch(
        page({
          sourceReferences: [
            { href: "https://x", title: "Claude Code launch", section: "Agent Infrastructure" },
          ],
        }),
        "claude code",
        {},
      ),
    ).toBe(true);
    expect(
      matchesPageSearch(
        page({
          sourceReferences: [
            { href: "https://x", title: "Claude Code launch", section: "Agent Infrastructure" },
          ],
        }),
        "agent infrastructure",
        {},
      ),
    ).toBe(true);
  });

  it("returns false when no haystack token matches", () => {
    expect(matchesPageSearch(page({ title: "OpenAI" }), "anthropic", {})).toBe(false);
  });

  it("filterPagesByQuery keeps order and filters empty", () => {
    const pages = [
      page({ id: "a", title: "Anthropic" }),
      page({ id: "b", title: "OpenAI" }),
      page({ id: "c", title: "Cohere" }),
    ];

    expect(filterPagesByQuery(pages, "", {}).map((p) => p.id)).toEqual(["a", "b", "c"]);
    expect(filterPagesByQuery(pages, "open", {}).map((p) => p.id)).toEqual(["b"]);
  });

  it("ranks exact title matches above broad contextual matches", () => {
    const pages = [
      page({
        id: "agent-cost-controls",
        title: "Agent Cost Controls",
        referencedTopicSources: [{ title: "SpaceX options Cursor for $60B" }],
      }),
      page({ id: "june-24", title: "Sovereign AI Club - June 24, 2026", excerpt: "Cursor previews Origin" }),
      page({ id: "cursor", title: "Cursor", excerpt: "Cursor is a recurring entity." }),
      page({ id: "cursor-spacex", title: "Cursor and SpaceX", type: "query" }),
    ];

    expect(filterPagesByQuery(pages, "cursor", {}).map((p) => p.id)).toEqual([
      "cursor",
      "cursor-spacex",
      "agent-cost-controls",
      "june-24",
    ]);
  });

  it("ranks multi-token title matches before pages that only match through references", () => {
    const pages = [
      page({
        id: "cursor",
        title: "Cursor",
        referencedTopicSources: [{ title: "SpaceX options Cursor for $60B" }],
      }),
      page({ id: "cursor-spacex", title: "Cursor and SpaceX", type: "query" }),
      page({
        id: "compute-strategy",
        title: "Compute Strategy",
        referencedTopicSources: [{ title: "SpaceX options Cursor for $60B" }],
      }),
    ];

    expect(filterPagesByQuery(pages, "cursor spacex", {}).map((p) => p.id)).toEqual([
      "cursor-spacex",
      "cursor",
      "compute-strategy",
    ]);
  });

  it("matches terms that only appear in the article body", () => {
    const page = {
      id: "entities/venice",
      title: "Venice",
      excerpt: "Private inference provider.",
      bodyMarkdown: "# Venice\n\nVenice moved its private tier to **partner infrastructure** in late 2026.",
    };

    expect(matchesPageSearch(page, "partner infrastructure", {})).toBe(true);
    expect(filterPagesByQuery([page], "partner infrastructure", {})).toEqual([page]);
  });

  it("ranks title and excerpt hits above body-only hits", () => {
    const bodyOnly = {
      id: "a",
      title: "Alpha",
      excerpt: "Unrelated.",
      bodyMarkdown: "Mentions sandboxing in passing.",
    };
    const titled = { id: "b", title: "Agent Sandboxing", excerpt: "Isolation for agents." };

    expect(filterPagesByQuery([bodyOnly, titled], "sandboxing", {})).toEqual([titled, bodyOnly]);
  });

  it("strips markdown syntax and urls but keeps wikilink aliases and link text", () => {
    const text = getPageBodyText({
      bodyMarkdown: "See [[entities/openai|OpenAI]] and [the post](https://example.com/x) via https://raw.example.com/y | `code`",
    });

    expect(text).toContain("openai");
    expect(text).toContain("the post");
    expect(text).not.toContain("example.com");
    expect(text).not.toContain("[[");
    expect(getPageBodyText({})).toBe("");
  });
});

describe("typo tolerance", () => {
  it("detects single edits", () => {
    expect(isWithinOneEdit("anthropic", "anthropc")).toBe(true);
    expect(isWithinOneEdit("anthropic", "anthropik")).toBe(true);
    expect(isWithinOneEdit("anthropic", "anthropicc")).toBe(true);
    expect(isWithinOneEdit("anthropic", "anthrapok")).toBe(false);
  });

  it("only applies to tokens of five or more characters", () => {
    expect(fuzzyWordMatches("qwem", "qwen")).toBe(false);
    expect(fuzzyWordMatches("claud", "claude")).toBe(true);
    expect(fuzzyWordMatches("anthropc", "anthropic")).toBe(true);
  });

  it("falls back to close matches only when nothing matches exactly", () => {
    const pages = [page({ id: "a", title: "Anthropic" }), page({ id: "b", title: "OpenAI" })];

    const exact = searchPages(pages, "anthropic", {});
    expect(exact.fuzzy).toBe(false);
    expect(exact.pages.map((p) => p.id)).toEqual(["a"]);

    const typo = searchPages(pages, "anthropc", {});
    expect(typo.fuzzy).toBe(true);
    expect(typo.pages.map((p) => p.id)).toEqual(["a"]);

    expect(searchPages(pages, "zzzzzzz", {}).pages).toEqual([]);
  });

  it("does not loosen a query that already has exact hits", () => {
    const pages = [page({ id: "a", title: "Claude" }), page({ id: "b", title: "Claudia Notes" })];
    expect(filterPagesByQuery(pages, "claude", {}).map((p) => p.id)).toEqual(["a"]);
  });
});

describe("highlighting and snippets", () => {
  it("marks every matched term, case-insensitively", () => {
    expect(getHighlightSegments("Open Models and OPEN weights", "open")).toEqual([
      { text: "Open", match: true },
      { text: " Models and ", match: false },
      { text: "OPEN", match: true },
      { text: " weights", match: false },
    ]);
  });

  it("returns one plain segment without a match", () => {
    expect(getHighlightSegments("Cursor", "zzz")).toEqual([{ text: "Cursor", match: false }]);
  });

  it("highlights close word matches when no literal match exists", () => {
    const segments = getHighlightSegments("Anthropic ships Claude", "anthropc");
    expect(segments[0]).toEqual({ text: "Anthropic", match: true });
  });

  it("builds a body snippet around the first match", () => {
    const body = `${"intro words ".repeat(20)}The sandbox isolates untrusted agents ${"tail words ".repeat(20)}`;
    const snippet = getBodySnippet(page({ title: "Other", bodyMarkdown: body }), "sandbox");
    const text = snippet.map((s) => s.text).join("");
    expect(text.startsWith("…")).toBe(true);
    expect(text).toContain("sandbox isolates");
    expect(snippet.some((s) => s.match && s.text === "sandbox")).toBe(true);
  });

  it("skips the snippet when the title already shows the match", () => {
    expect(getBodySnippet(page({ title: "Sandbox", bodyMarkdown: "A sandbox." }), "sandbox")).toBeNull();
    expect(getBodySnippet(page({ title: "Other", bodyMarkdown: "Nothing here." }), "sandbox")).toBeNull();
  });
});
