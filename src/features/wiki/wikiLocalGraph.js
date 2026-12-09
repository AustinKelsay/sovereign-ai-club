import { WIKI_GRAPH_TYPES } from "./wikiGraphTypes.js";

/** Logical SVG coordinate space shared by the model, layout, and renderer. */
export const LOCAL_GRAPH_WIDTH = 320;
export const LOCAL_GRAPH_HEIGHT = 300;

export const MAX_LOCAL_GRAPH_NEIGHBORS = 16;
export const MAX_LOCAL_GRAPH_NODES_DEPTH_2 = 40;
export const MAX_EXPANDED_MEETUPS = 12;
export const HUB_DEGREE_LIMIT = 60;
export const MEETUP_GROUP_ID = "__meetups__";

export const DEFAULT_LOCAL_GRAPH_SETTINGS = Object.freeze({
  depth: 1,
  linkKind: "all",
  direction: "both",
  neighborLinks: true,
});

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
const MONTH_INDEX = Object.fromEntries(
  Object.keys(MONTH_SHORT).map((name, index) => [name, index]),
);

const TYPE_COLOR_MAP = new Map(
  WIKI_GRAPH_TYPES.map((entry) => [entry.type, entry.cssColor]),
);

export function getWikiTypeColor(type) {
  return TYPE_COLOR_MAP.get(type) ?? "var(--graph-node-default)";
}

/**
 * Formats a concise SVG node label so labels stay legible without colliding.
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

/** Parses "Sovereign AI Club - December 9, 2026" into a sortable timestamp (0 when unknown). */
export function getMeetupTime(page) {
  const stripped = String(page?.title ?? "").replace(MEETUP_TITLE_PREFIX, "").trim();
  const match = stripped.match(/^([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})$/);
  if (match) {
    const month = MONTH_INDEX[match[1].toLowerCase()];
    if (month !== undefined) return Date.UTC(Number(match[3]), month, Number(match[2]));
  }
  const fallback = Date.parse(page?.updated ?? page?.created ?? "");
  return Number.isFinite(fallback) ? fallback : 0;
}

export function sanitizeLocalGraphSettings(raw) {
  const value = raw && typeof raw === "object" ? raw : {};
  return {
    depth: value.depth === 2 ? 2 : 1,
    linkKind: ["all", "wiki", "topic"].includes(value.linkKind) ? value.linkKind : "all",
    direction: ["both", "out", "in"].includes(value.direction) ? value.direction : "both",
    neighborLinks: value.neighborLinks !== false,
  };
}

function getEndpointId(endpoint) {
  return typeof endpoint === "string" ? endpoint : endpoint?.id ?? "";
}

const adjacencyCache = new WeakMap();

/**
 * Directed adjacency with link kinds, cached per graph object.
 * `out`/`in` map id -> Map(otherId -> kind); `und` maps id -> Set of undirected neighbors.
 */
export function getAdjacency(graph) {
  if (!graph || typeof graph !== "object") return createAdjacency([]);
  let cached = adjacencyCache.get(graph);
  if (!cached || cached.linkCount !== (graph.links?.length ?? 0)) {
    cached = createAdjacency(graph.links ?? []);
    adjacencyCache.set(graph, cached);
  }
  return cached;
}

function createAdjacency(links) {
  const out = new Map();
  const into = new Map();
  const und = new Map();
  const ensure = (map, id, factory) => {
    let value = map.get(id);
    if (!value) {
      value = factory();
      map.set(id, value);
    }
    return value;
  };

  for (const link of links) {
    const source = getEndpointId(link.source);
    const target = getEndpointId(link.target);
    if (!source || !target || source === target) continue;
    const kind = link.kind === "topic" ? "topic" : "wiki";
    ensure(out, source, () => new Map()).set(target, kind);
    ensure(into, target, () => new Map()).set(source, kind);
    ensure(und, source, () => new Set()).add(target);
    ensure(und, target, () => new Set()).add(source);
  }
  return { out, in: into, und, linkCount: links.length };
}

function getDegree(adjacency, id) {
  return adjacency.und.get(id)?.size ?? 0;
}

/** Outgoing/incoming links for a page, falling back to page fields for pages off the force graph. */
function getLinksOf(adjacency, pagesById, page) {
  const id = page.id;
  const graphOut = adjacency.out.get(id);
  const graphIn = adjacency.in.get(id);
  if ((graphOut && graphOut.size) || (graphIn && graphIn.size)) {
    return { out: graphOut ?? new Map(), in: graphIn ?? new Map() };
  }
  const out = new Map();
  const into = new Map();
  for (const target of page.outgoingIds ?? []) {
    if (target && target !== id && pagesById[target]) out.set(target, "wiki");
  }
  for (const source of page.backlinkIds ?? []) {
    if (source && source !== id && pagesById[source]) into.set(source, "wiki");
  }
  return { out, in: into };
}

