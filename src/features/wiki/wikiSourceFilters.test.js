import { describe, expect, it } from "vitest";
import {
  buildWikiSourceFilterOptions,
  buildWikiSourceItems,
  filterWikiSourceItems,
  getWikiSourceShortLabel,
  groupWikiSourceItemsByTopic,
  orderSourcesByDistinctLabel,
} from "./wikiSourceFilters.js";

const selectedPage = {
  title: "OpenClaw",
  type: "entity",
  sourceLinks: ["https://openclaw.ai/docs"],
  sourceReferences: [],
  referencedTopicSources: [
    {
      href: "https://example.com/agent-runtime",
      title: "OpenClaw becomes an agent runtime",
      section: "Agent Infrastructure",
      sourcePageTitle: "Sovereign AI Club - May 13, 2026",
    },
    {
      href: "https://example.com/security",
      title: "OpenClaw hardens tool permissions",
      section: "Security",
      sourcePageTitle: "Sovereign AI Club - May 27, 2026",
    },
  ],
};

describe("Wiki source filters", () => {
  it("filters the unified Sources list by provenance, Meetup, Track, and Topic Title", () => {
    const items = buildWikiSourceItems(selectedPage);

    expect(buildWikiSourceFilterOptions(items)).toEqual({
      meetups: ["Sovereign AI Club - May 13, 2026", "Sovereign AI Club - May 27, 2026"],
      tracks: ["Agent Infrastructure", "Security"],
      topicTitles: ["OpenClaw becomes an agent runtime", "OpenClaw hardens tool permissions"],
    });

    expect(filterWikiSourceItems(items, { provenance: "direct" }).map((item) => item.href)).toEqual([
      "https://openclaw.ai/docs",
    ]);
    expect(
      filterWikiSourceItems(items, {
        provenance: "referenced",
        meetup: "Sovereign AI Club - May 27, 2026",
        track: "Security",
        topicTitle: "OpenClaw hardens tool permissions",
      }).map((item) => item.href),
    ).toEqual(["https://example.com/security"]);
  });
});

describe("getWikiSourceShortLabel", () => {
  it("shortens links to a domain, X handle, or GitHub repo", () => {
    expect(getWikiSourceShortLabel("https://www.openai.com/index/x")).toBe("openai.com");
    expect(getWikiSourceShortLabel("https://x.com/DarioAmodei/status/1")).toBe("x.com/@DarioAmodei");
    expect(getWikiSourceShortLabel("https://github.com/a/b/issues/2")).toBe("github.com/a/b");
    expect(getWikiSourceShortLabel("not a url")).toBe("not a url");
  });

  it("lists distinct labels before repeats", () => {
    const items = ["a.com/1", "a.com/2", "b.com/1"].map((href) => ({ href: `https://${href}` }));
    const ordered = orderSourcesByDistinctLabel(items, (item) => getWikiSourceShortLabel(item.href));
    expect(ordered.map((item) => item.href)).toEqual(["https://a.com/1", "https://b.com/1", "https://a.com/2"]);
  });
});

describe("groupWikiSourceItemsByTopic", () => {
  it("keeps distinct titles that share a URL and drops exact repeats", () => {
    const groups = groupWikiSourceItemsByTopic([
      { href: "https://a.com/x", title: "First title" },
      { href: "https://a.com/x", title: "Second title" },
      { href: "https://a.com/x", title: "Second title" },
    ]);
    expect(groups).toHaveLength(1);
    expect(groups[0].items.map((item) => item.title)).toEqual(["First title", "Second title"]);
  });
});
