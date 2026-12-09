import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import "../../styles/wiki-local-graph.css";
import {
  DEFAULT_LOCAL_GRAPH_SETTINGS,
  LOCAL_GRAPH_HEIGHT,
  LOCAL_GRAPH_WIDTH,
  MEETUP_GROUP_ID,
  buildLocalGraphModel,
  findDirectionalNode,
  placeLabels,
  sanitizeLocalGraphSettings,
} from "./wikiLocalGraph.js";
import { layoutLocalGraph } from "./wikiLocalGraphLayout.js";
import { usePrefersReducedMotion, useTweenedNodes } from "./wikiLocalGraphMotion.js";

const SETTINGS_KEY = "wiki-local-graph-settings-v1";
const MIN_ZOOM = 0.6;
const MAX_ZOOM = 4;
const DRAG_THRESHOLD_PX = 4;
const IDENTITY_VIEW = { k: 1, x: 0, y: 0 };
const LABEL_PX = 10.5;
const BASE_LABEL_COUNT = 7;

const DEPTH_OPTIONS = [
  { value: 1, label: "1" },
  { value: 2, label: "2" },
];
const KIND_OPTIONS = [
  { value: "all", label: "All" },
  { value: "wiki", label: "Wiki" },
  { value: "topic", label: "Topic" },
];
const DIRECTION_OPTIONS = [
  { value: "both", label: "Both" },
  { value: "out", label: "Out" },
  { value: "in", label: "In" },
];

function loadSettings() {
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    return raw ? sanitizeLocalGraphSettings(JSON.parse(raw)) : { ...DEFAULT_LOCAL_GRAPH_SETTINGS };
  } catch {
    return { ...DEFAULT_LOCAL_GRAPH_SETTINGS };
  }
}

function saveSettings(settings) {
  try {
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Storage can be unavailable (private mode); settings simply do not persist.
  }
}

