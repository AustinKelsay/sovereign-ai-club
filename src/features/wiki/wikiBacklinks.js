import { normalizeWikiId, stabilizeWikiPageId } from "./wikiIds.js";
import { getMeetupSlug, getTopicIndex } from "./wikiTimeline.js";

const SNIPPET_LIMIT = 260;
const LIST_MARKER = /^\s*(?:[-*+]|\d+\.)\s+/;
/** Sections that list links rather than discuss them; a sentence from there says nothing. */
const LINK_LIST_SECTIONS = new Set(["related", "mentioned in", "see also", "sources"]);

/**
 * Resolves a `[[wikilink]]` target (title, alias, or id) to a page id, mirroring the
 * body renderer: prefer the stabilized id, then the plain normalized one.
 * @param {string} target
 * @param {Record<string, object>} pagesById
 */
export function resolveWikiLinkTarget(target, pagesById) {
  const trimmed = target.trim();
  const stableId = stabilizeWikiPageId(trimmed);
  return pagesById?.[stableId] ? stableId : normalizeWikiId(trimmed);
}

/** Removes wikilink, link, emphasis, and code syntax, leaving the readable text. */
export function stripWikiMarkdown(text) {
  return String(text ?? "")
    .replace(/\[\[([^\]|\n]+)\|([^\]\n]+)\]\]/g, "$2")
    .replace(/\[\[([^\]\n]+)\]\]/g, "$1")
    .replace(/\[([^\]\n]+)\]\([^)\n]+\)/g, "$1")
    .replace(/\*\*([^*\n]+)\*\*/g, "$1")
    .replace(/(^|[^*\w])\*([^*\s][^*\n]*?)\*(?!\*)/g, "$1$2")
    .replace(/(^|[^\w])_([^_\s][^_\n]*?)_(?![\w])/g, "$1$2")
    .replace(/`([^`\n]+)`/g, "$1")
    .replace(/[ \t]+/g, " ")
    .trim();
}

function clip(text) {
  return text.length > SNIPPET_LIMIT ? `${text.slice(0, SNIPPET_LIMIT - 1).trimEnd()}…` : text;
}

/**
 * Returns the [start, end) span of the sentence containing `index`. Sentences end at
 * . ! ? followed by whitespace and a plausible sentence start.
 * @param {string} text
 * @param {number} index
 */
export function findSentenceSpan(text, index) {
  const boundary = /[.!?]["')\]]?\s+(?=[A-Z0-9[*"'(`])/g;
  const links = [];
  const linkPattern = /\[\[[^\]\n]+\]\]/g;
  let linkMatch;
  while ((linkMatch = linkPattern.exec(text)) !== null) {
    links.push([linkMatch.index, linkMatch.index + linkMatch[0].length]);
  }
  let start = 0;
  let match;

  while ((match = boundary.exec(text)) !== null) {
    // A boundary inside a complete [[wikilink]] (e.g. "[[Dr. Smith]]") is not a sentence end.
    if (links.some(([from, to]) => match.index >= from && match.index < to)) continue;
    if (index < match.index + match[0].length) {
      return [start, match.index + match[0].trimEnd().length];
    }
    start = match.index + match[0].length;
  }

  return [start, text.length];
}

function sentenceAround(text, index) {
  const [start, end] = findSentenceSpan(text, index);
  return clip(text.slice(start, end).replace(/\s+/g, " ").trim());
}

/** Splits an authored body into paragraphs / list items tagged with their section. */
function splitBodyBlocks(markdown) {
  const blocks = [];
  let section = "";
  let current = null;

  const flush = () => {
    if (current) {
      blocks.push(current);
      current = null;
    }
  };

  for (const rawLine of String(markdown ?? "").split("\n")) {
    const heading = rawLine.match(/^\s*#{1,6}\s+(.+)$/);
    if (heading) {
      flush();
      section = heading[1].trim().toLowerCase();
      continue;
    }

    if (!rawLine.trim()) {
      flush();
      continue;
    }

    if (/^\s*\|?\s*:?-{3,}/.test(rawLine)) {
      continue;
    }

    if (LIST_MARKER.test(rawLine)) {
      flush();
      current = { section, text: rawLine.replace(LIST_MARKER, "") };
    } else if (current) {
      current.text += ` ${rawLine.trim()}`;
    } else {
      current = { section, text: rawLine.trim() };
    }
  }

  flush();
  return blocks;
}

/**
 * Sentences in `markdown` that contain a wikilink resolving to `targetId`, as plain text.
 * `listedOnly` is true when every link sits in a link-list section (Related, etc.).
 * @param {string} markdown
 * @param {string} targetId
 * @param {Record<string, object>} [pagesById]
 * @returns {{ snippets: string[], listedOnly: boolean }}
 */
export function extractLinkSentences(markdown, targetId, pagesById = {}) {
  const snippets = [];
  let linked = false;

  for (const block of splitBodyBlocks(markdown)) {
    const pattern = /\[\[([^\]\n]+)\]\]/g;
    let match;
    while ((match = pattern.exec(block.text)) !== null) {
      const [target] = match[1].split("|");
      if (resolveWikiLinkTarget(target, pagesById) !== targetId) continue;

      linked = true;
      if (LINK_LIST_SECTIONS.has(block.section)) continue;

      const [start, end] = findSentenceSpan(block.text, match.index);
      const snippet = clip(stripWikiMarkdown(block.text.slice(start, end)));
      if (snippet && !snippets.includes(snippet)) snippets.push(snippet);
    }
  }

  return { snippets, listedOnly: linked && snippets.length === 0 };
}

