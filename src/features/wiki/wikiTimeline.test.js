import { describe, expect, it } from "vitest";
import { buildRelatedPages } from "./wikiRelated.js";
import {
  buildMeetupTimeline,
  formatMeetupDate,
  getMeetupSlug,
  getMeetupSlugFromTitle,
} from "./wikiTimeline.js";

const manifest = {
  pagesById: {
    a: { id: "a", title: "A", type: "entity" },
    b: { id: "b", title: "B", type: "entity" },
    c: { id: "c", title: "C", type: "concept" },
    d: { id: "d", title: "D", type: "concept" },
    m1: { id: "m1", title: "Sovereign AI Club - May 13, 2026", type: "meetup" },
  },
  topics: [
    {
      id: "t1",
      title: "Early",
      section: "Security",
      meetupId: "m1",
      meetupTitle: "Sovereign AI Club - May 13, 2026",
      meetupSlug: "2026-05-13",
      sourceLinks: ["https://www.example.com/a", "https://www.example.com/a", "https://x.com/y/status/1"],
      wikiIds: ["a", "b"],
    },
    {
      id: "t2",
      title: "Late",
      section: "Showcase",
      meetupId: "m2",
      meetupTitle: "Sovereign AI Club - December 9, 2026",
      meetupSlug: "2026-12-09",
      sourceLinks: [],
      wikiIds: ["a", "c", "d", "m1"],
    },
    {
      id: "t3",
      title: "Late 2",
      section: "Security",
      meetupId: "m2",
      meetupTitle: "Sovereign AI Club - December 9, 2026",
      meetupSlug: "2026-12-09",
      sourceLinks: [],
      wikiIds: ["a", "c"],
    },
  ],
};

describe("meetup dates", () => {
  it("formats slugs without time zone drift", () => {
    expect(formatMeetupDate("2026-12-09")).toBe("Dec 9, 2026");
    expect(formatMeetupDate("2026-12-09", { year: false })).toBe("Dec 9");
  });

  it("derives a slug from a Meetup title", () => {
    expect(getMeetupSlugFromTitle("Sovereign AI Club - April 1, 2026")).toBe("2026-04-01");
    expect(getMeetupSlug(manifest, { id: "m2", title: "x" })).toBe("2026-12-09");
  });
});

describe("buildMeetupTimeline", () => {
  it("groups Topics by Meetup, newest first, with de-duplicated compact sources", () => {
    const timeline = buildMeetupTimeline(manifest, "a");
    expect(timeline.map((group) => group.slug)).toEqual(["2026-12-09", "2026-05-13"]);
    expect(timeline[0].topics.map((topic) => topic.title)).toEqual(["Late", "Late 2"]);
    expect(timeline[0].boardPath).toBe("/meetups/2026-12-09");
    expect(timeline[1].topics[0].sources).toEqual([
      { href: "https://www.example.com/a", label: "example.com" },
      { href: "https://x.com/y/status/1", label: "x.com/@y" },
    ]);
  });

  it("returns an empty timeline without manifest topics", () => {
    expect(buildMeetupTimeline({ pagesById: {} }, "a")).toEqual([]);
  });

  it("adds link-only entries for linked Meetups without a Topic", () => {
    const withExtra = {
      ...manifest,
      pagesById: {
        ...manifest.pagesById,
        m9: { id: "m9", title: "Sovereign AI Club - June 3, 2026", type: "meetup" },
      },
    };
    const base = buildMeetupTimeline(withExtra, "a");
    const timeline = buildMeetupTimeline(withExtra, "a", ["m9", base[0].meetupId]);
    expect(timeline).toHaveLength(base.length + 1);
    const entry = timeline.find((group) => group.meetupId === "m9");
    expect(entry.topics).toEqual([]);
    expect(entry.slug).toBe("2026-06-03");
    expect(timeline.map((group) => group.slug)).toEqual(
      [...timeline.map((group) => group.slug)].sort().reverse(),
    );
  });
});

describe("buildRelatedPages", () => {
  it("ranks by IDF-weighted shared Topics and excludes Meetups", () => {
    const related = buildRelatedPages(manifest, "a");
    expect(related.map((entry) => entry.page.id)).toEqual(["c", "b", "d"]);
    const weightSmall = 1 / Math.log(1 + 2);
    const weightBig = 1 / Math.log(1 + 4);
    expect(related[0].score).toBeCloseTo(weightBig + weightSmall);
    expect(related[0].sharedTopics).toBe(2);
    expect(related[1].score).toBeCloseTo(weightSmall);
  });

  it("honors the limit and handles pages with no Topics", () => {
    expect(buildRelatedPages(manifest, "a", 1)).toHaveLength(1);
    expect(buildRelatedPages(manifest, "zzz")).toEqual([]);
  });
});
