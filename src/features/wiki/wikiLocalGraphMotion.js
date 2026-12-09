import { useEffect, useLayoutEffect, useRef, useState } from "react";

export const LOCAL_GRAPH_TRANSITION_MS = 350;

const easeOutCubic = (t) => 1 - (1 - t) ** 3;

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== "undefined" && typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false,
  );
  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return undefined;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(query.matches);
    query.addEventListener?.("change", onChange);
    return () => query.removeEventListener?.("change", onChange);
  }, []);
  return reduced;
}

/**
 * Interpolates node positions between layouts so navigation keeps spatial continuity.
 * Persisting nodes glide, entering nodes fade in from their spawn point (parent/group/center),
 * exiting nodes fade out in place. Instant when `immediate` or reduced motion.
 *
 * @param {Array} nodes model nodes (each may carry spawnFrom / parentId)
 * @param {Map<string,{x:number,y:number}>} targets final positions
 * @param {{ immediate: boolean, reduced: boolean, centerId: string|null }} options
 * @returns {Array<{ node, x, y, o, exiting: boolean }>}
 */
export function useTweenedNodes(nodes, targets, { immediate, reduced, centerId }) {
  const displayedRef = useRef(new Map());
  const nodeMapRef = useRef(new Map());
  const frameRef = useRef(0);
  const [frame, setFrame] = useState(null);

  const settled = () =>
    nodes.map((node) => ({ node, x: targets.get(node.id)?.x ?? 0, y: targets.get(node.id)?.y ?? 0, o: 1, exiting: false }));

  useLayoutEffect(() => {
    cancelAnimationFrame(frameRef.current);
    const from = new Map(displayedRef.current);
    const previousNodes = nodeMapRef.current;
    const nextIds = new Set(nodes.map((node) => node.id));
    const exiting = [...previousNodes.values()].filter((node) => !nextIds.has(node.id) && from.has(node.id));
    const finalItems = nodes.map((node) => ({
      node,
      x: targets.get(node.id)?.x ?? 0,
      y: targets.get(node.id)?.y ?? 0,
      o: 1,
      exiting: false,
    }));

    const commit = (items, ref) => {
      const map = new Map();
      for (const item of items) map.set(item.node.id, { x: item.x, y: item.y, o: item.o });
      displayedRef.current = ref ?? map;
    };

    const finish = () => {
      commit(finalItems);
      nodeMapRef.current = new Map(nodes.map((node) => [node.id, node]));
      setFrame({ nodes, targets, items: finalItems });
    };

    if (immediate || reduced || from.size === 0) {
      finish();
      return undefined;
    }

    const centerFrom = from.get(centerId) ?? null;
    const spawnOf = (node) => {
      const anchor = from.get(node.spawnFrom) ?? from.get(node.parentId) ?? centerFrom;
      return anchor ?? targets.get(node.id) ?? { x: 0, y: 0 };
    };

    const start = performance.now();
    const step = (now) => {
      const progress = Math.min(1, (now - start) / LOCAL_GRAPH_TRANSITION_MS);
      const eased = easeOutCubic(progress);
      const items = nodes.map((node) => {
        const target = targets.get(node.id) ?? { x: 0, y: 0 };
        const origin = from.get(node.id);
        const base = origin ?? spawnOf(node);
        return {
          node,
          x: base.x + (target.x - base.x) * eased,
          y: base.y + (target.y - base.y) * eased,
          o: origin ? 1 : eased,
          exiting: false,
        };
      });
      for (const node of exiting) {
        const origin = from.get(node.id);
        items.push({ node, x: origin.x, y: origin.y, o: 1 - eased, exiting: true });
      }
      const live = new Map();
      for (const item of items) if (!item.exiting) live.set(item.node.id, { x: item.x, y: item.y, o: item.o });
      displayedRef.current = live;
      setFrame({ nodes, targets, items });
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(step);
      } else {
        finish();
      }
    };
    nodeMapRef.current = new Map([...previousNodes, ...nodes.map((node) => [node.id, node])]);
    step(start); // paint the first frame synchronously so there is no flash of the final layout
    return () => cancelAnimationFrame(frameRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nodes, targets, immediate, reduced]);

  return frame && frame.nodes === nodes && frame.targets === targets ? frame.items : settled();
}