function directedFlags(links, otherId, settings, applyDirection) {
  const outKind = links.out.get(otherId);
  const inKind = links.in.get(otherId);
  const kindOk = (kind) => settings.linkKind === "all" || settings.linkKind === kind;
  const hasOut = Boolean(outKind) && kindOk(outKind) && (!applyDirection || settings.direction !== "in");
  const hasIn = Boolean(inKind) && kindOk(inKind) && (!applyDirection || settings.direction !== "out");
  const kinds = [hasOut ? outKind : null, hasIn ? inKind : null].filter(Boolean);
  const kind = kinds.includes("wiki") ? "wiki" : kinds[0] ?? null;
  return { hasOut, hasIn, kind };
}

/**
 * Relevance of `candidateId` to `anchorId`: Adamic-Adar shared-neighbor evidence (hubs damped),
 * plus bonuses for wiki-kind links and reciprocal links. Deterministic and pure.
 */
export function scoreNeighbor(adjacency, anchorId, candidateId, { reciprocal, wiki, recency = 0 } = {}) {
  const anchorSet = adjacency.und.get(anchorId);
  const candidateSet = adjacency.und.get(candidateId);
  let adamicAdar = 0;
  if (anchorSet && candidateSet) {
    const [small, large] =
      anchorSet.size <= candidateSet.size ? [anchorSet, candidateSet] : [candidateSet, anchorSet];
    for (const shared of small) {
      if (shared !== anchorId && shared !== candidateId && large.has(shared)) {
        adamicAdar += 1 / Math.log(getDegree(adjacency, shared) + 2);
      }
    }
  }
  return adamicAdar + (wiki ? 0.6 : 0) + (reciprocal ? 1.2 : 0) + 0.5 * recency;
}

function compareScored(a, b) {
  if (b.score !== a.score) return b.score - a.score;
  const byTitle = String(a.page.title).localeCompare(String(b.page.title));
  return byTitle !== 0 ? byTitle : String(a.page.id).localeCompare(String(b.page.id));
}

/** Recency in [0,1] for meetups: newest = 1, oldest = 0. Non-meetups are absent. */
function assignRecency(pages) {
  const meetups = pages.filter((page) => page.type === "meetup");
  const times = meetups.map(getMeetupTime);
  const min = Math.min(...times);
  const max = Math.max(...times);
  const recency = new Map();
  meetups.forEach((page, index) => {
    recency.set(page.id, max > min ? (times[index] - min) / (max - min) : 0.5);
  });
  return recency;
}

/**
 * Ranks the direct neighbors of `centerPage` honoring link-kind and direction filters.
 * @returns {{ ranked: Array<{page, score, reciprocal, hasOut, hasIn, kind}>, centerLinks, adjacency }}
 */
export function rankLocalNeighbors({
  graph,
  pagesById = {},
  centerPage,
  settings = DEFAULT_LOCAL_GRAPH_SETTINGS,
}) {
  const adjacency = getAdjacency(graph);
  const centerLinks = getLinksOf(adjacency, pagesById, centerPage);
  const ids = new Set([...centerLinks.out.keys(), ...centerLinks.in.keys()]);
  ids.delete(centerPage.id);

  const pages = [...ids].map((id) => pagesById[id]).filter(Boolean);
  const recency = assignRecency(pages);

  const ranked = [];
  for (const page of pages) {
    const flags = directedFlags(centerLinks, page.id, settings, true);
    if (!flags.hasOut && !flags.hasIn) continue;
    const reciprocal = flags.hasOut && flags.hasIn;
    const score = scoreNeighbor(adjacency, centerPage.id, page.id, {
      reciprocal,
      wiki: flags.kind === "wiki",
      recency: recency.get(page.id) ?? 0,
    });
    ranked.push({ page, score, reciprocal, ...flags });
  }
  ranked.sort(compareScored);
  return { ranked, centerLinks, adjacency };
}

function nodeRadius(relevance, role) {
  if (role === "center") return 10;
  if (role === "group") return 9;
  if (role === "hop2") return 3.8 + 2 * relevance;
  return 4.8 + 4.4 * relevance;
}

/**
 * Builds the renderable local-graph model (nodes, edges, honest counts). No coordinates.
 */
