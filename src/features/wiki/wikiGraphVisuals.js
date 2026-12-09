/**
 * Canvas styling for the Full Map: palette resolution, node / link / label painting
 * and the hover tooltip. Colors are resolved once per theme into numeric channels so
 * the render loop never allocates color strings per node.
 */
import { formatRgba, resolveThemeColor, subscribeToThemeChange } from "./themeTokens.js";
import { WIKI_GRAPH_TYPES } from "./wikiGraphTypes.js";

export const DIM_NODE_ALPHA = 0.14;
export const IDLE_TOPIC_ALPHA_FACTOR = 0.4;
export const DIM_LINK_ALPHA_FACTOR = 0.5;
export const LABEL_FONT_PX = 11;
export const LABEL_FONT_FAMILY = '"Fira Code", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
export const MAX_LABEL_CHARS = 30;

const LINK_TOKENS = {
  topic: { idle: "--graph-topic-link", highlight: "--graph-topic-link-selected", dim: "--graph-topic-link-dim" },
  wiki: { idle: "--graph-wiki-link", highlight: "--graph-wiki-link-selected", dim: "--graph-wiki-link-dim" },
};

let paletteCache = null;
let paletteSubscribed = false;

function buildPalette() {
  const linkColors = {};
  for (const [kind, tokens] of Object.entries(LINK_TOKENS)) {
    const idle = resolveThemeColor(tokens.idle);
    const highlight = resolveThemeColor(tokens.highlight);
    const dim = resolveThemeColor(tokens.dim);
    const idleAlpha = kind === "topic" ? idle.a * IDLE_TOPIC_ALPHA_FACTOR : idle.a;
    linkColors[kind] = {
      idle: formatRgba(idle, idleAlpha),
      highlight: formatRgba(highlight, highlight.a),
      dim: formatRgba(dim, dim.a * DIM_LINK_ALPHA_FACTOR),
    };
  }

  return {
    types: Object.fromEntries(WIKI_GRAPH_TYPES.map(({ type, token }) => [type, resolveThemeColor(token)])),
    fallback: resolveThemeColor("--graph-node-default"),
    selected: resolveThemeColor("--graph-node-selected"),
    labelHalo: formatRgba(resolveThemeColor("--graph-label-bg"), 0.92),
    labelText: formatRgba(resolveThemeColor("--text"), 1),
    accent: resolveThemeColor("--accent"),
    accentRing: formatRgba(resolveThemeColor("--accent"), 0.95),
    selectedRing: formatRgba(resolveThemeColor("--graph-node-selected"), 0.9),
    links: linkColors,
  };
}

/**
 * Resolved color palette for the current theme (rebuilt after a theme change).
 * @returns {ReturnType<typeof buildPalette>}
 */
export function getGraphPalette() {
  if (!paletteSubscribed) {
    paletteSubscribed = true;
    subscribeToThemeChange(() => {
      paletteCache = null;
    });
  }
  if (!paletteCache) {
    paletteCache = buildPalette();
  }
  return paletteCache;
}

/** Test hook. */
export function resetGraphPalette() {
  paletteCache = null;
}

/**
 * Base node color as `{r,g,b}`: by tag group, otherwise by node type.
 * @param {{ type?: string, id: string }} node
 * @param {ReturnType<typeof getGraphPalette>} palette
 * @param {{ colorBy?: string, tagColors?: Map<string, {r:number,g:number,b:number}> }} [options] tagColors maps node id to a resolved tag color
 */
export function getNodeBaseColor(node, palette, options = {}) {
  if (options.colorBy === "tag") {
    const tagColor = options.tagColors?.get(node.id);
    if (tagColor) return tagColor;
    return palette.fallback;
  }
  return palette.types[node.type] ?? palette.fallback;
}

/**
 * Highlight state of a link relative to the active (hovered or focused) node.
 * @param {{ source: object | string, target: object | string }} link
 * @param {string | null} activeId
 * @returns {"idle" | "highlight" | "dim"}
 */
export function getLinkState(link, activeId) {
  if (activeId == null) return "idle";
  const sourceId = typeof link.source === "object" ? link.source.id : link.source;
  const targetId = typeof link.target === "object" ? link.target.id : link.target;
  return sourceId === activeId || targetId === activeId ? "highlight" : "dim";
}

