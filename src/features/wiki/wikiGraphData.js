/**
 * Pure data shaping for the Full Map: filtering by type / meetup mode / link kind /
 * orphans, stable node objects (so positions survive filter changes), adjacency,
 * search matching and tag groups.
 */
import { formatLocalGraphLabel } from "./wikiLocalGraph.js";

const endpointId = (endpoint) => (typeof endpoint === "object" && endpoint ? endpoint.id : endpoint);

/**
 * Decides whether a link survives the current link-kind and meetup settings.
 * @param {{ kind?: string }} link
 * @param {{ showWikiLinks: boolean, showTopicLinks: boolean, meetups: string }} settings
 */
export function isLinkKindVisible(link, settings) {
  if (link.kind === "topic") {
    return settings.showTopicLinks && settings.meetups !== "nodes";
  }
  return settings.showWikiLinks;
}

/**
 * Short on-canvas label (meetups collapse to "Dec 9").
 * @param {{ label?: string, type?: string }} node
 */
export function getNodeDisplayLabel(node) {
  return formatLocalGraphLabel(node.label ?? node.id ?? "", node.type ?? "", 30);
}

/**
 * Builds force-graph input from the manifest graph.
 * Node objects are reused through `nodeStore` so x/y/pin state survives refiltering.
 *
 * @param {{ graph: { nodes: object[], links: object[] }, visibleTypes: Set<string>, settings: object, nodeStore: Map<string, object> }} input
 * @returns {{ nodes: object[], links: object[], adjacency: Map<string, Set<string>> }}
 */
export function buildGraphModel({ graph, visibleTypes, settings, nodeStore }) {
  const eligible = new Map();
  for (const node of graph.nodes) {
    if (!visibleTypes.has(node.type)) continue;
    if (settings.meetups === "off" && node.type === "meetup") continue;
    eligible.set(node.id, node);
  }

  const keptLinks = [];
  const degree = new Map();
  for (const link of graph.links) {
    const sourceId = endpointId(link.source);
    const targetId = endpointId(link.target);
    if (!eligible.has(sourceId) || !eligible.has(targetId)) continue;
    if (!isLinkKindVisible(link, settings)) continue;
    keptLinks.push({ sourceId, targetId, kind: link.kind });
    degree.set(sourceId, (degree.get(sourceId) ?? 0) + 1);
    degree.set(targetId, (degree.get(targetId) ?? 0) + 1);
  }

  const nodes = [];
  for (const [id, source] of eligible) {
    const filteredDegree = degree.get(id) ?? 0;
    if (!settings.showOrphans && filteredDegree === 0) continue;

    let node = nodeStore.get(id);
    if (!node) {
      node = { ...source };
      nodeStore.set(id, node);
    }
    node.fdeg = filteredDegree;
    node.shortLabel = getNodeDisplayLabel(source);
    nodes.push(node);
  }

  const nodeIds = new Set(nodes.map((node) => node.id));
  const links = [];
  const adjacency = new Map(nodes.map((node) => [node.id, new Set()]));
  for (const { sourceId, targetId, kind } of keptLinks) {
    if (!nodeIds.has(sourceId) || !nodeIds.has(targetId)) continue;
    links.push({ source: sourceId, target: targetId, kind });
    adjacency.get(sourceId).add(targetId);
    adjacency.get(targetId).add(sourceId);
  }

  return { nodes, links, adjacency };
}

/**
 * Case-insensitive AND-match over label, id and tags.
 * @param {object[]} nodes
 * @param {string} query
 * @returns {Set<string>} Matching node ids (empty when the query is blank)
 */
export function matchNodes(nodes, query) {
  const terms = String(query ?? "")
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  const matches = new Set();
  if (terms.length === 0) return matches;

  for (const node of nodes) {
    const haystack = `${node.label ?? ""} ${node.id} ${(node.tags ?? []).join(" ")}`.toLowerCase();
    if (terms.every((term) => haystack.includes(term))) {
      matches.add(node.id);
    }
  }
  return matches;
}

const TAG_PALETTE = [
  "hsl(158 62% 58%)",
  "hsl(212 88% 70%)",
  "hsl(42 82% 62%)",
  "hsl(352 78% 70%)",
  "hsl(278 62% 72%)",
  "hsl(24 88% 66%)",
  "hsl(188 68% 58%)",
  "hsl(84 58% 60%)",
];

const GENERIC_TAGS = new Set(["meetup", "entity", "concept", "comparison", "query", "summary"]);

/**
 * Picks the most common non-generic tags and assigns each node its first matching one.
 * @param {object[]} nodes
 * @param {number} [limit]
 * @returns {{ groups: { tag: string, count: number, color: string }[], tagByNode: Map<string, string> }}
 */
export function buildTagGroups(nodes, limit = TAG_PALETTE.length) {
  const counts = new Map();
  for (const node of nodes) {
    for (const tag of new Set(node.tags ?? [])) {
      if (GENERIC_TAGS.has(tag)) continue;
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }

  const top = [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, Math.min(limit, TAG_PALETTE.length));
  const groups = top.map(([tag, count], index) => ({ tag, count, color: TAG_PALETTE[index] }));
  const rank = new Map(groups.map((group, index) => [group.tag, index]));

  const tagByNode = new Map();
  for (const node of nodes) {
    let best = null;
    for (const tag of node.tags ?? []) {
      if (rank.has(tag) && (best == null || rank.get(tag) < rank.get(best))) best = tag;
    }
    if (best) tagByNode.set(node.id, best);
  }

  return { groups, tagByNode };
}

/**
 * Convenience: ids of a node plus its neighbors.
 * @param {Map<string, Set<string>>} adjacency
 * @param {string | null} id
 */
export function getNeighborhoodIds(adjacency, id) {
  if (id == null || !adjacency.has(id)) return new Set();
  return new Set([id, ...adjacency.get(id)]);
}
