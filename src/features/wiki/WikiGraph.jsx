/**
 * Full Map: an Obsidian-style force-directed graph of the wiki.
 *
 * - Hub-dampened forces (per-kind link strength, degree-scaled charge, collision).
 * - Hover dims non-neighbors; labels use zoom LOD + screen-space collision avoidance.
 * - Click focuses inside the map (no navigation); double-click / Enter / "Open in Reader" navigates.
 * - Drag pins a node; collapsible settings panel persists to localStorage.
 * The camera fits only after the canvas has its real size and never fights the user afterwards.
 */
import ForceGraph from "force-graph";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { parseColor, subscribeToThemeChange } from "./themeTokens.js";
import { getDefaultVisibleTypes } from "./wikiGraphFilters.js";
import { updateLatestValueRef } from "./WikiGraphController.js";
import { buildGraphModel, buildTagGroups, getNeighborhoodIds, matchNodes } from "./wikiGraphData.js";
import {
  computeFitCamera,
  createCollideForce,
  createGravityForce,
  getLabelAlpha,
  getLabelRevealScale,
  getLinkDistance,
  getLinkStrength,
  getNodeCharge,
  getNodeRadius,
  pickDirectionalNode,
  planLabels,
} from "./wikiGraphLayout.js";
import {
  loadGraphSettings,
  resetGraphSettings,
  saveGraphSettings,
} from "./wikiGraphSettings.js";
import { MeetupModeControl, WikiGraphSettingsPanel } from "./WikiGraphSettingsPanel.jsx";
import {
  buildNodeTooltip,
  DIM_NODE_ALPHA,
  drawLabel,
  drawNode,
  getGraphPalette,
  getLinkColor,
  getLinkParticleCount,
  getLinkState,
  getLinkWidth,
  getNodeBaseColor,
  getTruncatedLabel,
  LABEL_FONT_FAMILY,
  LABEL_FONT_PX,
} from "./wikiGraphVisuals.js";

const DEFAULT_VISIBLE_TYPES = getDefaultVisibleTypes();
const DOUBLE_CLICK_MS = 380;
const FOCUS_MAX_ZOOM = 2.2;
const DEFAULT_FIT_MAX_ZOOM = 3;

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function isTypingTarget(target) {
  return Boolean(target?.closest?.("input, textarea, select, [contenteditable='true']"));
}

/** Recomputes the highlighted neighborhood after hover / focus / adjacency changed. */
function updateActive(view) {
  // only highlight a target that is still in the filtered graph; otherwise nothing dims
  const visible = (id) => id != null && view.adjacency.has(id);
  view.activeId = visible(view.hoverId) ? view.hoverId : visible(view.focusedId) ? view.focusedId : null;
  view.activeSet = getNeighborhoodIds(view.adjacency, view.activeId);
}

/**
 * @param {{ graph: { nodes: object[], links: object[] }, selectedId: string | null, onSelectPage: (id: string) => void, visibleTypes?: Set<string>, embeddedInModal?: boolean, onFocusChange?: (id: string | null) => void, onOpenPage?: (id: string) => void }} props
 */