export function buildLocalGraphModel({
  graph,
  pagesById = {},
  centerPage,
  settings: rawSettings = DEFAULT_LOCAL_GRAPH_SETTINGS,
  meetupsExpanded = false,
}) {
  const settings = sanitizeLocalGraphSettings(rawSettings);
  if (!centerPage) {
    return {
      key: "empty",
      centerId: null,
      settings,
      center: null,
      nodes: [],
      edges: [],
      meetupCount: 0,
      meetupsExpanded,
      counts: { total: 0, shown: 0, meetupsGrouped: 0, hop2: 0, hidden: 0 },
    };
  }

  const { ranked, adjacency, centerLinks } = rankLocalNeighbors({
    graph,
    pagesById,
    centerPage,
    settings,
  });
  const centerIsMeetup = centerPage.type === "meetup";
  const meetupEntries = centerIsMeetup ? [] : ranked.filter((entry) => entry.page.type === "meetup");
  const solidEntries = centerIsMeetup ? ranked : ranked.filter((entry) => entry.page.type !== "meetup");

  const picked = solidEntries.slice(0, MAX_LOCAL_GRAPH_NEIGHBORS);
  let expandedMeetups = [];
  if (meetupsExpanded && meetupEntries.length) {
    expandedMeetups = [...meetupEntries]
      .sort((a, b) => getMeetupTime(b.page) - getMeetupTime(a.page))
      .slice(0, MAX_EXPANDED_MEETUPS)
      .sort((a, b) => getMeetupTime(a.page) - getMeetupTime(b.page));
  }

  const maxScore = Math.max(1e-6, ...ranked.map((entry) => entry.score));
  const centerNode = {
    id: centerPage.id,
    title: centerPage.title,
    type: centerPage.type,
    role: "center",
    label: formatLocalGraphLabel(centerPage.title, centerPage.type, 20),
    color: getWikiTypeColor(centerPage.type),
    radius: nodeRadius(1, "center"),
    relevance: 1,
    rank: -1,
    hop: 0,
  };

  const nodes = [centerNode];
  const nodeById = new Map([[centerNode.id, centerNode]]);
  const addNode = (node) => {
    nodes.push(node);
    nodeById.set(node.id, node);
  };

  picked.forEach((entry, index) => {
    const relevance = entry.score / maxScore;
    addNode({
      id: entry.page.id,
      title: entry.page.title,
      type: entry.page.type,
      role: "neighbor",
      label: formatLocalGraphLabel(entry.page.title, entry.page.type, 18),
      color: getWikiTypeColor(entry.page.type),
      radius: nodeRadius(relevance, "neighbor"),
      relevance,
      rank: index,
      hop: 1,
      linkKind: entry.kind,
      reciprocal: entry.reciprocal,
      hasOut: entry.hasOut,
      hasIn: entry.hasIn,
    });
  });

  let groupNode = null;
  if (meetupEntries.length && !meetupsExpanded) {
    groupNode = {
      id: MEETUP_GROUP_ID,
      title: `${meetupEntries.length} ${meetupEntries.length === 1 ? "Meetup" : "Meetups"}`,
      type: "meetup",
      role: "group",
      label: `${meetupEntries.length} ${meetupEntries.length === 1 ? "Meetup" : "Meetups"}`,
      color: getWikiTypeColor("meetup"),
      radius: nodeRadius(1, "group"),
      relevance: 0.6,
      rank: 0,
      hop: 1,
      memberIds: meetupEntries.map((entry) => entry.page.id),
      hasOut: meetupEntries.some((entry) => entry.hasOut),
      hasIn: meetupEntries.some((entry) => entry.hasIn),
      linkKind: meetupEntries.some((entry) => entry.kind === "wiki") ? "wiki" : "topic",
    };
    addNode(groupNode);
  }
  expandedMeetups.forEach((entry, index) => {
    addNode({
      id: entry.page.id,
      title: entry.page.title,
      type: "meetup",
      role: "meetup",
      label: formatLocalGraphLabel(entry.page.title, "meetup", 12),
      color: getWikiTypeColor("meetup"),
      radius: 4.2 + 1.6 * (entry.score / maxScore),
      relevance: entry.score / maxScore,
      rank: 40 + index,
      hop: 1,
      spawnFrom: MEETUP_GROUP_ID,
      linkKind: entry.kind,
      reciprocal: entry.reciprocal,
      hasOut: entry.hasOut,
      hasIn: entry.hasIn,
    });
  });

  // Depth 2: top neighbors of non-hub 1-hop entities, round-robin, capped overall.
  let hop2Count = 0;
  if (settings.depth === 2) {
    const budget = MAX_LOCAL_GRAPH_NODES_DEPTH_2 - nodes.length;
    const perParent = new Map();
    // Every eligible direct neighbor (drawn or capped out) stays out of the depth-2 pool.
    const directIds = new Set(ranked.map((entry) => entry.page.id));
    const seeds = picked.filter((entry) => getDegree(adjacency, entry.page.id) <= HUB_DEGREE_LIMIT);
    const queues = seeds.map((entry) => {
      const parentLinks = getLinksOf(adjacency, pagesById, entry.page);
      const candidates = [];
      for (const otherId of new Set([...parentLinks.out.keys(), ...parentLinks.in.keys()])) {
        if (nodeById.has(otherId) || directIds.has(otherId) || otherId === centerPage.id) continue;
        const other = pagesById[otherId];
        if (!other || other.type === "meetup") continue;
        const flags = directedFlags(parentLinks, otherId, settings, false);
        if (!flags.kind) continue;
        candidates.push({
          page: other,
          parent: entry.page.id,
          kind: flags.kind,
          score: scoreNeighbor(adjacency, entry.page.id, otherId, {
            reciprocal: flags.hasOut && flags.hasIn,
            wiki: flags.kind === "wiki",
          }),
        });
      }
      candidates.sort(compareScored);
      return candidates;
    });
    const cursors = queues.map(() => 0);
    let added = 0;
    let progressed = true;
    while (added < budget && progressed) {
      progressed = false;
      for (let q = 0; q < queues.length && added < budget; q += 1) {
        while (cursors[q] < queues[q].length && nodeById.has(queues[q][cursors[q]].page.id)) {
          cursors[q] += 1;
        }
        const candidate = queues[q][cursors[q]];
        if (!candidate) continue;
        if ((perParent.get(candidate.parent) ?? 0) >= 3) continue;
        cursors[q] += 1;
        perParent.set(candidate.parent, (perParent.get(candidate.parent) ?? 0) + 1);
        added += 1;
        hop2Count += 1;
        progressed = true;
        const relevance = Math.min(1, candidate.score / 3);
        addNode({
          id: candidate.page.id,
          title: candidate.page.title,
          type: candidate.page.type,
          role: "hop2",
          label: formatLocalGraphLabel(candidate.page.title, candidate.page.type, 20),
          color: getWikiTypeColor(candidate.page.type),
          radius: nodeRadius(relevance, "hop2"),
          relevance: relevance * 0.5,
          rank: 100 + hop2Count,
          hop: 2,
          parentId: candidate.parent,
          linkKind: candidate.kind,
        });
      }
    }
  }

  // Edges: every link among visible nodes. Center-incident edges honor the direction filter.
  const edges = [];
  const linkCache = new Map();
  const linksFor = (id) => {
    if (id === centerPage.id) return centerLinks;
    if (!linkCache.has(id)) {
      const page = pagesById[id];
      linkCache.set(id, page ? getLinksOf(adjacency, pagesById, page) : { out: new Map(), in: new Map() });
    }
    return linkCache.get(id);
  };

  const pushEdge = (a, b, hasOut, hasIn, kind) => {
    // `hasOut` means a -> b. Source/target follow the link direction.
    const forward = hasOut || !hasIn;
    edges.push({
      id: [a, b].sort().join("::"),
      source: forward ? a : b,
      target: forward ? b : a,
      kind,
      direction: hasOut && hasIn ? "both" : "one",
      reciprocal: hasOut && hasIn,
      incident: a === centerPage.id || b === centerPage.id,
    });
  };

  if (groupNode) {
    pushEdge(centerPage.id, groupNode.id, groupNode.hasOut, groupNode.hasIn, groupNode.linkKind);
  }

  const plainNodes = nodes.filter((node) => node.role !== "group");
  for (let i = 0; i < plainNodes.length; i += 1) {
    for (let j = i + 1; j < plainNodes.length; j += 1) {
      const a = plainNodes[i];
      const b = plainNodes[j];
      let flags;
      if (a.id === centerPage.id) {
        flags = directedFlags(centerLinks, b.id, settings, true);
      } else if (b.id === centerPage.id) {
        flags = directedFlags(centerLinks, a.id, settings, true);
        flags = { hasOut: flags.hasIn, hasIn: flags.hasOut, kind: flags.kind };
      } else {
        flags = directedFlags(linksFor(a.id), b.id, settings, false);
      }
      if (!flags.hasOut && !flags.hasIn) continue;
      pushEdge(a.id, b.id, flags.hasOut, flags.hasIn, flags.kind);
    }
  }

  const total = ranked.length;
  const shown = picked.length + expandedMeetups.length;
  const meetupsGrouped = groupNode ? meetupEntries.length : 0;
  const key = [
    centerPage.id,
    settings.depth,
    settings.linkKind,
    settings.direction,
    meetupsExpanded ? "x" : "c",
  ].join("|");

  return {
    key,
    centerId: centerPage.id,
    settings,
    center: centerNode,
    nodes,
    edges,
    meetupCount: meetupEntries.length,
    meetupsExpanded,
    counts: {
      total,
      shown,
      meetupsGrouped,
      hop2: hop2Count,
      hidden: Math.max(0, total - shown - meetupsGrouped),
    },
  };
}