function Segmented({ label, value, options, onChange }) {
  return (
    <div className="wiki-lg-seg" role="group" aria-label={label}>
      <span className="wiki-lg-seg-label" aria-hidden="true">
        {label}
      </span>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className="wiki-lg-seg-btn"
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

function relationText(node) {
  if (node.role === "group") return `${node.memberIds?.length ?? 0} meetups`;
  if (node.hasOut && node.hasIn) return "mutual link";
  if (node.hasOut) return "linked from this page";
  if (node.hasIn) return "links to this page";
  if (node.role === "hop2") return "second-degree";
  return "";
}

/**
 * Obsidian-style interactive local graph for the context rail.
 * Force-directed (pre-settled) SVG with relevance-ranked neighbors, grouped meetups, hover focus,
 * drag-to-pin, zoom/pan, depth and link filters, animated navigation continuity, and keyboard access.
 *
 * Optional props beyond the original contract: none required.
 */
export function WikiLocalGraph({ graph, pagesById, selectedPage, onSelectPage, onOpenFullMap }) {
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const descId = `wiki-lg-desc-${reactId}`;
  const reduced = usePrefersReducedMotion();
  const centerId = selectedPage?.id ?? null;

  const [settings, setSettings] = useState(loadSettings);
  const [expandedState, setExpandedState] = useState({ centerId: null, on: false });
  const [pinned, setPinned] = useState(() => new Map());
  const [hoveredId, setHoveredId] = useState(null);
  const [rovingId, setRovingId] = useState(null);
  const [draggingId, setDraggingId] = useState(null);
  const [viewState, setViewState] = useState({ ...IDENTITY_VIEW, centerId: null });
  const [scale, setScale] = useState(1);

  const stageRef = useRef(null);
  const svgRef = useRef(null);
  const nodeEls = useRef(new Map());
  const lastLayoutRef = useRef({ key: null, positions: new Map() });
  const dragRef = useRef(null);
  const panRef = useRef(null);
  const pointersRef = useRef(new Map());
  const pinchRef = useRef(null);
  const moveFrameRef = useRef(0);
  const pendingMoveRef = useRef(null);
  const clickTimerRef = useRef(0);

  const meetupsExpanded = expandedState.centerId === centerId && expandedState.on;
  const view = viewState.centerId === centerId ? viewState : { ...IDENTITY_VIEW, centerId };

  useEffect(() => saveSettings(settings), [settings]);

  // The pointer may now be over a different node after navigation, so drop stale hover state.
  useEffect(() => {
    setHoveredId(null);
  }, [centerId]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || typeof ResizeObserver === "undefined") return undefined;
    const observer = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      if (width > 0) setScale(width / LOCAL_GRAPH_WIDTH);
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  const model = useMemo(
    () => buildLocalGraphModel({ graph, pagesById, centerPage: selectedPage, settings, meetupsExpanded }),
    [graph, pagesById, selectedPage, settings, meetupsExpanded],
  );

  const activePinned = useMemo(() => {
    const ids = new Set(model.nodes.map((node) => node.id));
    const next = new Map();
    for (const [id, point] of pinned) if (id !== model.centerId && ids.has(id)) next.set(id, point);
    return next.size === pinned.size ? pinned : next;
  }, [model, pinned]);

  useEffect(() => {
    if (activePinned !== pinned) setPinned(activePinned);
  }, [activePinned, pinned]);

  const targets = useMemo(() => {
    const previous = lastLayoutRef.current;
    const warm = model.nodes.filter((node) => previous.positions.has(node.id)).length;
    let params;
    if (previous.key === model.key) params = { ticks: 45, alpha: 0.3 };
    else if (warm > 1) params = { ticks: 140, alpha: 0.55 };
    else params = { ticks: 170, alpha: 1 };
    return layoutLocalGraph(model, { init: previous.positions, pinned: activePinned, ...params });
  }, [model, activePinned]);

  useEffect(() => {
    lastLayoutRef.current = { key: model.key, positions: targets };
  }, [model, targets]);

  const items = useTweenedNodes(model.nodes, targets, {
    immediate: draggingId !== null,
    reduced,
    centerId,
  });

  const positions = useMemo(() => {
    const map = new Map();
    for (const item of items) if (!item.exiting) map.set(item.node.id, { x: item.x, y: item.y, o: item.o });
    return map;
  }, [items]);

  const nodeById = useMemo(() => new Map(model.nodes.map((node) => [node.id, node])), [model]);

  const activeId = hoveredId && nodeById.has(hoveredId) ? hoveredId : null;
  const connectedIds = useMemo(() => {
    if (!activeId) return null;
    const ids = new Set([activeId]);
    for (const edge of model.edges) {
      if (edge.source === activeId) ids.add(edge.target);
      else if (edge.target === activeId) ids.add(edge.source);
    }
    return ids;
  }, [activeId, model]);

  const rovingTarget = rovingId && nodeById.has(rovingId) ? rovingId : model.centerId;

  // ---- view (zoom / pan) -------------------------------------------------------------------
  const updateView = useCallback(
    (updater) => {
      setViewState((current) => {
        const base = current.centerId === centerId ? current : { ...IDENTITY_VIEW, centerId };
        return { ...updater(base), centerId };
      });
    },
    [centerId],
  );

  const clientToViewBox = useCallback((clientX, clientY) => {
    const rect = svgRef.current.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * LOCAL_GRAPH_WIDTH,
      y: ((clientY - rect.top) / rect.height) * LOCAL_GRAPH_HEIGHT,
    };
  }, []);

  const zoomAt = useCallback(
    (point, factor) => {
      updateView((current) => {
        const k = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, current.k * factor));
        const ratio = k / current.k;
        return { k, x: point.x - (point.x - current.x) * ratio, y: point.y - (point.y - current.y) * ratio };
      });
    },
    [updateView],
  );

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return undefined;
    const onWheel = (event) => {
      event.preventDefault();
      zoomAt(clientToViewBox(event.clientX, event.clientY), Math.exp(-event.deltaY * 0.0016));
    };
    svg.addEventListener("wheel", onWheel, { passive: false });
    return () => svg.removeEventListener("wheel", onWheel);
  }, [zoomAt, clientToViewBox, model.center]);

  const onBackgroundPointerDown = (event) => {
    if (event.button !== undefined && event.button !== 0) return;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointersRef.current.size === 2) {
      const [a, b] = [...pointersRef.current.values()];
      pinchRef.current = { distance: Math.hypot(a.x - b.x, a.y - b.y) };
      panRef.current = null;
    } else {
      panRef.current = { x: event.clientX, y: event.clientY };
    }
  };

  const onBackgroundPointerMove = (event) => {
    if (!pointersRef.current.has(event.pointerId)) return;
    pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointersRef.current.size === 2 && pinchRef.current) {
      const [a, b] = [...pointersRef.current.values()];
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinchRef.current.distance > 0) {
        const mid = clientToViewBox((a.x + b.x) / 2, (a.y + b.y) / 2);
        zoomAt(mid, distance / pinchRef.current.distance);
      }
      pinchRef.current = { distance };
      return;
    }
    if (panRef.current) {
      const rect = svgRef.current.getBoundingClientRect();
      const factor = LOCAL_GRAPH_WIDTH / rect.width;
      const dx = (event.clientX - panRef.current.x) * factor;
      const dy = (event.clientY - panRef.current.y) * factor;
      panRef.current = { x: event.clientX, y: event.clientY };
      updateView((current) => ({ ...current, x: current.x + dx, y: current.y + dy }));
    }
  };

  const onBackgroundPointerUp = (event) => {
    pointersRef.current.delete(event.pointerId);
    if (pointersRef.current.size < 2) pinchRef.current = null;
    if (pointersRef.current.size === 0) panRef.current = null;
  };

  // ---- node interaction ----------------------------------------------------------------------
  const toggleMeetups = useCallback(() => {
    setExpandedState((current) => ({
      centerId,
      on: current.centerId === centerId ? !current.on : true,
    }));
  }, [centerId]);

  const activateNode = useCallback(
    (node) => {
      if (node.role === "center") return;
      if (node.role === "group") toggleMeetups();
      else onSelectPage(node.id);
    },
    [onSelectPage, toggleMeetups],
  );

  const setPin = useCallback((id, point) => {
    setPinned((current) => {
      const next = new Map(current);
      if (point) next.set(id, point);
      else next.delete(id);
      return next;
    });
  }, []);

  const flushMove = useCallback(() => {
    moveFrameRef.current = 0;
    const pending = pendingMoveRef.current;
    if (!pending) return;
    pendingMoveRef.current = null;
    setPin(pending.id, pending.point);
  }, [setPin]);

  const onNodePointerDown = (node) => (event) => {
    event.stopPropagation();
    if (event.button !== undefined && event.button !== 0) return;
    if (node.role === "center") return;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    dragRef.current = {
      id: node.id,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      moved: false,
    };
  };

  const onNodePointerMove = (node) => (event) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== node.id || drag.pointerId !== event.pointerId) return;
    if (!drag.moved) {
      if (Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) < DRAG_THRESHOLD_PX) return;
      drag.moved = true;
      setDraggingId(node.id);
      setHoveredId(node.id);
    }
    if (node.role === "group") return;
    const point = clientToViewBox(event.clientX, event.clientY);
    const world = { x: (point.x - view.x) / view.k, y: (point.y - view.y) / view.k };
    pendingMoveRef.current = { id: node.id, point: world };
    if (!moveFrameRef.current) moveFrameRef.current = requestAnimationFrame(flushMove);
  };

  const onNodePointerUp = (node) => (event) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== node.id || drag.pointerId !== event.pointerId) return;
    dragRef.current = null;
    event.currentTarget.releasePointerCapture?.(event.pointerId);
    if (drag.moved) {
      cancelAnimationFrame(moveFrameRef.current);
      flushMove();
      setDraggingId(null);
      return;
    }
    if (pinned.has(node.id)) {
      // Pinned nodes defer navigation so a double-click can unpin instead.
      window.clearTimeout(clickTimerRef.current);
      clickTimerRef.current = window.setTimeout(() => activateNode(node), 260);
    } else {
      activateNode(node);
    }
  };

  const onNodeDoubleClick = (node) => () => {
    if (!pinned.has(node.id)) return;
    window.clearTimeout(clickTimerRef.current);
    setPin(node.id, null);
  };

  useEffect(
    () => () => {
      window.clearTimeout(clickTimerRef.current);
      cancelAnimationFrame(moveFrameRef.current);
    },
    [],
  );

  const focusNode = (id) => {
    const element = nodeEls.current.get(id);
    if (element) element.focus();
  };

  const onNodeKeyDown = (node) => (event) => {
    const arrow = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down" }[event.key];
    if (arrow) {
      event.preventDefault();
      const next = findDirectionalNode(positions, node.id, arrow);
      if (next) focusNode(next);
      return;
    }
    if (event.key === "Enter") {
      event.preventDefault();
      activateNode(node);
    } else if (event.key === " " && node.role !== "center" && node.role !== "group") {
      event.preventDefault();
      if (pinned.has(node.id)) setPin(node.id, null);
      else setPin(node.id, { x: positions.get(node.id).x, y: positions.get(node.id).y });
    } else if (event.key === "Escape") {
      setHoveredId(null);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusNode(model.centerId);
    }
  };

  // ---- labels ----------------------------------------------------------------------------------
  const worldFont = LABEL_PX / (scale * view.k);
  const labels = useMemo(() => {
    if (!model.center) return [];
    const live = items.filter((item) => !item.exiting);
    const entries = live.map((item) => {
      const node = item.node;
      const hoveredNeighbor = connectedIds?.has(node.id) ?? false;
      let priority;
      if (node.role === "center") priority = -3;
      else if (node.id === activeId) priority = -2;
      else if (hoveredNeighbor) priority = -1 + node.rank / 1000;
      else if (activePinned.has(node.id)) priority = 0;
      else if (node.role === "group") priority = 1;
      else priority = 2 + node.rank;
      return { item, priority, forced: node.role === "center" || node.id === activeId };
    });
    entries.sort((a, b) => a.priority - b.priority || a.item.node.id.localeCompare(b.item.node.id));

    const limit = BASE_LABEL_COUNT + Math.max(0, view.k - 1) * 18;
    const candidates = [];
    let index = 0;
    for (const entry of entries) {
      const { node } = entry.item;
      let opacity = 1;
      if (!entry.forced && entry.priority >= 0 && !(connectedIds?.has(node.id) ?? false)) {
        if (connectedIds) continue; // while hovering, only the focused neighborhood is labelled
        opacity = Math.max(0, Math.min(1, limit + 1 - index));
        index += 1;
        if (opacity <= 0) continue;
      }
      candidates.push({
        id: node.id,
        x: entry.item.x,
        y: entry.item.y,
        r: node.radius,
        text: node.label,
        forced: entry.forced,
        opacity: opacity * entry.item.o,
        center: node.role === "center",
      });
    }
    const bounds = {
      x1: (2 - view.x) / view.k,
      y1: (2 - view.y) / view.k,
      x2: (LOCAL_GRAPH_WIDTH - 2 - view.x) / view.k,
      y2: (LOCAL_GRAPH_HEIGHT - 2 - view.y) / view.k,
    };
    const placed = placeLabels(candidates, { fontSize: worldFont, bounds });
    return candidates.filter((c) => placed.has(c.id)).map((c) => ({ ...c, ...placed.get(c.id) }));
  }, [items, model, connectedIds, activeId, activePinned, view.k, view.x, view.y, worldFont]);

  // ---- derived text ------------------------------------------------------------------------------
  const { counts } = model;
  const represented = counts.shown + counts.meetupsGrouped;
  const metaText =
    counts.total > represented
      ? `${represented} of ${counts.total}`
      : `${counts.total} ${counts.total === 1 ? "node" : "nodes"}`;
  const statusParts = [];
  if (model.center) {
    statusParts.push(`${counts.shown} shown`);
    if (counts.meetupsGrouped) statusParts.push(`${counts.meetupsGrouped} ${counts.meetupsGrouped === 1 ? "meetup" : "meetups"} grouped`);
    if (counts.hop2) statusParts.push(`+${counts.hop2} at depth 2`);
    if (counts.hidden) statusParts.push(`${counts.hidden} hidden`);
    if (counts.total === 0) statusParts.splice(0, statusParts.length, "No links match these filters");
  }
  const viewChanged = view.k !== 1 || view.x !== 0 || view.y !== 0;
  const edgeMarkerId = (name) => `wiki-lg-${name}-${reactId}`;
  const pinnedCount = activePinned.size;
  const description = model.center
    ? `Force-directed local graph for ${model.center.title}. ${represented} of ${counts.total} connected pages are represented. Use arrow keys to move between nodes, Enter to open a page, Space to pin or unpin.`
    : "";

  const edgeEls = model.edges.map((edge) => {
    const a = positions.get(edge.source);
    const b = positions.get(edge.target);
    if (!a || !b) return null;
    const sourceNode = nodeById.get(edge.source);
    const targetNode = nodeById.get(edge.target);
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const length = Math.hypot(dx, dy) || 1;
    const ux = dx / length;
    const uy = dy / length;
    const x1 = a.x + ux * (sourceNode.radius + 0.5);
    const y1 = a.y + uy * (sourceNode.radius + 0.5);
    const x2 = b.x - ux * (targetNode.radius + 0.8);
    const y2 = b.y - uy * (targetNode.radius + 0.8);
    const touches = activeId && (edge.source === activeId || edge.target === activeId);
    const dimmed = activeId && !touches;
    const showArrows = edge.incident || touches;
    const className = [
      "wiki-lg-edge",
      `wiki-lg-edge--${edge.kind}`,
      edge.incident ? "wiki-lg-edge--incident" : "wiki-lg-edge--secondary",
      edge.reciprocal ? "wiki-lg-edge--mutual" : "",
      touches ? "is-active" : "",
      dimmed ? "is-dim" : "",
    ]
      .filter(Boolean)
      .join(" ");
    const arrowName = touches ? "active" : edge.kind;
    return (
      <line
        key={edge.id}
        className={className}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        opacity={Math.min(a.o, b.o)}
        markerEnd={showArrows ? `url(#${edgeMarkerId(arrowName)})` : undefined}
        markerStart={showArrows && edge.reciprocal ? `url(#${edgeMarkerId(`${arrowName}-start`)})` : undefined}
      />
    );
  });

  const nodeEntries = [...items].sort((a, b) => {
    const order = (item) => (item.node.role === "center" ? 2 : item.node.id === activeId ? 1 : 0);
    return order(a) - order(b);
  });

  return (
    <section className="wiki-ego-card wiki-lg" aria-label="Local graph">
      <div className="wiki-rail-heading">
        <span className="wiki-rail-label">Local Graph ({settings.depth}-Hop)</span>
        <span className="wiki-rail-meta">{metaText}</span>
      </div>

      <div className="wiki-lg-toolbar" role="group" aria-label="Local graph options">
        <Segmented
          label="Depth"
          value={settings.depth}
          options={DEPTH_OPTIONS}
          onChange={(depth) => setSettings((current) => ({ ...current, depth }))}
        />
        <Segmented
          label="Links"
          value={settings.linkKind}
          options={KIND_OPTIONS}
          onChange={(linkKind) => setSettings((current) => ({ ...current, linkKind }))}
        />
        <Segmented
          label="Direction"
          value={settings.direction}
          options={DIRECTION_OPTIONS}
          onChange={(direction) => setSettings((current) => ({ ...current, direction }))}
        />
      </div>

      <div className="wiki-ego-stage wiki-lg-stage" ref={stageRef}>
        {model.center ? (
          <svg
            ref={svgRef}
            viewBox={`0 0 ${LOCAL_GRAPH_WIDTH} ${LOCAL_GRAPH_HEIGHT}`}
            className="wiki-ego-svg wiki-lg-svg"
            role="group"
            aria-roledescription="graph"
            aria-label={`Local graph for ${model.center.title}`}
            aria-describedby={descId}
            data-dragging={draggingId ? "true" : undefined}
          >
            <desc id={descId}>{description}</desc>
            <defs>
              {["wiki", "topic", "active"].map((name) => (
                <g key={name}>
                  <marker
                    id={edgeMarkerId(name)}
                    className={`wiki-lg-arrow wiki-lg-arrow--${name}`}
                    viewBox="0 0 6 6"
                    refX="6"
                    refY="3"
                    markerWidth="5"
                    markerHeight="5"
                    markerUnits="userSpaceOnUse"
                    orient="auto"
                  >
                    <path d="M0 0.4 L6 3 L0 5.6 z" />
                  </marker>
                  <marker
                    id={edgeMarkerId(`${name}-start`)}
                    className={`wiki-lg-arrow wiki-lg-arrow--${name}`}
                    viewBox="0 0 6 6"
                    refX="6"
                    refY="3"
                    markerWidth="5"
                    markerHeight="5"
                    markerUnits="userSpaceOnUse"
                    orient="auto-start-reverse"
                  >
                    <path d="M0 0.4 L6 3 L0 5.6 z" />
                  </marker>
                </g>
              ))}
            </defs>

            <rect
              className="wiki-lg-bg"
              width="100%"
              height="100%"
              onPointerDown={onBackgroundPointerDown}
              onPointerMove={onBackgroundPointerMove}
              onPointerUp={onBackgroundPointerUp}
              onPointerCancel={onBackgroundPointerUp}
            />

            <g transform={`translate(${view.x} ${view.y}) scale(${view.k})`}>
              <g className="wiki-lg-edges">{edgeEls}</g>

              <g className="wiki-lg-nodes">
                {nodeEntries.map(({ node, x, y, o, exiting }) => {
                  if (exiting) {
                    return (
                      <g key={node.id} transform={`translate(${x} ${y})`} opacity={o} pointerEvents="none">
                        <circle r={node.radius} style={{ fill: node.color }} className="wiki-lg-dot" />
                      </g>
                    );
                  }
                  const isCenter = node.role === "center";
                  const isGroup = node.role === "group";
                  const isPinned = activePinned.has(node.id);
                  const dim = connectedIds && !connectedIds.has(node.id);
                  const className = [
                    "wiki-lg-node",
                    `wiki-lg-node--${node.role}`,
                    node.id === activeId ? "is-hovered" : "",
                    dim ? "is-dim" : "",
                    isPinned ? "is-pinned" : "",
                  ]
                    .filter(Boolean)
                    .join(" ");
                  const relation = relationText(node);
                  const ariaLabel = isCenter
                    ? `${node.title}, current page`
                    : isGroup
                      ? `${node.title}, ${meetupsExpanded ? "expanded" : "collapsed"}; press Enter to ${meetupsExpanded ? "collapse" : "expand"}`
                      : `Open ${node.title}, ${node.type}${relation ? `, ${relation}` : ""}${isPinned ? ", pinned" : ""}`;
                  return (
                    <g key={node.id} transform={`translate(${x} ${y})`} opacity={o}>
                      <g
                        ref={(element) => {
                          if (element) nodeEls.current.set(node.id, element);
                          else nodeEls.current.delete(node.id);
                        }}
                        className={className}
                        role={isGroup ? "button" : isCenter ? "img" : "link"}
                        aria-expanded={isGroup ? meetupsExpanded : undefined}
                        aria-current={isCenter ? "page" : undefined}
                        aria-label={ariaLabel}
                        tabIndex={node.id === rovingTarget ? 0 : -1}
                        onPointerDown={onNodePointerDown(node)}
                        onPointerMove={onNodePointerMove(node)}
                        onPointerUp={onNodePointerUp(node)}
                        onPointerCancel={onNodePointerUp(node)}
                        onDoubleClick={onNodeDoubleClick(node)}
                        onPointerEnter={(event) => {
                          if (event.pointerType !== "touch" && !dragRef.current) setHoveredId(node.id);
                        }}
                        onPointerLeave={() => {
                          if (!dragRef.current) setHoveredId(null);
                        }}
                        onFocus={() => {
                          setRovingId(node.id);
                          setHoveredId(node.id);
                        }}
                        onBlur={() => setHoveredId(null)}
                        onKeyDown={onNodeKeyDown(node)}
                      >
                        <title>{`${node.title} (${node.type})${relation ? ` · ${relation}` : ""}`}</title>
                        <circle className="wiki-lg-hit" r={Math.max(node.radius + 6, 11)} />
                        {isCenter ? (
                          <>
                            <circle className="wiki-lg-glow wiki-lg-glow--outer" r={node.radius + 18} style={{ fill: node.color }} />
                            <circle className="wiki-lg-glow wiki-lg-glow--inner" r={node.radius + 8} style={{ fill: node.color }} />
                          </>
                        ) : null}
                        {isGroup ? <circle className="wiki-lg-group-ring" r={node.radius + 3.5} /> : null}
                        {isPinned ? <circle className="wiki-lg-pin-ring" r={node.radius + 3} /> : null}
                        <circle className="wiki-lg-dot" r={node.radius} style={{ fill: node.color }} />
                      </g>
                    </g>
                  );
                })}
              </g>

              <g className="wiki-lg-labels" aria-hidden="true">
                {labels.map((label) => (
                  <text
                    key={label.id}
                    x={label.x}
                    y={label.y}
                    textAnchor={label.anchor}
                    opacity={label.opacity}
                    className={`wiki-lg-label ${label.center ? "wiki-lg-label--center" : ""} ${
                      connectedIds && !connectedIds.has(label.id) ? "is-dim" : ""
                    }`}
                    style={{ fontSize: `${worldFont}px`, strokeWidth: `${worldFont * 0.32}px` }}
                  >
                    {label.text}
                  </text>
                ))}
              </g>
            </g>
          </svg>
        ) : (
          <p className="wiki-empty-copy wiki-ego-empty">Select a page to inspect its neighborhood.</p>
        )}

        {model.center ? (
          <div className="wiki-lg-stage-actions">
            {viewChanged ? (
              <button type="button" className="wiki-lg-mini" onClick={() => setViewState({ ...IDENTITY_VIEW, centerId })}>
                Reset view
              </button>
            ) : null}
            {pinnedCount ? (
              <button type="button" className="wiki-lg-mini" onClick={() => setPinned(new Map())}>
                Unpin {pinnedCount}
              </button>
            ) : null}
          </div>
        ) : null}

        <button
          type="button"
          className="wiki-ego-expand"
          onClick={onOpenFullMap}
          aria-label="Open full interactive knowledge graph"
        >
          Full Map ⤢
        </button>
      </div>

      {model.center ? (
        <div className="wiki-lg-status">
          <p className="wiki-lg-status-text" aria-live="polite">
            {statusParts.join(" · ")}
          </p>
          {model.meetupCount > 0 ? (
            <button type="button" className="wiki-lg-chip" aria-pressed={meetupsExpanded} onClick={toggleMeetups}>
              {meetupsExpanded ? "Group meetups" : `Show ${model.meetupCount} ${model.meetupCount === 1 ? "meetup" : "meetups"}`}
            </button>
          ) : null}
        </div>
      ) : null}

      {model.center ? (
        <ul className="wiki-lg-sr" aria-label="Graph neighbors">
          {model.nodes
            .filter((node) => node.role !== "center")
            .map((node) => (
              <li key={node.id}>
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={() => activateNode(node)}
                >
                  {node.id === MEETUP_GROUP_ID
                    ? `${meetupsExpanded ? "Collapse" : "Expand"} ${node.title}`
                    : `Open ${node.title} (${node.type}${relationText(node) ? `, ${relationText(node)}` : ""})`}
                </button>
              </li>
            ))}
        </ul>
      ) : null}
    </section>
  );
}
