export function getWikiSourceLinkLabel(href) {
  try {
    const url = new URL(href);
    return `${url.hostname}${url.pathname === "/" ? "" : url.pathname}`;
  } catch {
    return href;
  }
}

const X_RESERVED_SEGMENTS = new Set(["i", "home", "search", "hashtag", "explore", "intent", "share"]);

/**
 * Short domain label for a source link ("openai.com", "x.com/@DarioAmodei",
 * "github.com/owner/repo"). The full URL belongs in the link's title attribute.
 */
export function getWikiSourceShortLabel(href) {
  try {
    const url = new URL(href);
    const host = url.hostname.replace(/^www\./, "");
    const segments = url.pathname.split("/").filter(Boolean);
    if ((host === "x.com" || host === "twitter.com") && segments[0] && !X_RESERVED_SEGMENTS.has(segments[0])) {
      return `x.com/@${segments[0]}`;
    }
    if (host === "github.com" && segments.length >= 2) {
      return `github.com/${segments[0]}/${segments[1]}`;
    }
    return host;
  } catch {
    return href;
  }
}

/** Orders links so the first link per distinct label comes first; repeated domains follow. */
export function orderSourcesByDistinctLabel(items, getLabel) {
  const seen = new Set();
  const first = [];
  const rest = [];
  for (const item of items) {
    const label = getLabel(item);
    if (seen.has(label)) rest.push(item);
    else {
      seen.add(label);
      first.push(item);
    }
  }
  return [...first, ...rest];
}

export function buildWikiSourceItems(page) {
  const links = page.sourceLinks ?? [];
  const references = page.sourceReferences ?? [];
  const referencedTopicSources = page.referencedTopicSources ?? [];
  const directItems =
    references.length > 0
      ? references.map((reference) => ({
          ...reference,
          provenance: "Direct",
          provenanceType: "direct",
          meetup: page.type === "meetup" ? page.title : null,
          track: reference.section === "source" ? null : reference.section,
          topicTitle: reference.title,
        }))
      : links.map((href) => ({
          href,
          title: getWikiSourceLinkLabel(href),
          section: "source",
          provenance: "Direct",
          provenanceType: "direct",
          meetup: page.type === "meetup" ? page.title : null,
          track: null,
          topicTitle: null,
        }));

  const referencedItems = referencedTopicSources.map((reference) => ({
    ...reference,
    provenance: reference.sourcePageTitle
      ? `From ${reference.sourcePageTitle}`
      : "From referenced topic",
    provenanceType: "referenced",
    meetup: reference.sourcePageTitle ?? null,
    track: reference.section === "source" ? null : reference.section,
    topicTitle: reference.title ?? null,
  }));

  return [...directItems, ...referencedItems];
}

function uniqueSorted(values) {
  return [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b));
}

export function buildWikiSourceFilterOptions(items) {
  return {
    meetups: uniqueSorted(items.map((item) => item.meetup)),
    tracks: uniqueSorted(items.map((item) => item.track)),
    topicTitles: uniqueSorted(items.map((item) => item.topicTitle)),
  };
}

export function filterWikiSourceItems(items, filters = {}) {
  return items.filter((item) => {
    if (filters.provenance && filters.provenance !== "all") {
      if (item.provenanceType !== filters.provenance) {
        return false;
      }
    }

    if (filters.meetup && item.meetup !== filters.meetup) {
      return false;
    }

    if (filters.track && item.track !== filters.track) {
      return false;
    }

    if (filters.topicTitle && item.topicTitle !== filters.topicTitle) {
      return false;
    }

    return true;
  });
}

/**
 * Groups source rows by Topic title so a title appears once above its links, and drops
 * links whose href and title repeat inside the same Topic. Rows without a Topic of their own
 * (direct links, Meetup-level links) come back in one untitled group.
 * @param {ReturnType<typeof buildWikiSourceItems>} items
 * @returns {{ key: string, title: string | null, meetup: string | null, items: object[] }[]}
 */
export function groupWikiSourceItemsByTopic(items) {
  const groups = new Map();

  for (const item of items) {
    const hasTopic = Boolean(item.section) && item.section !== "source" && Boolean(item.topicTitle);
    const key = hasTopic ? `${item.meetup ?? ""}|${item.topicTitle}` : "|loose";
    let group = groups.get(key);

    if (!group) {
      group = {
        key,
        title: hasTopic ? item.topicTitle : null,
        meetup: hasTopic ? (item.meetup ?? null) : null,
        items: [],
        hrefs: new Set(),
      };
      groups.set(key, group);
    }

    // Distinct titles that share a URL stay separate rows; only exact repeats collapse.
    const itemKey = `${item.href}\u0000${item.title ?? ""}`;
    if (group.hrefs.has(itemKey)) continue;
    group.hrefs.add(itemKey);
    group.items.push(item);
  }

  return [...groups.values()].map(({ hrefs: _hrefs, ...group }) => group);
}
