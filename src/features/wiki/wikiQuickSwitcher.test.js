import { describe, expect, it } from "vitest";
import { rankQuickSwitcherPages, scoreQuickSwitchPage } from "./wikiQuickSwitcher.js";

const page = (id, title, type = "entity", tags = []) => ({ id, title, type, tags, outgoingIds: [], backlinkIds: [] });
const pages = [
  page("openai", "OpenAI", "entity", ["company"]),
  page("open-models", "Open Models", "concept", ["open-source"]),
  page("anthropic", "Anthropic", "entity", ["company"]),
  page("dec9", "Sovereign AI Club - December 9, 2026", "meetup", ["meetup"]),
  page("rec", "December 9, 2026 Source Link Records", "summary", ["source-record"]),
];

const ids = (results) => results.map(({ page: p }) => p.id);

describe("rankQuickSwitcherPages", () => {
  it("ranks exact and prefix title matches first", () => {
    expect(ids(rankQuickSwitcherPages(pages, "openai"))[0]).toBe("openai");
    expect(ids(rankQuickSwitcherPages(pages, "open")).slice(0, 2).sort()).toEqual(["open-models", "openai"]);
  });

  it("finds pages by short meetup title and demotes source records", () => {
    const result = ids(rankQuickSwitcherPages(pages, "dec 9"));
    expect(result[0]).toBe("dec9");
    expect(result.indexOf("rec")).toBeGreaterThan(result.indexOf("dec9"));
  });

  it("tolerates a typo and a subsequence", () => {
    expect(ids(rankQuickSwitcherPages(pages, "anthropc"))).toContain("anthropic");
    expect(ids(rankQuickSwitcherPages(pages, "oai"))).toContain("openai");
  });

  it("matches tags weakly and rejects nonsense", () => {
    expect(ids(rankQuickSwitcherPages(pages, "company"))).toEqual(["openai", "anthropic"]);
    expect(rankQuickSwitcherPages(pages, "zzqx")).toEqual([]);
  });

  it("leads with recent pages when the query is empty", () => {
    const pagesById = Object.fromEntries(pages.map((p) => [p.id, p]));
    const result = rankQuickSwitcherPages(pages, "", { recentIds: ["anthropic", "ghost"], pagesById });
    expect(result[0]).toEqual({ page: pagesById.anthropic, recent: true });
    expect(result.some((r) => r.page.id === "ghost")).toBe(false);
    expect(result.filter((r) => r.page.id === "anthropic")).toHaveLength(1);
  });
});

describe("scoreQuickSwitchPage", () => {
  it("returns 0 for an empty query and -1 for no match", () => {
    expect(scoreQuickSwitchPage(pages[0], "")).toBe(0);
    expect(scoreQuickSwitchPage(pages[0], "zzqx")).toBe(-1);
  });
});
