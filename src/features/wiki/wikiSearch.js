const bodyTextCache = new WeakMap();

function getBodyEntry(page) {
  if (!page?.bodyMarkdown) {
    return null;
  }

  const cached = bodyTextCache.get(page);
  if (cached !== undefined) {
    return cached;
  }

  const plain = page.bodyMarkdown
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$2")
    .replace(/\[\[([^\]]+)\]\]/g, "$1")
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/[#*_`>|~]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const entry = { plain, lower: plain.toLowerCase() };

  bodyTextCache.set(page, entry);
  return entry;
}

/**
 * Plain, lowercase article prose for full-text search: drops frontmatter-free
 * Markdown syntax, keeps wikilink aliases and link text, drops bare URLs.
 * Cached per page object because search re-runs on every keystroke.
 * @param {{ bodyMarkdown?: string }} page
 */
export function getPageBodyText(page) {
  return getBodyEntry(page)?.lower ?? "";
}

function getOutgoingTitles(page, pagesById) {
  if (!page.outgoingIds?.length) {
    return "";
  }
  return page.outgoingIds
    .map((id) => pagesById[id]?.title ?? "")
    .filter(Boolean)
    .join(" ");
}

function getBacklinkTitles(page, pagesById) {
  if (!page.backlinkIds?.length) {
    return "";
  }
  return page.backlinkIds
    .map((id) => pagesById[id]?.title ?? "")
    .filter(Boolean)
    .join(" ");
}

function getReferencedSourceTitles(page) {
  if (!page.referencedTopicSources?.length) {
    return "";
  }
  return page.referencedTopicSources.map((reference) => reference.title).join(" ");
}

function getSourceLinkHrefs(page) {
  if (!page.sourceLinks?.length) {
    return "";
  }
  return page.sourceLinks.join(" ");
}

function getSourceReferenceContext(page) {
  if (!page.sourceReferences?.length) {
    return "";
  }
  return page.sourceReferences
    .flatMap((reference) => [reference.title, reference.section])
    .filter(Boolean)
    .join(" ");
}

function normalizeSearch(value) {
  return String(value ?? "").trim().toLowerCase();
}

function getSearchTokens(normalizedQuery) {
  return normalizedQuery.split(/\s+/).filter(Boolean);
}

