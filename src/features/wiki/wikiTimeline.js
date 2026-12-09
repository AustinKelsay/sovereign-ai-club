import { buildMeetupPath, buildWikiPath } from "../../app/routes.js";
import { getWikiSourceShortLabel, orderSourcesByDistinctLabel } from "./wikiSourceFilters.js";

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const FULL_MONTHS = [
  "january", "february", "march", "april", "may", "june",
  "july", "august", "september", "october", "november", "december",
];

const EMPTY_INDEX = Object.freeze({
  byWikiId: new Map(),
  byMeetupId: new Map(),
});

const indexCache = new WeakMap();

/**
 * Indexes `manifest.topics[]` (the Entity -> Topic -> Meetup join) once per manifest.
 * Manifests without topics (tests, partial fixtures) yield an empty index.
 * @param {{ topics?: object[] } | null | undefined} manifest
 */
export function getTopicIndex(manifest) {
  if (!manifest || !Array.isArray(manifest.topics)) {
    return EMPTY_INDEX;
  }

  const cached = indexCache.get(manifest);
  if (cached) {
    return cached;
  }

  const byWikiId = new Map();
  const byMeetupId = new Map();

  for (const topic of manifest.topics) {
    for (const wikiId of topic.wikiIds ?? []) {
      if (!byWikiId.has(wikiId)) byWikiId.set(wikiId, []);
      byWikiId.get(wikiId).push(topic);
    }
    if (topic.meetupId) {
      if (!byMeetupId.has(topic.meetupId)) byMeetupId.set(topic.meetupId, []);
      byMeetupId.get(topic.meetupId).push(topic);
    }
  }

  const index = { byWikiId, byMeetupId };
  indexCache.set(manifest, index);
  return index;
}

/**
 * "2026-12-09" -> "Dec 9, 2026" (or "Dec 9" with `{ year: false }`). Parsed by hand so the
 * label never shifts with the viewer's time zone.
 * @param {string | null | undefined} slug
 * @param {{ year?: boolean }} [options]
 */
export function formatMeetupDate(slug, { year = true } = {}) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(slug ?? "");
  if (!match) {
    return slug ?? "";
  }

  const month = MONTHS[Number(match[2]) - 1];
  if (!month) {
    return slug;
  }

  const label = `${month} ${Number(match[3])}`;
  return year ? `${label}, ${match[1]}` : label;
}

/** "Sovereign AI Club - December 9, 2026" -> "2026-12-09", or null. */
export function getMeetupSlugFromTitle(title) {
  const match = /([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})/.exec(title ?? "");
  if (!match) {
    return null;
  }

  const month = FULL_MONTHS.indexOf(match[1].toLowerCase());
  if (month === -1) {
    return null;
  }

  return `${match[3]}-${String(month + 1).padStart(2, "0")}-${match[2].padStart(2, "0")}`;
}

/**
 * Resolves the Meetup board slug (the `/meetups/<slug>` id) for a meetup wiki page.
 * @param {object} manifest
 * @param {{ id: string, title?: string, type?: string }} page
 */
export function getMeetupSlug(manifest, page) {
  const topics = getTopicIndex(manifest).byMeetupId.get(page?.id);
  return topics?.[0]?.meetupSlug ?? getMeetupSlugFromTitle(page?.title);
}

/**
 * Builds the vertical Meetup timeline for an entity/concept page: Topics whose
 * `wikiIds` include the page, grouped by Meetup, newest first.
 * @param {object} manifest
 * @param {string} pageId
 * @param {string[]} [linkedMeetupIds] Meetup pages that link here without a Topic tagging
 *   this page; they join the timeline as link-only entries with no Topics.
 */
export function buildMeetupTimeline(manifest, pageId, linkedMeetupIds = []) {
  const topics = getTopicIndex(manifest).byWikiId.get(pageId) ?? [];
  const groups = new Map();

  for (const topic of topics) {
    const meetupId = topic.meetupId;
    if (!meetupId) continue;

    let group = groups.get(meetupId);
    if (!group) {
      const slug = topic.meetupSlug ?? getMeetupSlugFromTitle(topic.meetupTitle) ?? "";
      group = {
        meetupId,
        meetupTitle: topic.meetupTitle ?? meetupId,
        slug,
        dateLabel: formatMeetupDate(slug, { year: true }),
        shortDateLabel: formatMeetupDate(slug, { year: false }),
        boardPath: slug ? buildMeetupPath(slug) : null,
        wikiPath: buildWikiPath(meetupId),
        topics: [],
      };
      groups.set(meetupId, group);
    }

    const seen = new Set();
    const sources = [];
    for (const href of topic.sourceLinks ?? []) {
      if (!href || seen.has(href)) continue;
      seen.add(href);
      sources.push({ href, label: getWikiSourceShortLabel(href) });
    }

    group.topics.push({
      id: topic.id,
      title: topic.title,
      section: topic.section || "",
      sources: orderSourcesByDistinctLabel(sources, (source) => source.label),
    });
  }

  for (const meetupId of linkedMeetupIds) {
    const meetup = manifest?.pagesById?.[meetupId];
    if (!meetup || groups.has(meetupId)) continue;
    const slug = getMeetupSlug(manifest, meetup) ?? "";
    groups.set(meetupId, {
      meetupId,
      meetupTitle: meetup.title ?? meetupId,
      slug,
      dateLabel: slug ? formatMeetupDate(slug, { year: true }) : (meetup.title ?? meetupId),
      shortDateLabel: slug ? formatMeetupDate(slug, { year: false }) : (meetup.title ?? meetupId),
      boardPath: slug ? buildMeetupPath(slug) : null,
      wikiPath: buildWikiPath(meetupId),
      topics: [],
    });
  }

  return [...groups.values()].sort((a, b) => b.slug.localeCompare(a.slug));
}
