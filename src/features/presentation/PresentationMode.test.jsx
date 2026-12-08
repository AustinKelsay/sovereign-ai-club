import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import PresentationMode from "./PresentationMode.jsx";
import RelatedWikiSpine from "./RelatedWikiSpine.jsx";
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