export default function WikiGraph({
  graph,
  selectedId,
  onSelectPage,
  visibleTypes = DEFAULT_VISIBLE_TYPES,
  embeddedInModal = false,
  onFocusChange,
  onOpenPage,
}) {
  const containerRef = useRef(null);
  const instanceRef = useRef(null);
  const searchInputRef = useRef(null);
  const apiRef = useRef({});
  const callbacksRef = useRef({});
  const [settings, setSettings] = useState(loadGraphSettings);
  const [focusedId, setFocusedId] = useState(selectedId ?? null);
  const [pinnedCount, setPinnedCount] = useState(0);
  const [searchFocusTick, setSearchFocusTick] = useState(0);

  const view = useRef({
    focusedId: selectedId ?? null,
    hoverId: null,
    activeId: null,
    activeSet: new Set(),
    adjacency: new Map(),
    matches: new Set(),
    tagColors: new Map(),
    nodes: [],
    settings,
    reducedMotion: false,
    interacted: false,
    pendingRefit: true,
    sized: false,
  }).current;

  // ---- derived data -------------------------------------------------------
  const nodeStore = useMemo(() => new Map(), [graph]);
  const lastMeetupsModeRef = useRef(settings.meetups);
  const filterKey = `${settings.showOrphans}|${settings.showWikiLinks}|${settings.showTopicLinks}|${settings.meetups}`;
  const model = useMemo(
    () =>
      buildGraphModel({
        graph,
        visibleTypes,
        settings: {
          showOrphans: settings.showOrphans,
          showWikiLinks: settings.showWikiLinks,
          showTopicLinks: settings.showTopicLinks,
          meetups: settings.meetups,
        },
        nodeStore,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [graph, visibleTypes, filterKey, nodeStore],
  );
  const matches = useMemo(() => matchNodes(model.nodes, settings.search), [model.nodes, settings.search]);
  const tagModel = useMemo(() => buildTagGroups(graph.nodes), [graph.nodes]);
  const tagColors = useMemo(() => {
    const byTag = new Map(tagModel.groups.map((group) => [group.tag, parseColor(group.color)]));
    const result = new Map();
    for (const [nodeId, tag] of tagModel.tagByNode) {
      const color = byTag.get(tag);
      if (color) result.set(nodeId, color);
    }
    return result;
  }, [tagModel]);

  const focusedNode = focusedId ? model.nodes.find((node) => node.id === focusedId) : null;
  const focusedConnections = focusedId ? (model.adjacency.get(focusedId)?.size ?? 0) : 0;

  // ---- keep render-loop state current ------------------------------------
  useLayoutEffect(() => {
    view.settings = settings;
    view.focusedId = focusedId;
    view.adjacency = model.adjacency;
    view.matches = matches;
    view.tagColors = tagColors;
    view.nodes = model.nodes;
    updateActive(view);
    apiRef.current.requestRedraw?.();
  }, [view, settings, focusedId, model, matches, tagColors]);

  useEffect(() => {
    updateLatestValueRef(callbacksRef, { onSelectPage, onOpenPage, onFocusChange });
  }, [onSelectPage, onOpenPage, onFocusChange]);

  const updateSettings = useCallback((patch) => {
    setSettings((current) => ({ ...current, ...patch }));
  }, []);

  useEffect(() => {
    saveGraphSettings(settings);
  }, [settings]);

  // ---- controller: create the ForceGraph instance once --------------------
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    view.reducedMotion = reducedQuery.matches;
    const duration = (ms) => (view.reducedMotion ? 0 : ms);
    let disposed = false;
    let lastClick = { id: null, at: 0 };
    let refitTimer = null;
    let focusFitTimer = null;
    let positionFrame = null;

    const instance = ForceGraph()(container)
      .backgroundColor("rgba(0,0,0,0)")
      .nodeId("id")
      .nodeLabel((node) => buildNodeTooltip(node))
      .nodeRelSize(1)
      .nodeVal((node) => (node.r ?? 3) ** 2)
      .nodeCanvasObjectMode(() => "replace")
      .nodeCanvasObject((node, ctx, scale) => {
        const palette = getGraphPalette();
        const dimming = view.matches.size > 0 || view.activeId != null;
        const isMatch = view.matches.has(node.id);
        const bright = !dimming || isMatch || view.activeSet.has(node.id);
        const isFocus = node.id === view.focusedId;
        const isHover = node.id === view.hoverId;
        drawNode(ctx, node, {
          color: isFocus
            ? palette.selected
            : getNodeBaseColor(node, palette, { colorBy: view.settings.colorBy, tagColors: view.tagColors }),
          alpha: bright ? 1 : DIM_NODE_ALPHA,
          ring: isFocus || isHover || isMatch,
          ringColor: isMatch && !isFocus ? palette.accentRing : palette.selectedRing,
          pinned: node.fx != null,
          scale,
        });
      })
      .nodePointerAreaPaint((node, color, ctx, scale) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(node.x, node.y, Math.max(node.r, 7 / scale), 0, Math.PI * 2);
        ctx.fill();
      })
      .linkColor((link) => getLinkColor(link, getLinkState(link, view.matches.size ? null : view.activeId)))
      .linkWidth((link) =>
        getLinkWidth(link, getLinkState(link, view.matches.size ? null : view.activeId), view.settings.linkThickness),
      )
      .linkDirectionalArrowRelPos(1)
      .linkDirectionalParticleWidth(1.8)
      .linkDirectionalParticleSpeed(0.006)
      .d3AlphaDecay(0.03)
      .d3VelocityDecay(0.38)
      .cooldownTicks(260)
      .minZoom(0.08)
      .maxZoom(8)
      .enableNodeDrag(true)
      .onNodeHover((node) => {
        view.hoverId = node ? node.id : null;
        updateActive(view);
        container.style.cursor = node ? "pointer" : "";
        apiRef.current.requestRedraw?.();
      })
      .onNodeDragEnd((node) => {
        node.fx = node.x;
        node.fy = node.y;
        apiRef.current.syncPinned?.();
      })
      .onNodeClick((node) => {
        const now = performance.now();
        const isDouble = lastClick.id === node.id && now - lastClick.at < DOUBLE_CLICK_MS;
        lastClick = { id: node.id, at: now };
        if (isDouble) {
          lastClick = { id: null, at: 0 };
          window.clearTimeout(focusFitTimer);
          if (node.fx != null) {
            apiRef.current.unpin?.(node);
          } else {
            apiRef.current.open?.(node.id);
          }
          return;
        }
        apiRef.current.focus?.(node.id, { delayFit: true });
      })
      .onNodeRightClick((node, event) => {
        event.preventDefault();
        apiRef.current.unpin?.(node);
      })
      .onEngineStop(() => {
        if (disposed) return;
        if (!view.interacted || view.pendingRefit) {
          view.pendingRefit = false;
          apiRef.current.fitDefault?.(450);
        }
      });

    instance.d3Force("center", null);
    instance.d3Force("gravity", createGravityForce(
        () => view.settings.center,
        () => (container.clientWidth || 1) / (container.clientHeight || 1),
      ));
    instance.d3Force("collide", createCollideForce((node) => node.r ?? 3, 2.5));
    instanceRef.current = instance;
    if (import.meta.env.DEV) window.__wikiGraph = instance; // dev-only handle for visual checks

    // --- forces ---
    const applyForces = () => {
      const { repel, linkForce, linkDistance } = view.settings;
      instance.d3Force("charge")?.strength((node) => getNodeCharge(node.fdeg, repel)).distanceMax(520);
      instance
        .d3Force("link")
        ?.distance((link) => getLinkDistance(link, linkDistance))
        .strength((link) => getLinkStrength(link, link.source?.fdeg, link.target?.fdeg, linkForce));
    };

    // --- redraw (force-graph pauses redraw while idle) ---
    const requestRedraw = () => {
      if (disposed) return;
      instance.zoom(instance.zoom());
    };

    // --- camera ---
    const fitIds = (ids, { ms = 450, maxZoom = DEFAULT_FIT_MAX_ZOOM } = {}) => {
      if (!view.sized) return;
      const nodes = instance.graphData().nodes.filter((node) => (ids ? ids.has(node.id) : true));
      const width = instance.width();
      const height = instance.height();
      const camera = computeFitCamera(
        nodes.map((node) => ({ x: node.x, y: node.y, r: node.r })),
        { width, height, padding: Math.min(70, Math.min(width, height) * 0.14), minZoom: 0.12, maxZoom },
      );
      if (!camera) return;
      instance.centerAt(camera.x, camera.y, duration(ms));
      instance.zoom(camera.zoom, duration(ms));
    };

    const neighborhoodIds = () =>
      view.focusedId && view.adjacency.has(view.focusedId) ? getNeighborhoodIds(view.adjacency, view.focusedId) : null;

    const fitDefault = (ms = 450) => fitIds(neighborhoodIds(), { ms, maxZoom: DEFAULT_FIT_MAX_ZOOM });

    // --- selection / pinning ---
    const syncPinned = () => {
      setPinnedCount(instance.graphData().nodes.filter((node) => node.fx != null).length);
    };

    const focus = (id, { fit = true, notify = true, delayFit = false } = {}) => {
      view.focusedId = id;
      updateActive(view);
      setFocusedId(id);
      if (notify) callbacksRef.current.onFocusChange?.(id);
      window.clearTimeout(focusFitTimer);
      if (fit) {
        // wait out the double-click window so the second click still lands on a stationary node
        focusFitTimer = window.setTimeout(
          () => fitIds(neighborhoodIds(), { ms: 450, maxZoom: FOCUS_MAX_ZOOM }),
          delayFit ? DOUBLE_CLICK_MS + 30 : 0,
        );
      }
      requestRedraw();
    };

    const open = (id) => {
      (callbacksRef.current.onOpenPage ?? callbacksRef.current.onSelectPage)?.(id);
    };

    const unpin = (node) => {
      node.fx = undefined;
      node.fy = undefined;
      syncPinned();
      instance.d3ReheatSimulation();
    };

    const unpinAll = () => {
      for (const node of instance.graphData().nodes) {
        node.fx = undefined;
        node.fy = undefined;
      }
      syncPinned();
      instance.d3ReheatSimulation();
    };

    // --- label pass: constant screen size, zoom LOD, collision avoidance ---
    instance.onRenderFramePost((ctx, scale) => {
      const nodes = view.nodes;
      if (nodes.length === 0) return;

      const width = instance.width();
      const height = instance.height();
      const topLeft = instance.screen2GraphCoords(0, 0);
      const bottomRight = instance.screen2GraphCoords(width, height);
      const margin = 24 / scale;
      const fontSize = LABEL_FONT_PX / scale;
      const { textFade } = view.settings;
      const dimming = view.matches.size > 0 || view.activeId != null;
      const palette = getGraphPalette();

      ctx.font = `${LABEL_FONT_PX}px ${LABEL_FONT_FAMILY}`;
      const items = [];
      const alphaById = new Map();

      for (const node of nodes) {
        if (node.x == null) continue;
        if (node.x < topLeft.x - margin || node.x > bottomRight.x + margin) continue;
        if (node.y < topLeft.y - margin || node.y > bottomRight.y + margin) continue;

        const isFocus = node.id === view.focusedId;
        const isHover = node.id === view.hoverId;
        const isMatch = view.matches.has(node.id);
        const isActive = view.activeSet.has(node.id);
        const forced = isFocus || isHover;
        const bright = !dimming || isMatch || isActive;

        let alpha = 1;
        if (!forced) {
          if (!bright) continue;
          const reveal = getLabelRevealScale(node.fdeg, textFade) * (isMatch ? 0.25 : isActive ? 0.55 : 1);
          alpha = getLabelAlpha(scale, reveal);
          if (alpha < 0.03) continue;
        }

        const text = getTruncatedLabel(node.shortLabel ?? node.label);
        if (node.labelText !== text) {
          node.labelText = text;
          node.labelWidth = ctx.measureText(text).width;
        }
        const boxWidth = node.labelWidth / scale + 4 / scale;
        const boxHeight = fontSize * 1.3;
        const centerY = node.y + node.r + fontSize * 0.85;
        items.push({
          id: node.id,
          x: node.x - boxWidth / 2,
          y: centerY - boxHeight / 2,
          width: boxWidth,
          height: boxHeight,
          forced,
          priority: (isMatch ? 1e5 : 0) + (isActive ? 1e4 : 0) + (node.fdeg ?? 0),
          node,
          centerY,
          text,
        });
        alphaById.set(node.id, alpha);
      }

      const itemsById = new Map(items.map((entry) => [entry.id, entry]));
      for (const id of planLabels(items)) {
        const item = itemsById.get(id);
        drawLabel(ctx, { x: item.node.x, y: item.centerY }, item.text, {
          scale,
          alpha: alphaById.get(id),
          color: palette.labelText,
          halo: palette.labelHalo,
          bold: item.forced,
        });
      }
    });

    // --- sizing ---
    const resize = () => {
      const bounds = container.getBoundingClientRect();
      if (bounds.width < 2 || bounds.height < 2) return;
      instance.width(bounds.width);
      instance.height(bounds.height);
      const firstSize = !view.sized;
      view.sized = true;
      if (firstSize && instance.graphData().nodes.some((node) => node.x != null)) {
        fitDefault(0);
      } else if (!view.interacted) {
        window.clearTimeout(refitTimer);
        refitTimer = window.setTimeout(() => fitDefault(0), 120);
      }
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    resize();

    // force-graph's d3-zoom stops wheel/pointer propagation at the canvas, so listen in the
    // capture phase; only input on the canvas itself moves the camera (not the panels).
    const markInteracted = (event) => {
      if (!(event.target instanceof HTMLCanvasElement)) return;
      view.interacted = true;
      view.pendingRefit = false; // the user took the camera: don't auto-fit over it when the layout settles
      window.clearTimeout(refitTimer);
      // A click's delayed focus fit is scheduled after its own pointerdown, so this only
      // cancels a pending fit when new camera input (wheel, pan, another press) follows it.
      window.clearTimeout(focusFitTimer);
    };
    container.addEventListener("pointerdown", markInteracted, { capture: true });
    container.addEventListener("wheel", markInteracted, { capture: true, passive: true });

    const onMotionChange = () => {
      view.reducedMotion = reducedQuery.matches;
      instance.d3AlphaDecay(view.reducedMotion ? 0.12 : 0.03);
      instance.warmupTicks(view.reducedMotion ? 300 : 90);
      apiRef.current.refreshParticles?.();
    };
    reducedQuery.addEventListener("change", onMotionChange);
    instance.d3AlphaDecay(view.reducedMotion ? 0.12 : 0.03);
    instance.warmupTicks(view.reducedMotion ? 300 : 90);

    const unsubscribeTheme = subscribeToThemeChange(() => {
      requestRedraw();
    });

    // --- keyboard: "/" search, Enter opens, arrows walk the graph ---
    const onKeyDown = (event) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target;
      if (event.key === "/" && !isTypingTarget(target)) {
        event.preventDefault();
        event.stopImmediatePropagation();
        apiRef.current.focusSearch?.();
        return;
      }
      const onSurface =
        target === document.body ||
        target === container ||
        target?.getAttribute?.("role") === "dialog";
      if (!onSurface) return;

      if (event.key === "Enter" && view.focusedId) {
        event.preventDefault();
        open(view.focusedId);
        return;
      }
      const directions = {
        ArrowLeft: { x: -1, y: 0 },
        ArrowRight: { x: 1, y: 0 },
        ArrowUp: { x: 0, y: -1 },
        ArrowDown: { x: 0, y: 1 },
      };
      const direction = directions[event.key];
      if (!direction) return;
      event.preventDefault();
      const nodes = instance.graphData().nodes;
      const origin = nodes.find((node) => node.id === view.focusedId);
      const pool = origin
        ? nodes.filter((node) => view.adjacency.get(origin.id)?.has(node.id))
        : [...nodes].sort((a, b) => (b.fdeg ?? 0) - (a.fdeg ?? 0)).slice(0, 1);
      const next = origin ? pickDirectionalNode(origin, pool, direction) : pool[0];
      if (next) focus(next.id);
    };
    // capture: the Wiki page has its own "/" handler that must not steal the key while the map is open
    document.addEventListener("keydown", onKeyDown, true);

    apiRef.current = {
      requestRedraw,
      applyForces,
      fitDefault,
      fitIds,
      focus,
      open,
      unpin,
      unpinAll,
      syncPinned,
      focusSearch: () => {
        // the settings panel reopens Filters and focuses Search once it is visible
        setSettings((current) => ({ ...current, panelOpen: true }));
        setSearchFocusTick((tick) => tick + 1);
      },
      refreshParticles: () => {
        instance.linkDirectionalParticles((link) =>
          getLinkParticleCount(getLinkState(link, view.focusedId), {
            animate: view.settings.animate,
            reducedMotion: view.reducedMotion,
          }),
        );
      },
      waitForPositions: (callback) => {
        window.cancelAnimationFrame(positionFrame);
        let tries = 0;
        const poll = () => {
          if (disposed) return;
          if (instance.graphData().nodes.some((node) => node.x != null) || tries > 30) {
            callback();
            return;
          }
          tries += 1;
          positionFrame = window.requestAnimationFrame(poll);
        };
        poll();
      },
    };

    return () => {
      disposed = true;
      window.clearTimeout(refitTimer);
      window.clearTimeout(focusFitTimer);
      window.cancelAnimationFrame(positionFrame);
      resizeObserver.disconnect();
      reducedQuery.removeEventListener("change", onMotionChange);
      container.removeEventListener("pointerdown", markInteracted, { capture: true });
      container.removeEventListener("wheel", markInteracted, { capture: true });
      document.removeEventListener("keydown", onKeyDown, true);
      unsubscribeTheme();
      instance._destructor?.();
      container.replaceChildren();
      container.style.cursor = "";
      instanceRef.current = null;
      apiRef.current = {};
    };
  }, [view]);

  // ---- push data into the instance ----------------------------------------
  useEffect(() => {
    const instance = instanceRef.current;
    if (!instance) return;
    for (const node of model.nodes) {
      node.r = getNodeRadius(node.fdeg, view.settings.nodeSize);
    }
    apiRef.current.applyForces?.();
    instance.graphData({ nodes: model.nodes, links: model.links });
    apiRef.current.refreshParticles?.();
    setPinnedCount(model.nodes.filter((node) => node.fx != null).length);
    // Meetup mode swaps hundreds of links, so the camera follows that change once even
    // after the user has panned. Other filter changes never move a camera the user took.
    if (lastMeetupsModeRef.current !== settings.meetups) {
      lastMeetupsModeRef.current = settings.meetups;
      view.interacted = false;
    }
    view.pendingRefit = !view.interacted;
    apiRef.current.waitForPositions?.(() => {
      if (!view.interacted) apiRef.current.fitDefault?.(0);
    });
  }, [model, view, settings.meetups]);

  // ---- display / force settings -------------------------------------------
  const { nodeSize, arrows, linkThickness, repel, linkForce, linkDistance, center, animate } = settings;
  useEffect(() => {
    const instance = instanceRef.current;
    if (!instance) return;
    for (const node of model.nodes) {
      node.r = getNodeRadius(node.fdeg, nodeSize);
    }
    instance
      .nodeVal((node) => (node.r ?? 3) ** 2)
      .linkWidth((link) =>
        getLinkWidth(link, getLinkState(link, view.matches.size ? null : view.activeId), linkThickness),
      )
      .linkDirectionalArrowLength(arrows ? 3.4 + linkThickness : 0)
      .linkDirectionalArrowColor((link) =>
        getLinkColor(link, getLinkState(link, view.matches.size ? null : view.activeId) === "dim" ? "dim" : "highlight"),
      );
    apiRef.current.requestRedraw?.();
  }, [nodeSize, arrows, linkThickness, model.nodes, view]);

  useEffect(() => {
    const instance = instanceRef.current;
    if (!instance) return;
    apiRef.current.applyForces?.();
    instance.d3ReheatSimulation();
  }, [repel, linkForce, linkDistance, center, nodeSize]);

  useEffect(() => {
    apiRef.current.refreshParticles?.();
  }, [animate, focusedId, model]);

  // external selection change (rare): follow it
  const lastSelectedRef = useRef(selectedId);
  useEffect(() => {
    if (lastSelectedRef.current === selectedId) return;
    lastSelectedRef.current = selectedId;
    apiRef.current.focus?.(selectedId ?? null);
  }, [selectedId]);

  // announce the initial focus to the parent once
  useEffect(() => {
    callbacksRef.current.onFocusChange?.(selectedId ?? null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const focusFirstMatch = () => {
    const best = model.nodes
      .filter((node) => matches.has(node.id))
      .sort((a, b) => (b.fdeg ?? 0) - (a.fdeg ?? 0))[0];
    if (best) apiRef.current.focus?.(best.id);
  };

  const frameClassName = ["wiki-graph-frame", embeddedInModal ? "wiki-graph-frame--modal" : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={frameClassName}>
      <div
        ref={containerRef}
        className="wiki-graph-canvas"
        role="group"
        tabIndex={0}
        aria-label="Wiki link graph. Arrow keys move between nodes, Enter opens the focused page, slash searches."
      />

      <div className="wiki-graph-controls">
        <div className="wiki-graph-fit-controls">
          <button
            type="button"
            aria-label="Fit selected graph neighborhood"
            onClick={() => apiRef.current.fitDefault?.(350)}
          >
            Focus
          </button>
          <button
            type="button"
            aria-label="Fit all visible graph nodes"
            onClick={() => apiRef.current.fitIds?.(null, { ms: 350 })}
          >
            All
          </button>
          {pinnedCount > 0 ? (
            <button type="button" aria-label="Unpin all pinned nodes" onClick={() => apiRef.current.unpinAll?.()}>
              Unpin {pinnedCount}
            </button>
          ) : null}
        </div>
        <MeetupModeControl
          className="wiki-graph-meetup-quick"
          value={settings.meetups}
          onChange={(meetups) => updateSettings({ meetups })}
        />
      </div>

      <WikiGraphSettingsPanel
        settings={settings}
        onChange={updateSettings}
        onReset={() => setSettings((current) => resetGraphSettings(current))}
        groups={tagModel.groups}
        matchCount={matches.size}
        searchInputRef={searchInputRef}
        searchFocusTick={searchFocusTick}
        pinnedCount={pinnedCount}
        onUnpinAll={() => apiRef.current.unpinAll?.()}
        onFocusFirstMatch={focusFirstMatch}
      />

      <p className="wiki-graph-sr" aria-live="polite">
        {focusedNode
          ? `Focused ${focusedNode.label}, ${focusedConnections} connection${focusedConnections === 1 ? "" : "s"} in view.`
          : ""}
      </p>
    </div>
  );
}
