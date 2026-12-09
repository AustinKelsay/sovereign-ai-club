import { describe, expect, it } from "vitest";
import { buildPreviewData, computePopoverPosition, truncateExcerpt } from "./wikiHoverPreview.js";
import { shortMeetupTitleDate } from "./wikiDates.js";
import { groupWikiSourceItemsByTopic } from "./wikiSourceFilters.js";

describe("truncateExcerpt", () => {
  it("keeps short text and truncates long text at a word boundary", () => {
    expect(truncateExcerpt("Short [[Qwen]] text.")).toBe("Short Qwen text.");
    const long = truncateExcerpt("word ".repeat(80));
    expect(long.length).toBeLessThanOrEqual(201);
    expect(long.endsWith("…")).toBe(true);
  });
});

describe("buildPreviewData", () => {
  const manifest = {
    pagesById: {
      qwen: {
        id: "qwen",
        title: "Qwen",
        type: "entity",
        excerpt: "Alibaba's open models.",
        outgoingIds: ["a", "b"],
        backlinkIds: ["m1", "x"],
      },
      m1: { id: "m1", title: "Meetup", type: "meetup" },
      x: { id: "x", title: "X", type: "entity" },
    },
    topics: [
      { meetupId: "m1", wikiIds: ["qwen"] },
      { meetupId: "m1", wikiIds: ["qwen"] },
      { meetupId: "m2", wikiIds: ["qwen"] },
    ],
  };

  it("summarizes a page with link and distinct Meetup counts", () => {
    expect(buildPreviewData(manifest, "qwen")).toEqual({
      id: "qwen",
      title: "Qwen",
      type: "entity",
      excerpt: "Alibaba's open models.",
      linksOut: 2,
      linksIn: 2,
      meetups: 2,
    });
  });

  it("returns null for unknown pages", () => {
    expect(buildPreviewData(manifest, "nope")).toBeNull();
  });
});

describe("computePopoverPosition", () => {
  const size = { width: 300, height: 120 };
  const viewport = { width: 1000, height: 700 };

  it("opens below the anchor when there is room", () => {
    const result = computePopoverPosition({ left: 100, right: 160, top: 100, bottom: 120 }, size, viewport);
    expect(result).toEqual({ left: 100, top: 128, placement: "below" });
  });

  it("flips above near the bottom and clamps to the right edge", () => {
    const result = computePopoverPosition({ left: 900, right: 960, top: 660, bottom: 680 }, size, viewport);
    expect(result.placement).toBe("above");
    expect(result.top).toBe(660 - 8 - 120);
    expect(result.left).toBe(1000 - 300 - 8);
  });
});

describe("meetup date and source grouping helpers", () => {
  it("shortens Meetup titles to a date", () => {
    expect(shortMeetupTitleDate("Sovereign AI Club - December 9, 2026")).toBe("Dec 9, 2026");
    expect(shortMeetupTitleDate("Sovereign AI Club - December 9, 2026", { year: false })).toBe("Dec 9");
    expect(shortMeetupTitleDate("No date here")).toBe("No date here");
  });

  it("groups source rows by Topic title and drops duplicate hrefs", () => {
    const groups = groupWikiSourceItemsByTopic([
      { href: "https://a.dev/1", title: "Topic A", section: "Security", topicTitle: "Topic A", meetup: "M1" },
      { href: "https://a.dev/1", title: "Topic A", section: "Security", topicTitle: "Topic A", meetup: "M1" },
      { href: "https://a.dev/2", title: "Topic A", section: "Security", topicTitle: "Topic A", meetup: "M1" },
      { href: "https://b.dev/", title: "b.dev", section: "", topicTitle: "b.dev", meetup: "M1" },
    ]);
    expect(groups).toHaveLength(2);
    expect(groups[0].title).toBe("Topic A");
    expect(groups[0].items.map((item) => item.href)).toEqual(["https://a.dev/1", "https://a.dev/2"]);
    expect(groups[1].title).toBeNull();
  });
});
