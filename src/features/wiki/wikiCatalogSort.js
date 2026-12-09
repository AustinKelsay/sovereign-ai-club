import { WIKI_EXPLORER_SORT_DEFAULT } from "../../app/routes.js";

/**
 * Sort choices offered in the catalog. `title` stays the stored default key so
 * existing links keep working; it now reads as "newest meetups first".
 * (Nearly every page shares one `updated` date, so that sort was dropped from
 * the menu; old `?sort=updated` links fall back to the default.)
 */
export const WIKI_SORT_OPTIONS = [
  { value: "title", label: "Newest meetups first" },
  { value: "az", label: "A–Z" },
  { value: "connections", label: "Most connected" },
  { value: "sources", label: "Most sources" },
];

export function normalizeCatalogSort(sort) {
  return WIKI_SORT_OPTIONS.some((option) => option.value === sort) ? sort : WIKI_EXPLORER_SORT_DEFAULT;
}

export function getPageDegree(page) {
  return (page.outgoingIds?.length ?? 0) + (page.backlinkIds?.length ?? 0);
}

const DATED_PAGE_PATH = /(\d{4}-\d{2}-\d{2})[^/]*\.md$/;

/** The YYYY-MM-DD a meetup or source record file is named for, or "". */
export function getPageDateKey(page) {
  return page.relativePath?.match(DATED_PAGE_PATH)?.[1] ?? "";
}

export function sortPages(pages, sort) {
  const copy = [...pages];
  const byTitle = (a, b) => a.title.localeCompare(b.title);

  switch (normalizeCatalogSort(sort)) {
    case "az":
      return copy.sort(byTitle);
    case "connections":
      return copy.sort((a, b) => getPageDegree(b) - getPageDegree(a) || byTitle(a, b));
    case "sources":
      return copy.sort(
        (a, b) => (b.sourceLinks?.length ?? 0) - (a.sourceLinks?.length ?? 0) || byTitle(a, b),
      );
    default:
      // Dated pages (meetups, source records) read newest first; the rest by title.
      return copy.sort((a, b) => {
        const aDate = getPageDateKey(a);
        const bDate = getPageDateKey(b);
        if (Boolean(aDate) !== Boolean(bDate)) {
          return aDate ? -1 : 1;
        }
        return bDate.localeCompare(aDate) || byTitle(a, b);
      });
  }
}

/**
 * The count shown at the end of a catalog row. It follows the sort so the
 * number always explains the order: source links under "Most sources",
 * connections (links in and out) otherwise. Null when the count is zero.
 * @returns {{ count: number, unit: string } | null}
 */
export function getCatalogMetric(page, sort) {
  if (normalizeCatalogSort(sort) === "sources") {
    const count = page.sourceLinks?.length ?? 0;
    return count > 0 ? { count, unit: count === 1 ? "source link" : "source links" } : null;
  }

  const count = getPageDegree(page);
  return count > 0 ? { count, unit: count === 1 ? "connection" : "connections" } : null;
}
