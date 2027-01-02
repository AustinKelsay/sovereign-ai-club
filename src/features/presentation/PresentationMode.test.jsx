import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import PresentationMode from "./PresentationMode.jsx";
import RelatedWikiSpine, { RelatedWikiTrigger } from "./RelatedWikiSpine.jsx";
import {
  getPresentationItemMedia,
  getReleaseRoundupPages,
  RELEASE_ROUNDUP_PAGE_SIZES,
  TopicMedia,
} from "./content.jsx";
import { buildSlides } from "./slides.js";
import { meetups } from "../../data.js";
import { findRelatedPastTopics } from "./relatedWikiTopics.js";

const sampleMeetup = {
  id: "meetup-2026-12-09",
  slug: "2026-12-09",
  date: "December 9, 2026",
  tracks: [
    {
      title: "Security",
      items: [
        {
          title: 'Venice AI caught routing "self-hosted" private traffic through third parties',
          description: "Researchers caught Venice forwarding ZDR tokens.",
          href: "https://kendell.dev/blog/venicewrapper/",
        },
        {
          title: "Standalone topic without history",
          description: "No wiki overlap here.",
        },
      ],
    },
  ],
};

const sampleManifest = {
  pagesById: {
    venice: { id: "venice", title: "Venice", type: "entity", outgoingIds: [] },
    openrouter: { id: "openrouter", title: "OpenRouter", type: "entity", outgoingIds: [] },
    "confidential-inference": {
      id: "confidential-inference",
      title: "Confidential Inference",
      type: "concept",
      outgoingIds: [],
    },
  },
  topics: [
    {
      id: "dec9-venice",
      title: 'Venice AI caught routing "self-hosted" private traffic through third parties',
      normalizedTitle: 'venice ai caught routing "self-hosted" private traffic through third parties',
      meetupSlug: "2026-12-09",
      section: "Security",
      wikiIds: ["security", "venice", "openrouter", "confidential-inference"],
    },
    {
      id: "nov25-canary",
      title: "Canary prompts expose broken Zero Data Retention across AI routers",
      normalizedTitle: "canary prompts expose broken zero data retention across ai routers",
      meetupSlug: "2026-11-25",
      section: "Security",
      wikiIds: ["security", "openrouter", "confidential-inference"],
    },
    {
      id: "jul8-venice",
      title: "Venice raises VC on the privacy pitch",
      normalizedTitle: "venice raises vc on the privacy pitch",
      meetupSlug: "2026-07-08",
      section: "Big Tech Moves",
      wikiIds: ["big-tech-moves", "venice"],
    },
  ],
};

describe("PresentationMode RelatedWikiSpine integration", () => {
  it("renders the collapsed Previously On trigger on matching topic slides and omits it when no history matches", () => {
    const withHistoryHtml = renderToStaticMarkup(
      <PresentationMode
        meetup={sampleMeetup}
        currentIndex={1}
        wikiManifest={sampleManifest}
        onNavigate={() => {}}
        onExit={() => {}}
      />,
    );

    expect(withHistoryHtml).toContain("Previously on (2)");
    expect(withHistoryHtml).toContain('aria-expanded="false"');
    expect(withHistoryHtml).not.toContain("Previously on this thread");

    const noHistoryHtml = renderToStaticMarkup(
      <PresentationMode
        meetup={sampleMeetup}
        currentIndex={2}
        wikiManifest={sampleManifest}
        onNavigate={() => {}}
        onExit={() => {}}
      />,
    );

    expect(noHistoryHtml).not.toContain("Previously on");
  });

  it("renders the expanded chronological spine with track markers, wikilink badges, and new-tab slide links", () => {
    const { items, meetupCount } = findRelatedPastTopics(
      sampleManifest,
      sampleMeetup,
      {
        type: "topic",
        track: { title: "Security" },
        item: sampleMeetup.tracks[0].items[0],
      },
    );

    const html = renderToStaticMarkup(
      <RelatedWikiSpine
        items={items}
        meetupCount={meetupCount}
        isOpen={true}
        onToggle={() => {}}
        onClose={() => {}}
      />,
    );

    expect(html).toContain("Previously on this thread");
    expect(html).toContain("2 meetups");
    expect(html).toContain("Nov 25 · Security");
    expect(html).toContain("Jul 8 · Big Tech");
    expect(html).toContain("[[OpenRouter]]");
    expect(html).toContain("[[Venice]]");
    expect(html).toContain('href="/wiki/venice"');
    expect(html).toContain('href="/wiki/openrouter"');
    expect(html).toContain(
      'href="/meetups/2026-11-25#/slides/2026-11-25/security/canary-prompts-expose-broken-zero-data-retention-across-ai-routers"',
    );
    expect(html).toContain('href="/meetups/2026-07-08#/slides/2026-07-08/big-tech-moves/venice-raises-vc-on-the-privacy-pitch"');
    expect(html).toContain('target="_blank"');
    expect(html).toContain('data-track="platform"');
    expect(html).toContain('data-track="security"');
  });
});

