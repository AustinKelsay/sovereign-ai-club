import { WIKI_GRAPH_TYPES } from "./wikiGraphTypes.js";

export const MAX_LOCAL_GRAPH_NEIGHBORS = 10;

const MEETUP_TITLE_PREFIX = /^sovereign ai club\s*[-–—]\s*/i;
const MONTH_SHORT = {
  january: "Jan",
  february: "Feb",
  march: "Mar",
  april: "Apr",
  may: "May",
  june: "Jun",
  july: "Jul",
  august: "Aug",
  september: "Sep",
  october: "Oct",
  november: "Nov",
  december: "Dec",
};

const TYPE_COLOR_MAP = new Map(
  WIKI_GRAPH_TYPES.map((entry) => [entry.type, entry.cssColor]),
);

const TYPE_PRIORITY = {
  comparison: 0,
  concept: 1,
  entity: 2,
  query: 3,
  meetup: 4,
  summary: 5,
};

export function getWikiTypeColor(type) {
  return TYPE_COLOR_MAP.get(type) ?? "var(--graph-node-default)";
}

/**
 * Formats a concise SVG node label so radial labels stay legible without colliding.
 * @param {string} title
 * @param {string} [type]
 * @param {number} [maxLength=18]
 */
export function formatLocalGraphLabel(title, type = "", maxLength = 18) {
  if (!title) return "";

  if (type === "meetup" || MEETUP_TITLE_PREFIX.test(title)) {
    const stripped = title.replace(MEETUP_TITLE_PREFIX, "").trim();
    const dateMatch = stripped.match(/^([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})$/);
    if (dateMatch) {
      const month = MONTH_SHORT[dateMatch[1].toLowerCase()] ?? dateMatch[1].slice(0, 3);
      return `${month} ${dateMatch[2]}`;
    }
    return stripped.length > maxLength ? `${stripped.slice(0, maxLength - 1)}…` : stripped;
  }

  return title.length > maxLength ? `${title.slice(0, maxLength - 1)}…` : title;
}

function getEndpointId(endpoint) {
  return typeof endpoint === "string" ? endpoint : endpoint?.id ?? "";
}

/**
 * Builds a deterministic 1-hop ego-graph layout around `centerPage`.
 * Selects up to `maxNeighbors` highest-signal neighbors with type diversity,
 * includes edges between visible neighbors, and computes radial SVG positions.
 */
