/** Tags that only repeat a page type or collection; the Type tabs already cover them. */
const EXTRA_TYPE_DUPLICATE_TAGS = ["source-record", "topic-board"];

export function getTypeDuplicateTags(pages) {
  const duplicates = new Set(EXTRA_TYPE_DUPLICATE_TAGS);
  const typeCounts = new Map();
  const taggedTypeCounts = new Map();

  for (const page of pages) {
    typeCounts.set(page.type, (typeCounts.get(page.type) ?? 0) + 1);
    // A tag named like a type is redundant only when its pages are exactly that type's pages.
    if (new Set(page.tags ?? []).has(page.type)) {
      taggedTypeCounts.set(page.type, (taggedTypeCounts.get(page.type) ?? 0) + 1);
    }
  }

  const tagCounts = new Map();
  for (const page of pages) {
    for (const tag of new Set(page.tags ?? [])) tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
  }

  for (const [type, count] of typeCounts) {
    if (taggedTypeCounts.get(type) === count && tagCounts.get(type) === count) duplicates.add(type);
  }
  return duplicates;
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