describe("Previously On trigger", () => {
  it("lives in the top bar and reports its expanded state instead of unmounting", () => {
    const html = renderToStaticMarkup(
      <PresentationMode
        meetup={sampleMeetup}
        currentIndex={1}
        wikiManifest={sampleManifest}
        onNavigate={() => {}}
        onExit={() => {}}
      />,
    );
    const topbar = html.slice(html.indexOf('class="pres-topbar"'), html.indexOf('class="pres-content'));

    expect(topbar).toContain("Previously on (2)");
    expect(html).not.toContain("pres-related-anchor");
  });

  it("keeps aria-expanded truthful while the docked panel is open", () => {
    const open = renderToStaticMarkup(<RelatedWikiTrigger count={3} isOpen onToggle={() => {}} />);
    const closed = renderToStaticMarkup(<RelatedWikiTrigger count={3} isOpen={false} onToggle={() => {}} />);

    expect(open).toContain('aria-expanded="true"');
    expect(open).toContain('aria-controls="pres-related-spine"');
    expect(closed).toContain('aria-expanded="false"');
    expect(renderToStaticMarkup(<RelatedWikiTrigger count={0} isOpen={false} />)).toBe("");
  });
});

describe("release roundup paging", () => {
  const meetup = meetups.find((candidate) =>
    buildSlides(candidate).some(
      (slide) =>
        slide.type === "topic" &&
        slide.item.releaseRoundup &&
        getReleaseRoundupPages(getPresentationItemMedia(slide.item)).length > 1,
    ),
  );
  const slides = buildSlides(meetup);
  const roundupIndex = slides.findIndex(
    (slide) =>
      slide.type === "topic" &&
      slide.item.releaseRoundup &&
      getReleaseRoundupPages(getPresentationItemMedia(slide.item)).length > 1,
  );
  const roundupItem = slides[roundupIndex].item;
  const pages = getReleaseRoundupPages(getPresentationItemMedia(roundupItem));

  it("splits every roundup into projector-sized pages without dropping items", () => {
    const media = getPresentationItemMedia(roundupItem);
    const total = media.embeds.length + media.videos.length + media.images.length + media.links.length;

    expect(pages.length).toBeGreaterThan(1);
    expect(pages.reduce((sum, page) => sum + page.entries.length, 0)).toBe(total);
    for (const page of pages) {
      expect(page.entries.length).toBeLessThanOrEqual(RELEASE_ROUNDUP_PAGE_SIZES[page.kind]);
    }
  });

  it("renders only the first page with a pager, Show all toggle, and a page counter", () => {
    const html = renderToStaticMarkup(
      <PresentationMode meetup={meetup} currentIndex={roundupIndex} onNavigate={() => {}} onExit={() => {}} />,
    );

    expect(html).toContain('class="release-roundup-pager"');
    expect(html).toContain('class="release-roundup-view-toggle"');
    expect(html).toContain("Show all");
    expect(html).toContain(`page 1/${pages.length}`);
    expect(html.match(/class="twitter-tweet"/g)?.length ?? 0).toBeLessThanOrEqual(RELEASE_ROUNDUP_PAGE_SIZES.embeds);
    expect(html.match(/release-roundup-pager-btn/g)).toHaveLength(pages.length);
  });

  it("renders every roundup section in one long scroll when roundupShowAll is enabled", () => {
    const media = getPresentationItemMedia(roundupItem);
    const html = renderToStaticMarkup(
      <TopicMedia
        item={roundupItem}
        roundupPage={0}
        roundupShowAll
        onSelectRoundupPage={() => {}}
        onToggleRoundupShowAll={() => {}}
      />,
    );

    expect(html).toContain('class="release-roundup-view-toggle"');
    expect(html).toContain('aria-pressed="true"');
    expect(html.match(/class="twitter-tweet"/g)?.length ?? 0).toBe(media.embeds.length);
    expect(html.match(/class="link-card(?: |")(?!-)/g)?.length ?? 0).toBe(media.links.length);
    expect(html.match(/release-roundup-section--embeds/g)).toHaveLength(media.embeds.length ? 1 : 0);
    expect(html.match(/release-roundup-section--links/g)).toHaveLength(media.links.length ? 1 : 0);
  });

  it("returns an empty page list for empty media", () => {
    expect(getReleaseRoundupPages({ embeds: [], videos: [], images: [], links: [] })).toEqual([]);
    expect(getReleaseRoundupPages(undefined)).toEqual([]);
  });
});

describe("bulleted Topic descriptions", () => {
  it("renders description points as a list on the slide and a paragraph for one point", async () => {
    const { Topic, TopicDescription } = await import("./content.jsx");
    const listHtml = renderToStaticMarkup(
      <TopicDescription className="pres-topic-desc" description={["First point.", "The catch."]} />,
    );
    expect(listHtml).toBe('<ul class="topic-points pres-topic-desc"><li>First point.</li><li>The catch.</li></ul>');
    expect(renderToStaticMarkup(<TopicDescription description={["Only one."]} />)).toBe("<p>Only one.</p>");
    expect(renderToStaticMarkup(<TopicDescription description="Legacy." />)).toBe("<p>Legacy.</p>");

    const card = renderToStaticMarkup(
      <Topic item={{ title: "T", description: ["A.", "B."] }} id="t" onActivate={() => {}} />,
    );
    expect(card).toContain('<ul class="topic-points"><li>A.</li><li>B.</li></ul>');
  });

  it("stores every meetup Topic and Showcase description as bullet points", () => {
    for (const meetup of meetups) {
      const items = [...meetup.tracks.flatMap((track) => track.items), ...(meetup.showcases ?? [])];
      for (const item of items) {
        expect(Array.isArray(item.description), `${meetup.slug}: ${item.title}`).toBe(true);
        expect(item.description.length).toBeGreaterThan(0);
        for (const point of item.description) {
          expect(point).not.toMatch(/\[\[|`/);
        }
      }
    }
  });
});