/**
 * @param {{ kind?: string }} link
 * @param {"idle" | "highlight" | "dim"} state
 */
export function getLinkColor(link, state) {
  const colors = getGraphPalette().links;
  return (link.kind === "topic" ? colors.topic : colors.wiki)[state];
}

/**
 * @param {{ kind?: string }} link
 * @param {"idle" | "highlight" | "dim"} state
 * @param {number} thickness Slider multiplier
 */
export function getLinkWidth(link, state, thickness = 1) {
  const base = link.kind === "topic" ? 0.55 : 0.9;
  return base * thickness * (state === "highlight" ? 2.2 : 1);
}

/**
 * Whether directional particles run on a link: only highlighted, never under reduced motion.
 * @param {"idle" | "highlight" | "dim"} state
 */
export function getLinkParticleCount(state, { animate = true, reducedMotion = false } = {}) {
  return animate && !reducedMotion && state === "highlight" ? 2 : 0;
}

/**
 * Truncates on-canvas label text.
 * @param {string} value
 * @param {number} [maxLength]
 */
export function getTruncatedLabel(value, maxLength = MAX_LABEL_CHARS) {
  const label = String(value ?? "");
  if (label.length <= maxLength) return label;
  return `${label.slice(0, maxLength - 1).trimEnd()}…`;
}

/**
 * Paints one node (fill, optional outline rings). Alpha is applied with globalAlpha so
 * no per-node color strings are built.
 *
 * @param {CanvasRenderingContext2D} ctx
 * @param {{ x: number, y: number, r: number }} node
 * @param {{ color: {r:number,g:number,b:number}, alpha: number, ringColor?: string, ring?: boolean, pinned?: boolean, scale: number, fillOverride?: string }} style
 */
export function drawNode(ctx, node, { color, alpha, ring, ringColor, pinned, scale, fillOverride }) {
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
  ctx.fillStyle = fillOverride ?? `rgb(${color.r}, ${color.g}, ${color.b})`;
  ctx.fill();

  if (ring) {
    ctx.beginPath();
    ctx.arc(node.x, node.y, node.r + 2.2 / scale, 0, Math.PI * 2);
    ctx.lineWidth = 1.4 / scale;
    ctx.strokeStyle = ringColor;
    ctx.stroke();
  }

  if (pinned) {
    ctx.beginPath();
    ctx.arc(node.x, node.y, Math.max(1.2, node.r * 0.32), 0, Math.PI * 2);
    ctx.fillStyle = "rgba(0, 0, 0, 0.55)";
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

/**
 * Draws a label at constant on-screen size (font = LABEL_FONT_PX / scale in world units).
 * @param {CanvasRenderingContext2D} ctx
 * @param {{ x: number, y: number }} anchor Text center in world units
 * @param {string} text
 * @param {{ scale: number, alpha: number, color: string, halo: string, bold?: boolean }} style
 */
export function drawLabel(ctx, anchor, text, { scale, alpha, color, halo, bold }) {
  const fontSize = LABEL_FONT_PX / scale;
  ctx.font = `${bold ? "600 " : ""}${fontSize}px ${LABEL_FONT_FAMILY}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.globalAlpha = alpha;
  ctx.lineJoin = "round";
  ctx.lineWidth = 3.2 / scale;
  ctx.strokeStyle = halo;
  ctx.strokeText(text, anchor.x, anchor.y);
  ctx.fillStyle = color;
  ctx.fillText(text, anchor.x, anchor.y);
  ctx.globalAlpha = 1;
}

function escapeTooltipText(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    switch (char) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      case "'":
        return "&#39;";
      default:
        return char;
    }
  });
}

export function buildNodeTooltip(node) {
  const degree = node.degree ?? 0;
  const type = (node.type ?? "page").replace(/-/g, " ");
  const label = escapeTooltipText(node.label ?? "");
  const typeText = escapeTooltipText(type);
  const linksLabel = degree === 1 ? "link" : "links";

  return `<div class="wiki-graph-tooltip"><strong>${label}</strong><span>${typeText} · ${degree} ${linksLabel}</span></div>`;
}