function getPageSearchHaystack(page, pagesById) {
  return [
    page.title,
    page.excerpt,
    (page.tags ?? []).join(" "),
    getOutgoingTitles(page, pagesById),
    getBacklinkTitles(page, pagesById),
    getReferencedSourceTitles(page),
    getSourceLinkHrefs(page),
    getSourceReferenceContext(page),
    getPageBodyText(page),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function scoreTextField(value, tokens, phrase, weights) {
  const text = normalizeSearch(value);

  if (!text) {
    return 0;
  }

  let score = 0;

  if (text === phrase) {
    score += weights.exact ?? 0;
  } else if (phrase && text.includes(phrase)) {
    score += weights.phrase ?? 0;
  }

  const matchingTokens = tokens.filter((token) => text.includes(token)).length;

  if (matchingTokens === tokens.length) {
    score += weights.allTokens ?? 0;
  }

  score += matchingTokens * (weights.token ?? 0);
  return score;
}

function scorePageSearch(page, normalizedQuery, pagesById) {
  const tokens = getSearchTokens(normalizedQuery);

  if (tokens.length === 0) {
    return 0;
  }

  let score = 0;

  score += scoreTextField(page.title, tokens, normalizedQuery, {
    exact: 1200,
    phrase: 760,
    allTokens: 420,
    token: 120,
  });
  score += scoreTextField(page.excerpt, tokens, normalizedQuery, {
    phrase: 180,
    allTokens: 80,
    token: 18,
  });
  score += scoreTextField((page.tags ?? []).join(" "), tokens, normalizedQuery, {
    phrase: 120,
    allTokens: 60,
    token: 20,
  });
  score += scoreTextField(getOutgoingTitles(page, pagesById), tokens, normalizedQuery, {
    phrase: 150,
    allTokens: 70,
    token: 18,
  });
  score += scoreTextField(getBacklinkTitles(page, pagesById), tokens, normalizedQuery, {
    phrase: 150,
    allTokens: 70,
    token: 18,
  });
  score += scoreTextField(getReferencedSourceTitles(page), tokens, normalizedQuery, {
    phrase: 210,
    allTokens: 110,
    token: 28,
  });
  score += scoreTextField(getSourceLinkHrefs(page), tokens, normalizedQuery, {
    phrase: 90,
    allTokens: 35,
    token: 8,
  });
  score += scoreTextField(getSourceReferenceContext(page), tokens, normalizedQuery, {
    phrase: 120,
    allTokens: 50,
    token: 14,
  });

  // Body prose is the broadest signal, so it ranks below every structured field.
  score += scoreTextField(getPageBodyText(page), tokens, normalizedQuery, {
    phrase: 60,
    allTokens: 24,
    token: 6,
  });

  if (page.type === "summary") {
    score -= 80;
  } else if (page.type === "meetup") {
    score -= 25;
  }

  return score;
}

export function buildPageSearchHaystack(page, pagesById) {
  return getPageSearchHaystack(page, pagesById);
}

const MIN_FUZZY_LENGTH = 5;
const WORD_PATTERN = /[\p{L}\p{N}]+/gu;

/** True when a and b differ by at most one insertion, deletion, or substitution. */
export function isWithinOneEdit(a, b) {
  if (a === b) {
    return true;
  }
  const diff = a.length - b.length;
  if (diff > 1 || diff < -1) {
    return false;
  }

  let i = 0;
  let j = 0;
  let edits = 0;

  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i += 1;
      j += 1;
      continue;
    }
    edits += 1;
    if (edits > 1) {
      return false;
    }
    if (a.length > b.length) {
      i += 1;
    } else if (a.length < b.length) {
      j += 1;
    } else {
      i += 1;
      j += 1;
    }
  }

  return edits + (a.length - i) + (b.length - j) <= 1;
}

/**
 * Typo tolerance for long tokens: the word is one edit away from the token, or
 * its leading letters are (so "anthropc" still finds "anthropic" and "claud"
 * style prefixes survive one slip). Short tokens never match fuzzily.
 */
export function fuzzyWordMatches(token, word) {
  if (token.length < MIN_FUZZY_LENGTH || !word) {
    return false;
  }
  if (isWithinOneEdit(token, word)) {
    return true;
  }
  if (word.length <= token.length - 1) {
    return false;
  }
  for (const length of [token.length, token.length + 1, token.length - 1]) {
    if (word.length > length && isWithinOneEdit(token, word.slice(0, length))) {
      return true;
    }
  }
  return false;
}

function getWords(text) {
  return text.match(WORD_PATTERN) ?? [];
}

export function matchesPageSearch(page, normalizedQuery, pagesById, { fuzzy = false } = {}) {
  if (!normalizedQuery) {
    return true;
  }

  const haystack = getPageSearchHaystack(page, pagesById);
  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
  let vocabulary = null;

  return tokens.every((token) => {
    if (haystack.includes(token)) {
      return true;
    }
    if (!fuzzy || token.length < MIN_FUZZY_LENGTH) {
      return false;
    }
    vocabulary ??= new Set(getWords(haystack));
    for (const word of vocabulary) {
      if (fuzzyWordMatches(token, word)) {
        return true;
      }
    }
    return false;
  });
}

function scoreFuzzyTitle(page, tokens) {
  const words = getWords(normalizeSearch(page.title));
  return tokens.reduce(
    (total, token) => total + (words.some((word) => fuzzyWordMatches(token, word)) ? 200 : 0),
    0,
  );
}

/**
 * Substring AND search over every page field. When nothing matches exactly it
 * retries once with typo tolerance, so precision is untouched for good queries.
 * @returns {{ pages: object[], fuzzy: boolean }}
 */