export function buildLocalEgoGraph({
  graph,
  pagesById = {},
  centerPage,
  maxNeighbors = MAX_LOCAL_GRAPH_NEIGHBORS,
  width = 300,
  height = 206,
}) {
  if (!centerPage) {
    return {
      center: null,
      neighbors: [],
      edges: [],
      totalNeighborCount: 0,
    };
  }

  const centerId = centerPage.id;
  const cx = width / 2;
  const cy = height / 2;

  const degreeById = new Map();
  const directIds = new Set();

  for (const link of graph?.links ?? []) {
    const sourceId = getEndpointId(link.source);
    const targetId = getEndpointId(link.target);
    if (!sourceId || !targetId) continue;

    degreeById.set(sourceId, (degreeById.get(sourceId) ?? 0) + 1);
    degreeById.set(targetId, (degreeById.get(targetId) ?? 0) + 1);

    if (sourceId === centerId && targetId !== centerId) {
      directIds.add(targetId);
    } else if (targetId === centerId && sourceId !== centerId) {
      directIds.add(sourceId);
    }
  }

  // Fallback for pages not on the force graph (e.g. source records): use page links.
  if (directIds.size === 0) {
    for (const id of [...(centerPage.outgoingIds ?? []), ...(centerPage.backlinkIds ?? [])]) {
      if (id && id !== centerId && pagesById[id]) {
        directIds.add(id);
      }
    }
  }

  const candidates = [...directIds]
    .map((id) => pagesById[id])
    .filter(Boolean)
    .sort((a, b) => {
      const aDegree = degreeById.get(a.id) ?? (a.outgoingIds?.length ?? 0) + (a.backlinkIds?.length ?? 0);
      const bDegree = degreeById.get(b.id) ?? (b.outgoingIds?.length ?? 0) + (b.backlinkIds?.length ?? 0);
      const aPri = TYPE_PRIORITY[a.type] ?? 9;
      const bPri = TYPE_PRIORITY[b.type] ?? 9;
      // Keep non-meetup semantic links ahead of long meetup lists, then sort by degree.
      const aIsMeetup = a.type === "meetup" ? 1 : 0;
      const bIsMeetup = b.type === "meetup" ? 1 : 0;
      if (aIsMeetup !== bIsMeetup) return aIsMeetup - bIsMeetup;
      if (bDegree !== aDegree) return bDegree - aDegree;
      if (aPri !== bPri) return aPri - bPri;
      return a.title.localeCompare(b.title);
    });

  // Preserve at least 2 recent meetups when present so the ego-graph shows meetup anchors too.
  let picked = candidates.slice(0, maxNeighbors);
  if (candidates.length > maxNeighbors) {
    const meetups = candidates.filter((page) => page.type === "meetup");
    const nonMeetups = candidates.filter((page) => page.type !== "meetup");
    const reservedMeetups = Math.min(2, meetups.length);
    const nonMeetupCount = Math.min(maxNeighbors - reservedMeetups, nonMeetups.length);
    const remainingMeetups = maxNeighbors - nonMeetupCount;
    picked = [
      ...nonMeetups.slice(0, nonMeetupCount),
      ...meetups.slice(0, remainingMeetups),
    ];
  }

  const count = picked.length;
  const rx = count <= 4 ? 92 : 108;
  const ry = count <= 4 ? 62 : 70;

  const neighbors = picked.map((page, index) => {
    const angle = -Math.PI / 2 + (index * Math.PI * 2) / Math.max(count, 1);
    const radialScale = count >= 8 && index % 2 === 1 ? 0.88 : 1;
    const x = Number((cx + Math.cos(angle) * rx * radialScale).toFixed(1));
    const y = Number((cy + Math.sin(angle) * ry * radialScale).toFixed(1));
    const labelOffsetY = y < cy - 22 ? -10 : 14;

    return {
      id: page.id,
      title: page.title,
      shortLabel: formatLocalGraphLabel(page.title, page.type, 16),
      type: page.type,
      color: getWikiTypeColor(page.type),
      x,
      y,
      labelOffsetY,
    };
  });

  const coordsById = new Map([[centerId, { x: cx, y: cy }]]);
  for (const node of neighbors) {
    coordsById.set(node.id, { x: node.x, y: node.y });
  }

  const edges = [];
  const edgeKeys = new Set();

  for (const node of neighbors) {
    const key = [centerId, node.id].sort().join("::");
    edgeKeys.add(key);
    edges.push({
      id: key,
      sourceId: centerId,
      targetId: node.id,
      x1: cx,
      y1: cy,
      x2: node.x,
      y2: node.y,
      primary: true,
    });
  }

  // Secondary edges between visible neighbors reveal local triangles/clusters.
  for (const link of graph?.links ?? []) {
    const sourceId = getEndpointId(link.source);
    const targetId = getEndpointId(link.target);
    if (
      sourceId === centerId ||
      targetId === centerId ||
      !coordsById.has(sourceId) ||
      !coordsById.has(targetId)
    ) {
      continue;
    }
    const key = [sourceId, targetId].sort().join("::");
    if (edgeKeys.has(key)) continue;
    edgeKeys.add(key);
    const from = coordsById.get(sourceId);
    const to = coordsById.get(targetId);
    edges.push({
      id: key,
      sourceId,
      targetId,
      x1: from.x,
      y1: from.y,
      x2: to.x,
      y2: to.y,
      primary: false,
    });
  }

  return {
    center: {
      id: centerId,
      title: centerPage.title,
      shortLabel: formatLocalGraphLabel(centerPage.title, centerPage.type, 20),
      type: centerPage.type,
      color: getWikiTypeColor(centerPage.type),
      x: cx,
      y: cy,
    },
    neighbors,
    edges,
    totalNeighborCount: candidates.length,
  };
}