function getMemo(cache, manifest) {
  let memo = cache.get(manifest);
  if (!memo) {
    memo = new Map();
    cache.set(manifest, memo);
  }
  return memo;
}

const linkedCache = new WeakMap();

/**
 * "Linked mentions": for each wiki page that links here, the sentences containing the
 * link; for each Meetup, the Topics (title + Track) that tag this page.
 * @param {object} manifest
 * @param {{ id: string, backlinkIds?: string[] }} page
 */
export function buildLinkedMentions(manifest, page) {
  if (!manifest?.pagesById || !page) {
    return { pages: [], meetups: [] };
  }

  const memo = getMemo(linkedCache, manifest);
  if (memo.has(page.id)) {
    return memo.get(page.id);
  }

  const topicsForPage = getTopicIndex(manifest).byWikiId.get(page.id) ?? [];
  const pages = [];
  const meetups = [];

  for (const id of page.backlinkIds ?? []) {
    const source = manifest.pagesById[id];
    if (!source || id === page.id) continue;

    if (source.type === "meetup") {
      const topics = topicsForPage
        .filter((topic) => topic.meetupId === id)
        .map((topic) => ({ id: topic.id, title: topic.title, section: topic.section || "" }));
      meetups.push({ page: source, topics, slug: getMeetupSlug(manifest, source) ?? "" });
    } else {
      const { snippets, listedOnly } = source.bodyMarkdown
        ? extractLinkSentences(source.bodyMarkdown, page.id, manifest.pagesById)
        : { snippets: [], listedOnly: false };
      pages.push({ page: source, snippets, listedOnly });
    }
  }

  pages.sort((a, b) => a.page.title.localeCompare(b.page.title));
  meetups.sort(
    (a, b) => b.slug.localeCompare(a.slug) || b.page.title.localeCompare(a.page.title),
  );

  const result = { pages, meetups };
  memo.set(page.id, result);
  return result;
}

const corpusCache = new WeakMap();

/** Plain (markdown-stripped) prose of every authored body, minus link-list sections. */
function getPlainCorpus(manifest) {
  let corpus = corpusCache.get(manifest);
  if (!corpus) {
    corpus = [];
    for (const candidate of Object.values(manifest.pagesById ?? {})) {
      if (!candidate.bodyMarkdown) continue;
      const text = splitBodyBlocks(candidate.bodyMarkdown)
        .filter((block) => !LINK_LIST_SECTIONS.has(block.section))
        .map((block) => stripWikiMarkdown(block.text))
        .join("\n");
      corpus.push({ page: candidate, text });
    }
    corpusCache.set(manifest, corpus);
  }
  return corpus;
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const unlinkedCache = new WeakMap();

/**
 * "Unlinked mentions": pages whose body prose contains this page's title
 * (case-insensitive, word boundaries, title >= 4 chars) without linking to it.
 * @param {object} manifest
 * @param {{ id: string, title: string, backlinkIds?: string[] }} page
 * @returns {{ page: object, snippet: string }[]}
 */
export function buildUnlinkedMentions(manifest, page) {
  const title = (page?.title ?? "").trim();
  if (!manifest?.pagesById || title.length < 4) {
    return [];
  }

  const memo = getMemo(unlinkedCache, manifest);
  if (memo.has(page.id)) {
    return memo.get(page.id);
  }

  const alreadyLinked = new Set([page.id, ...(page.backlinkIds ?? [])]);
  const pattern = new RegExp(`(?<![\\w])${escapeRegExp(title)}(?![\\w])`, "i");
  const results = [];

  for (const entry of getPlainCorpus(manifest)) {
    if (alreadyLinked.has(entry.page.id)) continue;

    const match = pattern.exec(entry.text);
    if (match) {
      results.push({ page: entry.page, snippet: sentenceAround(entry.text, match.index) });
    }
  }

  results.sort((a, b) => a.page.title.localeCompare(b.page.title));
  memo.set(page.id, results);
  return results;
}
