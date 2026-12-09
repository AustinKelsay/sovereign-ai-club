const DEFAULT_GROUP_ORDER = ["meetup", "entity", "concept", "comparison", "query", "summary"];

export function getGroupOrder(knownTypes) {
  const knownList = [...knownTypes];
  const order = [...DEFAULT_GROUP_ORDER];
  const seen = new Set(order);

  for (const type of knownList) {
    if (!seen.has(type)) {
      order.push(type);
      seen.add(type);
    }
  }

  return order.filter((type) => knownTypes instanceof Set ? knownTypes.has(type) || DEFAULT_GROUP_ORDER.includes(type) : knownList.includes(type) || DEFAULT_GROUP_ORDER.includes(type));
}

function getFirstMatchOrder(pages, knownTypes) {
  const ordered = [];
  const seen = new Set();

  for (const page of pages) {
    if (!seen.has(page.type)) {
      ordered.push(page.type);
      seen.add(page.type);
    }
  }

  const defaults = getGroupOrder(knownTypes ?? []);

  for (const type of defaults) {
    if (!seen.has(type)) {
      ordered.push(type);
      seen.add(type);
    }
  }

  return ordered;
}

/** Pseudo type tab that folds together page types with a single page each. */
export const CATALOG_MORE_TAB = "more";

/**
 * Types too small to earn their own tab (one page each, e.g. Comparisons and
 * Queries) are folded under a shared "More" tab. Section order matches the
 * catalog groups, so tabs and headings read the same way.
 * @param {Array<{ type: string }>} pages every page, unfiltered
 * @returns {{ tabs: string[], folded: Set<string> }} tabs exclude the "All" tab
 */
export function getCatalogTabs(pages) {
  const counts = new Map();
  for (const page of pages) {
    counts.set(page.type, (counts.get(page.type) ?? 0) + 1);
  }

  const ordered = getGroupOrder(new Set(counts.keys())).filter((type) => counts.has(type));
  const folded = new Set(ordered.filter((type) => counts.get(type) <= 1));
  const tabs = ordered.filter((type) => !folded.has(type));

  if (folded.size > 0) {
    tabs.push(CATALOG_MORE_TAB);
  }

  return { tabs, folded };
}

/** Whether a page belongs under a type tab, including the folded "More" tab. */
export function pageMatchesCatalogTab(page, tab, folded, allTab = "all") {
  if (tab === allTab) {
    return true;
  }
  if (tab === CATALOG_MORE_TAB) {
    return folded.has(page.type);
  }
  return page.type === tab;
}

export function groupPagesByType(pages, knownTypes, { preserveFirstMatchOrder = false } = {}) {
  const observedTypes = new Set(pages.map((page) => page.type));
  const combined =
    knownTypes instanceof Set
      ? new Set([...knownTypes, ...observedTypes])
      : new Set([...(knownTypes ?? []), ...observedTypes]);

  const order = preserveFirstMatchOrder ? getFirstMatchOrder(pages, combined) : getGroupOrder(combined);
  const groups = new Map(order.map((type) => [type, []]));

  for (const page of pages) {
    if (!groups.has(page.type)) {
      groups.set(page.type, []);
    }
    groups.get(page.type).push(page);
  }

  return order
    .map((type) => ({ type, pages: groups.get(type) ?? [] }))
    .filter((group) => group.pages.length > 0);
}
