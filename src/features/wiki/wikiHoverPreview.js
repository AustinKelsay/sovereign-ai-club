import { stripWikiMarkdown } from "./wikiBacklinks.js";
import { getTopicIndex } from "./wikiTimeline.js";

const EXCERPT_LIMIT = 200;

/** Truncates at a word boundary, adding an ellipsis when text was cut. */
export function truncateExcerpt(text, limit = EXCERPT_LIMIT) {
  const clean = stripWikiMarkdown(text).replace(/\s+/g, " ");
  if (clean.length <= limit) {
    return clean;
  }

  const cut = clean.slice(0, limit);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > limit * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:.-]+$/, "")}…`;
}

/**
 * Data for the hover card: title, type, ~200 char excerpt, and link / Meetup counts.
 * Returns null when the page does not exist.
 * @param {object} manifest
 * @param {string} pageId
 */
export function buildPreviewData(manifest, pageId) {
  const page = manifest?.pagesById?.[pageId];
  if (!page) {
    return null;
  }

  const meetupIds = new Set(
    (getTopicIndex(manifest).byWikiId.get(pageId) ?? []).map((topic) => topic.meetupId),
  );
  if (meetupIds.size === 0) {
    for (const id of page.backlinkIds ?? []) {
      if (manifest.pagesById[id]?.type === "meetup") meetupIds.add(id);
    }
  }

  return {
    id: page.id,
    title: page.title,
    type: page.type,
    excerpt: truncateExcerpt(page.excerpt ?? ""),
    linksOut: (page.outgoingIds ?? []).length,
    linksIn: (page.backlinkIds ?? []).length,
    meetups: page.type === "meetup" ? 0 : meetupIds.size,
  };
}

/**
 * Places a popover under (or, if it does not fit, over) its anchor and clamps it inside
 * the viewport.
 * @param {{ left: number, right: number, top: number, bottom: number }} anchor
 * @param {{ width: number, height: number }} size
 * @param {{ width: number, height: number }} viewport
 */
export function computePopoverPosition(anchor, size, viewport, { gap = 8, margin = 8 } = {}) {
  const spaceBelow = viewport.height - anchor.bottom - gap - margin;
  const spaceAbove = anchor.top - gap - margin;
  const placement = spaceBelow >= size.height || spaceBelow >= spaceAbove ? "below" : "above";

  const rawTop = placement === "below" ? anchor.bottom + gap : anchor.top - gap - size.height;
  const top = Math.max(margin, Math.min(rawTop, viewport.height - size.height - margin));
  const maxLeft = Math.max(margin, viewport.width - size.width - margin);
  const left = Math.max(margin, Math.min(anchor.left, maxLeft));

  return { left, top, placement };
}
