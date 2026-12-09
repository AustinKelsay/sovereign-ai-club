/**
 * Expands the compact wire format emitted by scripts/wiki-manifest-compact.mjs
 * (compactWikiManifest) back into the full shape the app consumes:
 * pages (with referencedTopicSources), pagesById, topics (with wikiTitles and
 * searchText), topicsById, graph, links, rawPages, unresolvedLinks and stats.
 */
export const SUPPORTED_WIKI_MANIFEST_FORMAT_VERSION = 1;

export function hydrateWikiManifest(wire) {
  if (!wire || typeof wire !== "object") {
    throw new Error("Invalid wiki manifest.");
  }

  if (wire.formatVersion !== SUPPORTED_WIKI_MANIFEST_FORMAT_VERSION) {
    throw new Error(`Unsupported wiki manifest format: ${wire.formatVersion}`);
  }

  const { formatVersion, ...rest } = wire;
  const wirePages = wire.pages ?? [];

  const pages = wirePages.map((wirePage) => {
    const { rts, ...page } = wirePage;
    const referencedTopicSources = [];

    if (rts) {
      for (let index = 0; index < rts.length; index += 2) {
        const sourcePage = wirePages[rts[index]];
        const reference = sourcePage.sourceReferences[rts[index + 1]];
        referencedTopicSources.push({
          href: reference.href,
          title: reference.title,
          section: reference.section,
          sourcePageId: sourcePage.id,
          sourcePageTitle: sourcePage.title,
        });
      }
    }

    page.referencedTopicSources = referencedTopicSources;
    return page;
  });

  const pagesById = Object.fromEntries(pages.map((page) => [page.id, page]));

  const topics = (wire.topics ?? []).map((topic) => {
    const wikiTitles = topic.wikiIds.map((id) => pagesById[id]?.title ?? id);
    return {
      ...topic,
      wikiTitles,
      searchText: [
        topic.title,
        topic.section,
        topic.meetupTitle,
        topic.meetupSlug,
        ...topic.sourceLinks,
        ...wikiTitles,
      ]
        .filter(Boolean)
        .join(" "),
    };
  });
  const topicsById = Object.fromEntries(topics.map((topic) => [topic.id, topic]));

  const links = wire.links ?? [];
  const graph = {
    nodes: pages.map((page) => ({
      id: page.id,
      label: page.title,
      type: page.type,
      tags: page.tags,
      degree: page.outgoingIds.length + page.backlinkIds.length,
      updated: page.updated || page.created || "",
    })),
    links: links.map((link) => {
      const isMeetup =
        pagesById[link.source]?.type === "meetup" || pagesById[link.target]?.type === "meetup";
      return { ...link, kind: isMeetup ? "topic" : "wiki" };
    }),
  };

  return { ...rest, pages, pagesById, topics, topicsById, links, graph };
}
