/** Tags that only repeat a page type or collection; the Type tabs already cover them. */
const EXTRA_TYPE_DUPLICATE_TAGS = ["source-record", "topic-board"];

export function getTypeDuplicateTags(pages) {
  return new Set([...pages.map((page) => page.type), ...EXTRA_TYPE_DUPLICATE_TAGS]);
}

/**
 * Count-sorted tag list for the compact tag pane. Type-duplicate tags are
 * hidden unless they are the active filter, so an old `?tag=entity` link
 * still shows what it is filtering by.
 * @returns {Array<{ tag: string, count: number }>}
 */
export function buildTagCounts(pages, { hidden = new Set(), activeTag = "" } = {}) {
  const counts = new Map();

  for (const page of pages) {
    for (const tag of new Set(page.tags ?? [])) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }

  if (activeTag && !counts.has(activeTag)) {
    counts.set(activeTag, 0);
  }

  return [...counts.entries()]
    .filter(([tag]) => tag === activeTag || !hidden.has(tag))
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export function filterTagCounts(tagCounts, text) {
  const needle = String(text ?? "").trim().toLowerCase().replace(/\s+/g, "-");

  if (!needle) {
    return tagCounts;
  }

  return tagCounts.filter(({ tag }) => tag.includes(needle));
}
