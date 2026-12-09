/**
 * Pure layout math for the Full Map: node radius, hub-dampened forces,
 * camera fitting and screen-space label placement.
 */

export const NODE_BASE_RADIUS = 2.4;
export const NODE_DEGREE_RADIUS = 0.82;
export const TOPIC_LINK_STRENGTH_FACTOR = 0.14;
export const TOPIC_LINK_DISTANCE_FACTOR = 2.4;

/**
 * Radius in world units. sqrt keeps the whole 0-190 degree range distinguishable
 * (the old linear cap flattened everything above degree 28).
 * @param {number} degree
 * @param {number} [sizeMultiplier]
 */
export function getNodeRadius(degree, sizeMultiplier = 1) {
  return (NODE_BASE_RADIUS + NODE_DEGREE_RADIUS * Math.sqrt(Math.max(0, degree ?? 0))) * sizeMultiplier;
}

/**
 * Many-body charge: stronger push for hubs, but sub-linear so they do not blow the layout apart.
 * @param {number} degree
 * @param {number} repel Slider value 0-20
 * @returns {number} Negative charge
 */
export function getNodeCharge(degree, repel) {
  return -repel * (5 + 1.7 * Math.sqrt(Math.max(0, degree ?? 0)));
}

/**
 * Link strength shrinks with the smaller endpoint degree (hub edges are loose)
 * and topic links are far weaker than wiki links so meetups cannot glue the map into one ball.
 * @param {{ kind?: string }} link
 * @param {number} sourceDegree
 * @param {number} targetDegree
 * @param {number} linkForce Slider value 0-1
 */
export function getLinkStrength(link, sourceDegree, targetDegree, linkForce) {
  const minDegree = Math.max(1, Math.min(sourceDegree ?? 1, targetDegree ?? 1));
  const base = (linkForce * 1.4) / Math.sqrt(minDegree);
  const strength = link.kind === "topic" ? base * TOPIC_LINK_STRENGTH_FACTOR : base;
  return Math.min(1, strength);
}

/**
 * @param {{ kind?: string }} link
 * @param {number} linkDistance Slider value (wiki link rest length)
 */
export function getLinkDistance(link, linkDistance) {
  return link.kind === "topic" ? linkDistance * TOPIC_LINK_DISTANCE_FACTOR : linkDistance;
}

/**
 * Minimal circle-collision force (avoids pulling d3-force-3d in as a direct dependency).
 * @param {(node: object) => number} radiusOf
 * @param {number} [padding]
 */
export function createCollideForce(radiusOf, padding = 2) {
  let nodes = [];

  function force() {
    for (let i = 0; i < nodes.length; i += 1) {
      const a = nodes[i];
      if (a.x == null) continue;
      const ra = radiusOf(a) + padding;
      for (let j = i + 1; j < nodes.length; j += 1) {
        const b = nodes[j];
        if (b.x == null) continue;
        const minDistance = ra + radiusOf(b);
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        const distanceSquared = dx * dx + dy * dy;
        if (distanceSquared >= minDistance * minDistance) continue;
        let distance = Math.sqrt(distanceSquared);
        if (distance === 0) {
          dx = (Math.random() - 0.5) * 1e-3;
          dy = (Math.random() - 0.5) * 1e-3;
          distance = Math.sqrt(dx * dx + dy * dy);
        }
        const push = ((minDistance - distance) / distance) * 0.5;
        const ax = dx * push;
        const ay = dy * push;
        if (a.fx == null) {
          a.vx -= ax;
          a.vy -= ay;
        }
        if (b.fx == null) {
          b.vx += ax;
          b.vy += ay;
        }
      }
    }
  }

  force.initialize = (nextNodes) => {
    nodes = nextNodes;
  };
  return force;
}

/**
 * Weak pull toward the origin; degree-0 nodes get a firmer pull so orphans stay on screen.
 * The pull is anisotropic (weaker along the long canvas axis) so the settled layout
 * fills a wide or tall canvas instead of forming a small round ball.
 * @param {() => number} strengthOf Current 0-1 center slider value
 * @param {() => number} [aspectOf] Canvas width / height
 */
export function createGravityForce(strengthOf, aspectOf = () => 1) {
  let nodes = [];

  function force(alpha) {
    const strength = strengthOf() * 0.12;
    const stretch = Math.min(2.3, Math.max(0.5, aspectOf() || 1));
    for (const node of nodes) {
      if (node.x == null || node.fx != null) continue;
      const k = strength * alpha * ((node.fdeg ?? 0) === 0 ? 3 : 1);
      node.vx -= (node.x * k) / stretch;
      node.vy -= node.y * k * stretch;
    }
  }

  force.initialize = (nextNodes) => {
    nodes = nextNodes;
  };
  return force;
}

