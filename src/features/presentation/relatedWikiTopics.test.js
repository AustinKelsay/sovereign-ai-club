import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  findRelatedPastTopics,
  formatShortMeetupDate,
} from "./relatedWikiTopics.js";

const realManifestPath = path.resolve(
  process.cwd(),
  "public",
  "wiki-manifest.json",
);
const realManifest = JSON.parse(fs.readFileSync(realManifestPath, "utf8"));

describe("formatShortMeetupDate", () => {
  it("omits the year when it matches the reference meetup", () => {
    expect(formatShortMeetupDate("2026-11-25", "2026-12-09")).toBe("Nov 25");
    expect(formatShortMeetupDate("2026-07-08", "2026-12-09")).toBe("Jul 8");
  });

  it("keeps the year when referencing an earlier year", () => {
    expect(formatShortMeetupDate("2025-12-10", "2026-12-09")).toBe("Dec 10, 2025");
  });
});

describe("findRelatedPastTopics", () => {
  it("returns empty results for non-topic slides or missing manifest", () => {
    const meetup = { slug: "2026-12-09" };

    expect(
      findRelatedPastTopics(realManifest, meetup, { type: "track-title" }).items,
    ).toEqual([]);
    expect(
      findRelatedPastTopics(null, meetup, {
        type: "topic",
        item: { title: "Anything" },
      }).items,
    ).toEqual([]);
  });

  it("surfaces real prior Venice and OpenRouter ZDR threads in chronological order", () => {
    const result = findRelatedPastTopics(
      realManifest,
      { slug: "2026-12-09" },
      {
        type: "topic",
        track: { title: "Security" },
        item: {
          title:
            'Venice AI caught routing "self-hosted" private traffic through third parties',
        },
      },
      { limit: 4 },
    );

    expect(result.items.length).toBe(4);
    expect(result.meetupCount).toBeGreaterThanOrEqual(2);

    const titles = result.items.map((item) => item.title);
    expect(titles).toContain(
      "Canary prompts expose broken Zero Data Retention across AI routers",
    );
    expect(titles).toContain("Venice raises VC on the privacy pitch");

    // Verify chronological newest -> oldest ordering
    const slugs = result.items.map((item) => item.meetupSlug);
    expect(slugs).toEqual([...slugs].sort().reverse());

    // Verify every item links directly to its past slide and wiki page
    for (const item of result.items) {
      expect(item.slideHref).toMatch(
        /^\/meetups\/\d{4}-\d{2}-\d{2}#\/slides\/\d{4}-\d{2}-\d{2}\//,
      );
      expect(item.primaryLink.wikiHref).toMatch(/^\/wiki\//);
    }
  });

  it("downweights generic release roundups so Ben Carman's Spellbreaker pulls his prior uncensoring work", () => {
    const result = findRelatedPastTopics(
      realManifest,
      { slug: "2026-12-09" },
      {
        type: "topic",
        track: { title: "Local Builds & Projects" },
        item: {
          title:
            "Ben Carman releases Spellbreaker and uncensors Qwen4-35B-A3B down to 0.6% refusals",
        },
      },
      { limit: 4 },
    );

    const titles = result.items.map((item) => item.title);
    expect(titles).toContain(
      "Ben Carman uncensors Inkling 2 Mini without breaking tool calling",
    );
    expect(titles).not.toContain("Open model releases");
  });

  it("falls back to 1-hop related wiki pages when direct overlap is sparse", () => {
    const syntheticManifest = {
      pagesById: {
        spellbreaker: {
          id: "spellbreaker",
          title: "Spellbreaker",
          type: "entity",
          outgoingIds: ["heretic"],
        },
        heretic: {
          id: "heretic",
          title: "Heretic",
          type: "entity",
          outgoingIds: [],
        },
      },
      topics: [
        {
          id: "t-new",
          title: "Spellbreaker launches",
          normalizedTitle: "spellbreaker launches",
          meetupSlug: "2026-12-09",
          section: "Local Builds & Projects",
          wikiIds: ["local-builds-projects", "spellbreaker"],
        },
        {
          id: "t-old",
          title: "Abliterlitics audits Heretic",
          normalizedTitle: "abliterlitics audits heretic",
          meetupSlug: "2026-08-26",
          section: "Security",
          wikiIds: ["security", "heretic"],
        },
      ],
    };

    const result = findRelatedPastTopics(
      syntheticManifest,
      { slug: "2026-12-09" },
      {
        type: "topic",
        track: { title: "Local Builds & Projects" },
        item: { title: "Spellbreaker launches" },
      },
    );

    expect(result.items).toHaveLength(1);
    expect(result.items[0].title).toBe("Abliterlitics audits Heretic");
    expect(result.items[0].primaryLink.title).toBe("Heretic");
    expect(result.items[0].primaryLink.indirectViaTitle).toBe("Spellbreaker");
  });
});
