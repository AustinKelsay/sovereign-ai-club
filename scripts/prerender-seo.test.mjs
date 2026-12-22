import { describe, expect, it } from "vitest";
import {
  buildDefaultOgSvg,
  buildMeetupOgSvg,
  OG_HEIGHT,
  OG_WIDTH,
  selectMeetupHighlights,
} from "./generate-og-images.mjs";
import {
  applySeoToHtml,
  buildMeetupEventJsonLd,
  buildMeetupSeoMeta,
  buildSitemapXml,
  truncateDescription,
} from "./prerender-seo.mjs";

const sampleTemplate = `<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Sovereign AI Club</title>
    <link rel="canonical" href="https://sovereignai.club/" />
    <meta
      name="description"
      content="Default description"
    />
    <meta property="og:url" content="https://sovereignai.club/" />
    <meta property="og:title" content="Sovereign AI Club" />
    <meta
      property="og:description"
      content="Default description"
    />
    <meta property="og:image" content="https://sovereignai.club/og.png" />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Default alt" />
    <meta name="twitter:title" content="Sovereign AI Club" />
    <meta
      name="twitter:description"
      content="Default description"
    />
    <meta name="twitter:image" content="https://sovereignai.club/og.png" />
    <meta name="twitter:image:alt" content="Default alt" />
  </head>
  <body></body>
</html>`;

const sampleMeetup = {
  id: "meetup-2026-12-09",
  slug: "2026-12-09",
  date: "December 9, 2026",
  event: {
    title: "Sovereign AI Club Austin: Local AI & Open Models",
    summary: "A Socratic discussion of recent AI news and research.",
    startAt: "2026-12-09T17:30:00-06:00",
    endAt: "2026-12-09T19:30:00-06:00",
    timezone: "America/Chicago",
    locationName: "Bitcoin Park Austin",
    locationAddress: "601 Congress Avenue, Suite 250, Austin, TX 78701",
    listings: [{ label: "Register on Luma", href: "https://luma.com/px0i115w" }],
  },
  tracks: [{ id: "t1", title: "Local Builds & Projects", items: [{ title: "Spellbreaker" }] }],
  showcases: [{ title: "Routstr" }],
};

