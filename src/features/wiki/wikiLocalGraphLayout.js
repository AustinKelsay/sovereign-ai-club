import {
  forceCollide,
  forceLink,
  forceManyBody,
  forceSimulation,
  forceX,
  forceY,
} from "d3-force-3d";
import { LOCAL_GRAPH_HEIGHT, LOCAL_GRAPH_WIDTH } from "./wikiLocalGraph.js";

const EDGE_PAD = 14;

/**
 * Synchronously pre-settles a force layout for a local graph model.
 * The center is pinned in the middle; `pinned` nodes keep user-chosen coordinates.
 * `init` supplies warm-start positions (id -> {x, y}) so persisting nodes stay put.
 *
 * @returns {Map<string, {x: number, y: number}>}
 */
export function layoutLocalGraph(
  model,
  {
    width = LOCAL_GRAPH_WIDTH,
    height = LOCAL_GRAPH_HEIGHT,
    init = new Map(),
    pinned = new Map(),
    ticks = 160,
    alpha = 1,
  } = {},
) {
  const cx = width / 2;
  const cy = height / 2;
  const positions = new Map();
  if (!model?.center) return positions;

  const simNodes = model.nodes.map((node, index) => {
    const own = init.get(node.id);
    const parent = own ? null : init.get(node.spawnFrom ?? node.parentId);
    const angle = index * 2.399963; // golden angle: deterministic, even spread
    const spread = 18 + 14 * Math.sqrt(index);
    let seed;
    if (own) seed = { x: own.x, y: own.y };
    else if (parent) seed = { x: parent.x + Math.cos(angle) * 5, y: parent.y + Math.sin(angle) * 5 };
    else seed = { x: cx + Math.cos(angle) * spread, y: cy + Math.sin(angle) * spread };

    const entry = {
      id: node.id,
      x: seed.x,
      y: seed.y,
      radius: node.radius,
      labelled: node.rank >= 0 && node.rank < 8,
      role: node.role,
      relevance: node.relevance ?? 0,
    };
    if (node.id === model.centerId) {
      entry.fx = cx;
      entry.fy = cy;
    }
    const pin = pinned.get(node.id);
    if (pin && node.id !== model.centerId) {
      entry.fx = pin.x;
      entry.fy = pin.y;
    }
    return entry;
  });

  const idSet = new Set(simNodes.map((node) => node.id));
  const simLinks = model.edges
    .filter((edge) => idSet.has(edge.source) && idSet.has(edge.target))
    .map((edge) => ({ source: edge.source, target: edge.target, incident: edge.incident }));

  const byId = new Map(simNodes.map((node) => [node.id, node]));
  const labelAllowance = (node) => (node.role === "center" ? 16 : node.labelled ? 13 : 5);
  const resolve = (endpoint) => (typeof endpoint === "object" ? endpoint : byId.get(endpoint));

  const simulation = forceSimulation(simNodes).numDimensions(2).alphaDecay(0).velocityDecay(0.42).stop();

  simulation
    .force(
      "link",
      forceLink(simLinks)
        .id((node) => node.id)
        .distance((link) => {
          if (!link.incident) return 46;
          const source = resolve(link.source);
          const target = resolve(link.target);
          const other = source.id === model.centerId ? target : source;
          if (other.role === "hop2") return 34;
          return 50 + (1 - other.relevance) * 34;
        })
        .strength((link) => (link.incident ? 0.55 : 0.07)),
    )
    .force("charge", forceManyBody().strength(-95).distanceMax(170))
    .force("collide", forceCollide((node) => node.radius + labelAllowance(node)).strength(0.9).iterations(2))
    .force("x", forceX(cx).strength(0.035))
    .force("y", forceY(cy).strength(0.045));

  const clamp = () => {
    for (const node of simNodes) {
      if (node.fx !== undefined && node.fx !== null) continue;
      node.x = Math.min(width - EDGE_PAD - 18, Math.max(EDGE_PAD + 18, node.x));
      node.y = Math.min(height - EDGE_PAD, Math.max(EDGE_PAD, node.y));
    }
  };

  // Cool alpha linearly so the layout converges instead of jittering.
  for (let step = 0; step < ticks; step += 1) {
    simulation.alpha(alpha * (1 - step / ticks) + 0.002);
    simulation.tick();
    clamp();
  }
  simulation.stop();

  for (const node of simNodes) {
    positions.set(node.id, { x: node.fx ?? node.x, y: node.fy ?? node.y });
  }
  return positions;
}
