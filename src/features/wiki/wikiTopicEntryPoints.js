import { buildWikiExplorerSearch } from "../../app/routes.js";

export function getReadableWikiText(value) {
  return String(value ?? "")
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$2")
    .replace(/\[\[([^\]]+)\]\]/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

export function normalizeTopicTitle(value) {
  return getReadableWikiText(value).toLowerCase();
}

export function getMeetupTopicLookupKey(meetupSlug, topicTitle) {
  return `${meetupSlug}::${normalizeTopicTitle(topicTitle)}`;
}

export function buildMeetupTopicLookup(manifest) {
  const lookup = new Map();

  for (const topic of manifest?.topics ?? []) {
    lookup.set(getMeetupTopicLookupKey(topic.meetupSlug, topic.title), topic);
  }

  return lookup;
}

const TRACK_WIKI_IDS = new Set([
  "local-builds-projects",
  "agent-infrastructure",
  "models-research",
  "security",
  "big-tech-moves",
]);

function compareTopicWikiPages(a, b) {
  const rank = (page) => (page.type === "entity" ? 0 : page.type === "concept" ? 1 : 2);
  const rankDiff = rank(a) - rank(b);
  if (rankDiff !== 0) {
    return rankDiff;
  }

  return 0;
}

export function getTopicWikiPages(topic, pagesById) {
  const resolved = (topic?.wikiIds ?? []).map((id) => pagesById?.[id]).filter(Boolean);
  const specific = resolved.filter((page) => !TRACK_WIKI_IDS.has(page.id));
  const pages = specific.length > 0 ? specific : resolved;

  return [...pages].sort(compareTopicWikiPages);
}

export function buildTopicExplorerSearch(topic, pagesById) {
  const pages = getTopicWikiPages(topic, pagesById);
  const entityFilters = pages.filter((page) => page.type === "entity").map((page) => page.id);
  const conceptFilters = pages.filter((page) => page.type === "concept").map((page) => page.id);

  return buildWikiExplorerSearch({ entityFilters, conceptFilters });
}
