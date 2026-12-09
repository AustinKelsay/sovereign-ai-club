import { fuzzyWordMatches } from "./wikiSearch.js";
import { getShortTitle } from "./wikiPageLabels.js";

const POPULAR_FALLBACK = 6;

function normalize(value) {
  return String(value ?? "").trim().toLowerCase();
}

/** Characters of `needle` found in order inside `text`; returns a tightness score or -1. */
function subsequenceScore(text, needle) {
  let position = 0;
  let gaps = 0;
  let last = -1;

  for (const char of needle) {
    const found = text.indexOf(char, position);
    if (found === -1) {
      return -1;
    }
    if (last !== -1) {
      gaps += found - last - 1;
    }
    last = found;
    position = found + 1;
  }

  return Math.max(1, 100 - gaps * 4);
}

function scoreTitle(title, query, tokens) {
  if (!title) {
    return -1;
  }
  if (title === query) {
    return 1000;
  }
  if (title.startsWith(query)) {
    return 850;
  }
  if (title.split(/[\s\-–—:/]+/).some((word) => word.startsWith(query))) {
    return 700;
  }
  if (title.includes(query)) {
    return 560;
  }
  if (tokens.length > 1 && tokens.every((token) => title.includes(token))) {
    return 480;
  }

  const words = title.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  if (tokens.every((token) => words.some((word) => fuzzyWordMatches(token, word)))) {
    return 220;
  }

  const compact = query.replace(/\s+/g, "");
  return compact.length >= 2 ? subsequenceScore(title, compact) : -1;
}

/**
 * Relevance of a page to a quick-switcher query, or -1 for no match. Title
 * (full and short) dominates; tags are a weak signal; source records sink.
 */
export function scoreQuickSwitchPage(page, rawQuery) {
  const query = normalize(rawQuery);
  if (!query) {
    return 0;
  }
  const tokens = query.split(/\s+/).filter(Boolean);
  const tags = page.tags ?? [];

  const titleScore = Math.max(
    scoreTitle(normalize(page.title), query, tokens),
    scoreTitle(normalize(getShortTitle(page)), query, tokens),
  );
  const tagScore = tags.some((tag) => tag === query || tag.replace(/-/g, " ") === query)
    ? 120
    : tags.some((tag) => tokens.every((token) => tag.includes(token)))
      ? 60
      : -1;

  const best = Math.max(titleScore, tagScore);
  if (best < 0) {
    return -1;
  }

  const penalty = page.type === "summary" ? 90 : page.type === "meetup" ? 15 : 0;
  return best - penalty;
}

/**
 * Ranks pages for the quick switcher. With no query, recent pages (newest
 * first) lead, followed by the most connected pages.
 * @param {object[]} pages
 * @param {string} query
 * @param {{ recentIds?: string[], pagesById?: object, limit?: number }} [options]
 * @returns {Array<{ page: object, recent: boolean }>}
 */
export function rankQuickSwitcherPages(pages, query, { recentIds = [], pagesById = {}, limit = 12 } = {}) {
  if (!normalize(query)) {
    const recent = recentIds.map((id) => pagesById[id]).filter(Boolean).slice(0, limit);
    const recentSet = new Set(recent.map((page) => page.id));
    const degree = (page) => (page.outgoingIds?.length ?? 0) + (page.backlinkIds?.length ?? 0);
    const popular = pages
      .filter((page) => page.type !== "summary" && page.type !== "meetup" && !recentSet.has(page.id))
      .sort((a, b) => degree(b) - degree(a) || a.title.localeCompare(b.title))
      .slice(0, POPULAR_FALLBACK);

    return [
      ...recent.map((page) => ({ page, recent: true })),
      ...popular.map((page) => ({ page, recent: false })),
    ];
  }

  return pages
    .map((page, index) => ({ page, index, score: scoreQuickSwitchPage(page, query) }))
    .filter(({ score }) => score >= 0)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, limit)
    .map(({ page }) => ({ page, recent: false }));
}
