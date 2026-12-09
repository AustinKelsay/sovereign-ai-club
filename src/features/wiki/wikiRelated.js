import { getTopicIndex } from "./wikiTimeline.js";

const EXCLUDED_TYPES = new Set(["meetup", "summary"]);

/**
 * Related pages ranked by IDF-weighted shared Topics: each Topic that mentions both
 * pages adds 1 / ln(1 + n) where n is how many wiki pages that Topic tags, so a
 * focused Topic says more than a Topic tagged with a dozen pages. Direct neighbors are
 * included; Meetups and source records are not.
 * @param {object} manifest
 * @param {string} pageId
 * @param {number} [limit]
 * @returns {{ page: object, score: number, sharedTopics: number }[]}
 */
export function buildRelatedPages(manifest, pageId, limit = 5) {
  const pagesById = manifest?.pagesById ?? {};
  const topics = getTopicIndex(manifest).byWikiId.get(pageId) ?? [];
  const scores = new Map();

  for (const topic of topics) {
    const ids = topic.wikiIds ?? [];
    if (ids.length < 2) continue;

    const weight = 1 / Math.log(1 + ids.length);
    for (const id of ids) {
      if (id === pageId) continue;
      const entry = scores.get(id) ?? { score: 0, sharedTopics: 0 };
      entry.score += weight;
      entry.sharedTopics += 1;
      scores.set(id, entry);
    }
  }

  return [...scores.entries()]
    .map(([id, entry]) => ({ page: pagesById[id], ...entry }))
    .filter((entry) => entry.page && !EXCLUDED_TYPES.has(entry.page.type))
    .sort(
      (a, b) =>
        b.score - a.score ||
        b.sharedTopics - a.sharedTopics ||
        a.page.title.localeCompare(b.page.title),
    )
    .slice(0, limit);
}
