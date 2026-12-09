export const WIKI_MANIFEST_FORMAT_VERSION = 1;

/**
 * Converts the full in-memory manifest (the shape the app consumes) into the compact
 * wire format that ships in public/wiki-manifest.json. The inverse is
 * hydrateWikiManifest() in src/features/wiki/wikiManifestClient.js.
 *
 * Dropped because they are derivable: pagesById, topicsById, graph (nodes mirror pages,
 * link kind comes from page types), topic.wikiTitles, topic.searchText. Each page's
 * referencedTopicSources entries become flat [sourcePageIndex, sourceReferenceIndex]
 * pairs (`rts`) into the source meetup page's own sourceReferences.
 */
export function compactWikiManifest(manifest) {
  const pageIndexById = new Map(manifest.pages.map((page, index) => [page.id, index]));

  const pages = manifest.pages.map((page) => {
    const { referencedTopicSources, ...rest } = page;
    const rts = [];

    for (const item of referencedTopicSources) {
      const sourceIndex = pageIndexById.get(item.sourcePageId);
      const sourcePage = manifest.pages[sourceIndex];
      const referenceIndex = sourcePage
        ? sourcePage.sourceReferences.findIndex(
            (reference) =>
              reference.href === item.href &&
              reference.title === item.title &&
              reference.section === item.section,
          )
        : -1;

      if (referenceIndex < 0 || sourcePage.title !== item.sourcePageTitle) {
        throw new Error(
          `Cannot compact referencedTopicSources entry on "${page.id}" from "${item.sourcePageId}".`,
        );
      }

      rts.push(sourceIndex, referenceIndex);
    }

    return rts.length ? { ...rest, rts } : rest;
  });

  const topics = manifest.topics.map((topic) => {
    const { wikiTitles, searchText, ...rest } = topic;
    return rest;
  });

  const { pagesById, topicsById, graph, ...passthrough } = manifest;

  return {
    formatVersion: WIKI_MANIFEST_FORMAT_VERSION,
    ...passthrough,
    pages,
    topics,
  };
}