/**
 * Picks the node nearest to `fromId` in an arrow-key direction ("left" | "right" | "up" | "down").
 * Prefers close, well-aligned targets; ties break by id for determinism.
 */
export function findDirectionalNode(positions, fromId, direction) {
  const origin = positions.get(fromId);
  if (!origin) return null;
  const vector = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] }[direction];
  if (!vector) return null;
  let best = null;
  let bestCost = Infinity;
  for (const [id, point] of positions) {
    if (id === fromId) continue;
    const dx = point.x - origin.x;
    const dy = point.y - origin.y;
    const along = dx * vector[0] + dy * vector[1];
    if (along <= 0.001) continue;
    const across = Math.abs(dx * vector[1] - dy * vector[0]);
    const cost = Math.hypot(dx, dy) + across * 1.5;
    if (cost < bestCost || (cost === bestCost && best !== null && id < best)) {
      best = id;
      bestCost = cost;
    }
  }
  return best;
}

/**
 * Greedy label placement. Items are placed in priority order; each tries right, left, below, above
 * and is dropped if every slot collides with a placed label or a node dot. `forced` items fall back
 * to the below slot. Coordinates are in world units.
 * @param {Array<{id: string, x: number, y: number, r: number, text: string, forced?: boolean}>} items
 * @param {{ fontSize: number, charWidth?: number, bounds?: {x1:number,y1:number,x2:number,y2:number}, obstacles?: Array<{id: string, x: number, y: number, r: number}> }} options
 *   `obstacles` are all visible node dots to avoid (defaults to `items`), independent of which labels are candidates.
 * @returns {Map<string, {x: number, y: number, anchor: string}>}
 */