/**
 * Computes the camera (center + zoom) that frames a set of points.
 * @param {{ x: number, y: number }[]} points
 * @param {{ width: number, height: number, padding?: number, minZoom?: number, maxZoom?: number }} view
 * @returns {{ x: number, y: number, zoom: number } | null}
 */
export function computeFitCamera(points, { width, height, padding = 60, minZoom = 0.2, maxZoom = 3 }) {
  const valid = points.filter((point) => Number.isFinite(point.x) && Number.isFinite(point.y));
  if (valid.length === 0 || width <= 0 || height <= 0) return null;

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const point of valid) {
    minX = Math.min(minX, point.x - (point.r ?? 0));
    maxX = Math.max(maxX, point.x + (point.r ?? 0));
    minY = Math.min(minY, point.y - (point.r ?? 0));
    maxY = Math.max(maxY, point.y + (point.r ?? 0));
  }

  const boundsWidth = Math.max(1, maxX - minX);
  const boundsHeight = Math.max(1, maxY - minY);
  const availableWidth = Math.max(40, width - padding * 2);
  const availableHeight = Math.max(40, height - padding * 2);
  const zoom = Math.min(maxZoom, Math.max(minZoom, Math.min(availableWidth / boundsWidth, availableHeight / boundsHeight)));

  return { x: (minX + maxX) / 2, y: (minY + maxY) / 2, zoom };
}

/**
 * Obsidian-style text fade: the zoom level a node's label starts to appear at.
 * Bigger hubs reveal sooner; `textFade` 0 shows nearly everything, 1 only when zoomed in.
 * @param {number} degree
 * @param {number} textFade Slider 0-1
 */
export function getLabelRevealScale(degree, textFade) {
  const threshold = 0.25 + textFade * 2.6;
  return threshold / (1 + 0.28 * Math.sqrt(Math.max(0, degree ?? 0)));
}

/** Label opacity 0-1 that ramps in over a short zoom band above the reveal scale. */
export function getLabelAlpha(scale, revealScale) {
  const band = Math.max(0.05, revealScale * 0.35);
  return Math.min(1, Math.max(0, (scale - revealScale) / band));
}

/**
 * Greedy label placement: higher `priority` wins, `forced` labels are placed first and
 * never skipped. A label is skipped if its box overlaps an already placed one.
 *
 * @param {{ id: string, x: number, y: number, width: number, height: number, priority: number, forced?: boolean }[]} items Boxes in a shared coordinate space (top-left = x,y)
 * @returns {Set<string>} Ids of labels to draw
 */
export function planLabels(items) {
  const ordered = [...items].sort((a, b) => Number(Boolean(b.forced)) - Number(Boolean(a.forced)) || b.priority - a.priority);
  const placed = [];
  const accepted = new Set();

  for (const item of ordered) {
    const overlaps = placed.some(
      (box) =>
        item.x < box.x + box.width &&
        item.x + item.width > box.x &&
        item.y < box.y + box.height &&
        item.y + item.height > box.y,
    );
    if (overlaps && !item.forced) continue;
    placed.push(item);
    accepted.add(item.id);
  }

  return accepted;
}

/**
 * Arrow-key navigation: the candidate closest to `direction` (within 80 degrees) wins,
 * weighted toward nearer nodes.
 * @param {{ x: number, y: number, id: string }} origin
 * @param {{ x: number, y: number, id: string }[]} candidates
 * @param {{ x: number, y: number }} direction Unit-ish vector
 */
export function pickDirectionalNode(origin, candidates, direction) {
  const length = Math.hypot(direction.x, direction.y) || 1;
  const dirX = direction.x / length;
  const dirY = direction.y / length;
  let best = null;
  let bestScore = -Infinity;

  for (const candidate of candidates) {
    if (candidate.id === origin.id) continue;
    const dx = candidate.x - origin.x;
    const dy = candidate.y - origin.y;
    const distance = Math.hypot(dx, dy);
    if (distance === 0) continue;
    const cosine = (dx * dirX + dy * dirY) / distance;
    if (cosine < Math.cos((80 * Math.PI) / 180)) continue;
    const score = cosine * 2 - distance / 400;
    if (score > bestScore) {
      bestScore = score;
      best = candidate;
    }
  }

  return best;
}