describe("prerender-seo", () => {
  it("builds per-meetup title, canonical URL, 1200x630 OG image, and headline-rich description", () => {
    const meta = buildMeetupSeoMeta(sampleMeetup, "https://sovereignai.club", "/og/2026-12-09.jpg?v=abc123");

    expect(meta.title).toBe("Sovereign AI Club — December 9, 2026");
    expect(meta.url).toBe("https://sovereignai.club/meetups/2026-12-09");
    expect(meta.description).toContain("December 9, 2026 at Bitcoin Park Austin");
    expect(meta.description).toContain("2 topics across 2 tracks");
    expect(meta.description).toContain("Spellbreaker");
    expect(meta.description.length).toBeLessThanOrEqual(200);
    expect(meta.image).toBe("https://sovereignai.club/og/2026-12-09.jpg?v=abc123");
    expect(meta.imageType).toBe("image/jpeg");
    expect(meta.imageWidth).toBe(String(OG_WIDTH));
    expect(meta.imageHeight).toBe(String(OG_HEIGHT));
  });

  it("builds valid Schema.org Event JSON-LD when meetup.event is present", () => {
    const jsonLd = buildMeetupEventJsonLd(sampleMeetup, "https://sovereignai.club");

    expect(jsonLd["@type"]).toBe("Event");
    expect(jsonLd.startDate).toBe("2026-12-09T17:30:00-06:00");
    expect(jsonLd.location.name).toBe("Bitcoin Park Austin");
    expect(jsonLd.isAccessibleForFree).toBe(true);
    expect(jsonLd.offers.url).toBe("https://luma.com/px0i115w");
  });

  it("applies meta tags, per-meetup OG image metadata, escapes HTML, and safely embeds JSON-LD", () => {
    const meta = buildMeetupSeoMeta(sampleMeetup, "https://sovereignai.club", "/og/2026-12-09.jpg?v=deadbeef");
    const jsonLd = buildMeetupEventJsonLd(sampleMeetup, "https://sovereignai.club", meta.image);
    const html = applySeoToHtml(sampleTemplate, {
      ...meta,
      description: 'Focus on "Local" & <open> models',
      jsonLd,
    });

    expect(html).toContain("<title>Sovereign AI Club — December 9, 2026</title>");
    expect(html).toContain('rel="canonical" href="https://sovereignai.club/meetups/2026-12-09"');
    expect(html).toContain('property="og:title" content="Sovereign AI Club — December 9, 2026"');
    expect(html).toContain('property="og:image" content="https://sovereignai.club/og/2026-12-09.jpg?v=deadbeef"');
    expect(html).toContain('property="og:image:type" content="image/jpeg"');
    expect(html).toContain('property="og:image:width" content="1200"');
    expect(html).toContain('property="og:image:height" content="630"');
    expect(html).toContain('name="twitter:title" content="Sovereign AI Club — December 9, 2026"');
    expect(html).toContain('name="twitter:image" content="https://sovereignai.club/og/2026-12-09.jpg?v=deadbeef"');
    expect(html).toContain("Focus on &quot;Local&quot; &amp; &lt;open&gt; models");
    expect(html).toContain('<script type="application/ld+json">');
    expect(html).toContain('"@type":"Event"');
  });

  it("selects track-diverse OG highlights and renders 1200x630 SVGs safely", () => {
    const multiTrackMeetup = {
      ...sampleMeetup,
      showcases: [{ title: "Community Slot" }],
      tracks: [
        {
          id: "models-research",
          title: "Models & Research",
          items: [
            { title: "Closed model releases", releaseRoundup: true, topStory: true },
            { title: "Lean proof & BSD rank check", topStory: true },
          ],
        },
        {
          id: "security",
          title: "Security",
          items: [{ title: "LeaderboardCoup hits skills.sh", topStory: true }],
        },
      ],
    };

    const highlights = selectMeetupHighlights(multiTrackMeetup, 4);
    expect(highlights[0].title).toBe("Lean proof & BSD rank check");
    expect(highlights[1].title).toBe("LeaderboardCoup hits skills.sh");

    const meetupSvg = buildMeetupOgSvg(multiTrackMeetup, {
      meetupNumber: 18,
      posterDataUri: "data:image/jpeg;base64,AA==",
      wordmarkPaths: "<path d=\"M0 0\"/>",
    });
    expect(meetupSvg).toContain(`width="${OG_WIDTH}" height="${OG_HEIGHT}"`);
    expect(meetupSvg).toContain("MEETUP #18");
    expect(meetupSvg).toContain("Lean proof &amp; BSD rank check");

    const defaultSvg = buildDefaultOgSvg({
      meetupCount: 18,
      posterDataUri: "data:image/jpeg;base64,AA==",
      wordmarkPaths: "<path d=\"M0 0\"/>",
    });
    expect(defaultSvg).toContain(`width="${OG_WIDTH}" height="${OG_HEIGHT}"`);
    expect(defaultSvg).toContain("18 MEETUPS");
  });

  it("truncates long descriptions cleanly at word boundaries", () => {
    const result = truncateDescription("word ".repeat(60), 50);
    expect(result.length).toBeLessThanOrEqual(50);
    expect(result.endsWith("…")).toBe(true);
  });

  it("generates well-formed sitemap XML", () => {
    const xml = buildSitemapXml([
      { loc: "https://sovereignai.club/", lastmod: "2026-12-09" },
      { loc: "https://sovereignai.club/meetups/2026-12-09", lastmod: "2026-12-09" },
    ]);

    expect(xml).toContain('<?xml version="1.0" encoding="UTF-8"?>');
    expect(xml).toContain("<loc>https://sovereignai.club/meetups/2026-12-09</loc>");
    expect(xml).toContain("<lastmod>2026-12-09</lastmod>");
  });
});
