/**
 * Topic descriptions are a list of short points (rendered as bullets).
 * Legacy entries may still hold one string; both shapes are accepted.
 */

/**
 * Normalizes a Topic description into trimmed, non-empty points.
 * @param {string | string[] | null | undefined} description
 * @returns {string[]}
 */
export function getDescriptionPoints(description) {
  const points = Array.isArray(description) ? description : [description];
  return points
    .filter((point) => typeof point === "string")
    .map((point) => point.trim())
    .filter(Boolean);
}

/**
 * Flattens a Topic description into one line of prose (search, meta tags, Markdown fallbacks).
 * @param {string | string[] | null | undefined} description
 * @returns {string}
 */
export function getDescriptionText(description) {
  return getDescriptionPoints(description).join(" ");
}