export function searchPages(pages, query, pagesById) {
  const normalized = normalizeSearch(query);

  if (!normalized) {
    return { pages, fuzzy: false };
  }

  const rank = (fuzzy) => {
    const tokens = getSearchTokens(normalized);
    return pages
      .filter((page) => matchesPageSearch(page, normalized, pagesById, { fuzzy }))
      .map((page, index) => ({
        page,
        index,
        score:
          scorePageSearch(page, normalized, pagesById) + (fuzzy ? scoreFuzzyTitle(page, tokens) : 0),
      }))
      .sort((a, b) => b.score - a.score || a.index - b.index)
      .map(({ page }) => page);
  };

  const exact = rank(false);

  if (exact.length > 0 || !getSearchTokens(normalized).some((token) => token.length >= MIN_FUZZY_LENGTH)) {
    return { pages: exact, fuzzy: false };
  }

  const close = rank(true);
  return { pages: close, fuzzy: close.length > 0 };
}

export function filterPagesByQuery(pages, query, pagesById) {
  return searchPages(pages, query, pagesById).pages;
}

function mergeRanges(ranges) {
  const sorted = ranges.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  const merged = [];
  for (const range of sorted) {
    const last = merged.at(-1);
    if (last && range[0] <= last[1]) {
      last[1] = Math.max(last[1], range[1]);
    } else {
      merged.push([...range]);
    }
  }
  return merged;
}

/**
 * Splits text into plain and matched runs for highlighting. Literal token
 * matches win; only when none exist do typo-tolerant word matches light up.
 * @returns {Array<{ text: string, match: boolean }>}
 */
export function getHighlightSegments(text, query) {
  const value = String(text ?? "");
  const tokens = getSearchTokens(normalizeSearch(query));
  const lower = value.toLowerCase();

  if (!value || tokens.length === 0 || lower.length !== value.length) {
    return [{ text: value, match: false }];
  }

  let ranges = [];
  for (const token of tokens) {
    let from = lower.indexOf(token);
    while (from !== -1) {
      ranges.push([from, from + token.length]);
      from = lower.indexOf(token, from + token.length);
    }
  }

  if (ranges.length === 0) {
    for (const match of lower.matchAll(WORD_PATTERN)) {
      if (tokens.some((token) => fuzzyWordMatches(token, match[0]))) {
        ranges.push([match.index, match.index + match[0].length]);
      }
    }
  }

  if (ranges.length === 0) {
    return [{ text: value, match: false }];
  }

  ranges = mergeRanges(ranges);
  const segments = [];
  let cursor = 0;
  for (const [start, end] of ranges) {
    if (start > cursor) {
      segments.push({ text: value.slice(cursor, start), match: false });
    }
    segments.push({ text: value.slice(start, end), match: true });
    cursor = end;
  }
  if (cursor < value.length) {
    segments.push({ text: value.slice(cursor), match: false });
  }
  return segments;
}

/**
 * A short highlighted excerpt of the article body around the first match, or
 * null when the body has no match or the title already contains every term.
 */
export function getBodySnippet(page, query, { radius = 56 } = {}) {
  const tokens = getSearchTokens(normalizeSearch(query));
  const entry = getBodyEntry(page);

  if (!entry || tokens.length === 0) {
    return null;
  }

  const title = normalizeSearch(page.title);
  if (tokens.every((token) => title.includes(token))) {
    return null;
  }

  const { plain, lower } = entry;
  let index = -1;
  let length = 0;

  for (const token of tokens) {
    const at = lower.indexOf(token);
    if (at !== -1 && (index === -1 || at < index)) {
      index = at;
      length = token.length;
    }
  }

  if (index === -1) {
    for (const match of lower.matchAll(WORD_PATTERN)) {
      if (tokens.some((token) => fuzzyWordMatches(token, match[0]))) {
        index = match.index;
        length = match[0].length;
        break;
      }
    }
  }

  if (index === -1) {
    return null;
  }

  let start = Math.max(0, index - radius);
  let end = Math.min(plain.length, index + length + radius);
  if (start > 0) {
    const space = plain.indexOf(" ", start);
    start = space !== -1 && space < index ? space + 1 : start;
  }
  if (end < plain.length) {
    const space = plain.lastIndexOf(" ", end);
    end = space > index + length ? space : end;
  }

  const body = plain.slice(start, end);
  const text = `${start > 0 ? "…" : ""}${body}${end < plain.length ? "…" : ""}`;
  return getHighlightSegments(text, query);
}