export function placeLabels(items, { fontSize, charWidth = 0.6, bounds = null, obstacles = items }) {
  const placed = [];
  const dots = obstacles.map((item) => ({
    id: item.id,
    x1: item.x - item.r,
    x2: item.x + item.r,
    y1: item.y - item.r,
    y2: item.y + item.r,
  }));
  const result = new Map();
  const overlaps = (a, b) => a.x1 < b.x2 && a.x2 > b.x1 && a.y1 < b.y2 && a.y2 > b.y1;
  const toBox = ([x, y, w, h]) => ({ x1: x, y1: y, x2: x + w, y2: y + h });

  for (const item of items) {
    const width = item.text.length * fontSize * charWidth;
    const height = fontSize;
    const gap = 2.5;
    const slots = [
      {
        x: item.x + item.r + gap,
        y: item.y + height * 0.32,
        anchor: "start",
        box: [item.x + item.r + gap, item.y - height / 2, width, height],
      },
      {
        x: item.x - item.r - gap,
        y: item.y + height * 0.32,
        anchor: "end",
        box: [item.x - item.r - gap - width, item.y - height / 2, width, height],
      },
      {
        x: item.x,
        y: item.y + item.r + gap + height * 0.85,
        anchor: "middle",
        box: [item.x - width / 2, item.y + item.r + gap, width, height],
      },
      {
        x: item.x,
        y: item.y - item.r - gap - height * 0.15,
        anchor: "middle",
        box: [item.x - width / 2, item.y - item.r - gap - height, width, height],
      },
    ];
    let chosen = null;
    for (const slot of slots) {
      const box = toBox(slot.box);
      const hitsLabel = placed.some((other) => overlaps(box, other));
      const hitsDot = dots.some((dot) => dot.id !== item.id && overlaps(box, dot));
      const outside =
        bounds && (box.x1 < bounds.x1 || box.x2 > bounds.x2 || box.y1 < bounds.y1 || box.y2 > bounds.y2);
      if (!hitsLabel && !hitsDot && !outside) {
        chosen = { slot, box };
        break;
      }
    }
    if (!chosen && item.forced) {
      chosen = { slot: slots[2], box: toBox(slots[2].box) };
    }
    if (!chosen) continue;
    placed.push(chosen.box);
    result.set(item.id, { x: chosen.slot.x, y: chosen.slot.y, anchor: chosen.slot.anchor });
  }
  return result;
}
