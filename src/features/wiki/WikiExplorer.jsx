import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  buildWikiExplorerSearch,
  buildWikiPath,
  parseWikiExplorerSearch,
  WIKI_EXPLORER_TYPE_ALL,
} from "../../app/routes.js";
import RouteLink from "../../components/RouteLink.jsx";
import ArchiveShell from "../archive/ArchiveShell.jsx";
import { CATALOG_MORE_TAB, getCatalogTabs, groupPagesByType, pageMatchesCatalogTab } from "./wikiCatalogGroups.js";
import { getCatalogMetric, normalizeCatalogSort, sortPages, WIKI_SORT_OPTIONS, getPageDateKey } from "./wikiCatalogSort.js";
import { resolveGraphFocusId, toggleVisibleType, WIKI_GRAPH_TYPE_LIST } from "./wikiGraphFilters.js";
import { WikiContextRail } from "./WikiContextRail.jsx";
import { WikiDetail } from "./WikiDetail.jsx";
import { WikiFullGraphModal } from "./WikiFullGraphModal.jsx";
import { WikiHistoryTrail } from "./WikiHistoryTrail.jsx";
import { HighlightedText, HighlightSegments } from "./WikiHighlight.jsx";
import { WikiPaneDrawer } from "./WikiPaneDrawer.jsx";
import { WikiQuickSwitcher } from "./WikiQuickSwitcher.jsx";
import { WikiTagPane } from "./WikiTagPane.jsx";
import { WIKI_GRAPH_TYPES } from "./wikiGraphTypes.js";
import {
  getHistoryReach,
  getRecentIds,
  getSessionStorage,
  getTrail,
  pushVisit,
  readHistory,
  writeHistory,
} from "./wikiHistory.js";
import { hasOpenModal, isPlainKey, isTypingTarget, stepIndex } from "./wikiKeyboard.js";
import { getWikiTypeColor } from "./wikiLocalGraph.js";
import { getShortTitle } from "./wikiPageLabels.js";
import { getBodySnippet, searchPages } from "./wikiSearch.js";
import { buildTagCounts, getTypeDuplicateTags } from "./wikiTags.js";
import { filterTopicsByExplorerState, getSelectedTopicFilterIds } from "./wikiTopicFilters.js";
import { TOPIC_RESULTS_ID, WikiTopicHitsLink, WikiTopicResults } from "./WikiTopicResults.jsx";
import { pickRandomPage } from "./wikiSurprise.js";
import { useWikiLayout } from "./useWikiLayout.js";

const TYPE_LABEL_OVERRIDES = {
  meetup: "Meetups",
  entity: "Entities",
  concept: "Concepts",
  comparison: "Comparisons",
  query: "Queries",
  summary: "Source records",
  [CATALOG_MORE_TAB]: "More",
};

function getGroupLabel(type) {
  return TYPE_LABEL_OVERRIDES[type] ?? getPageTypeLabel(type);
}

const ALL = WIKI_EXPLORER_TYPE_ALL;
const SEARCH_INPUT_KEY = "/";
/** Source records are bulky and rarely the target, so their section starts folded. */
const DEFAULT_COLLAPSED_TYPES = new Set(["summary"]);
const GO_TOP_CHORD_MS = 700;

function getPageTypeLabel(type) {
  return type.replace(/-/g, " ");
}

/**
 * Picks a sensible default wiki page for first load: the newest meetup that
 * already links into the wiki, so the graph opens on a populated node.
 * Prefers on-graph types over source records, which are hidden from the
 * force-graph legend.
 * @param {Array<{ type: string }>} pages
 * @returns {object | null}
 */
function getDefaultWikiPage(pages) {
  const graphTypes = new Set(WIKI_GRAPH_TYPE_LIST);
  const meetups = pages
    .filter((page) => page.type === "meetup")
    .sort((a, b) => getPageDateKey(b).localeCompare(getPageDateKey(a)));

  return (
    meetups.find((page) => page.outgoingIds?.length) ??
    meetups[0] ??
    pages.find((page) => graphTypes.has(page.type)) ??
    pages[0] ??
    null
  );
}

function getShortcutLabel() {
  const platform = typeof navigator === "undefined" ? "" : (navigator.userAgentData?.platform ?? navigator.platform ?? "");
  return /mac|iphone|ipad/i.test(platform) ? "⌘K" : "Ctrl K";
}

function WikiLoading({ onOpenRoute, error, onRetry }) {
  return (
    <ArchiveShell onOpenRoute={onOpenRoute} shellClassName="shell--wiki" activePath="/wiki">
      <main id="main-content" tabIndex={-1} className="wiki-shell">
        <section className="wiki-loading">
          <h2>{error ? "The Wiki couldn’t load." : "Loading wiki…"}</h2>
          {error ? <>
            <p>Check your connection and try again.</p>
            <button className="wiki-retry" onClick={onRetry}>Try again</button>
          </> : <p role="status">Gathering pages and connections.</p>}
        </section>
      </main>
    </ArchiveShell>
  );
}


function WikiCatalogItem({ page, selected, sort, query, tabStop, onFocusItem, onOpenRoute }) {
  const metric = getCatalogMetric(page, sort);
  const dotColor = getWikiTypeColor(page.type);
  const shortTitle = getShortTitle(page);
  const snippet = query ? getBodySnippet(page, query) : null;

  return (
    <RouteLink
      to={buildWikiPath(page.id)}
      onOpenRoute={onOpenRoute}
      className={`wiki-catalog-item ${selected ? "wiki-catalog-item--selected" : ""}`}
      aria-label={`Open ${page.title} wiki page`}
      aria-current={selected ? "page" : undefined}
      title={page.title}
      tabIndex={tabStop ? 0 : -1}
      onFocus={() => onFocusItem(page.id)}
      data-catalog-stop=""
      data-catalog-position={page.id}
    >
      <span className="wiki-catalog-item-copy">
        <span
          className="wiki-catalog-item-dot"
          style={{ backgroundColor: dotColor }}
          aria-hidden="true"
        />
        <span className="wiki-catalog-item-text">
          <strong>
            <HighlightedText text={shortTitle} query={query} />
          </strong>
          {snippet ? (
            <small className="wiki-catalog-snippet">
              <HighlightSegments segments={snippet} />
            </small>
          ) : null}
        </span>
      </span>
      {metric ? (
        <span
          className="wiki-catalog-counts"
          aria-label={`${metric.count} ${metric.unit}`}
          title={`${metric.count} ${metric.unit}`}
        >
          <strong>{metric.count}</strong>
        </span>
      ) : null}
    </RouteLink>
  );
}

function WikiIndexTabs({ tabs, activeTab, counts, onSelectType }) {
  return (
    <div className="wiki-index-tabs" role="tablist" aria-label="Browse wiki page types">
      {[ALL, ...tabs].map((type) => {
        const isActive = type === activeTab;
        const count = counts.get(type) ?? 0;

        if (!isActive && type !== ALL && count === 0) {
          return null;
        }

        return (
          <button
            key={type}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`wiki-index-tab ${isActive ? "wiki-index-tab--active" : ""}`}
            onClick={() => onSelectType(type)}
          >
            <span>{type === ALL ? "All" : getGroupLabel(type)}</span>
            <strong>{count}</strong>
          </button>
        );
      })}
    </div>
  );
}

function WikiCatalogSection({
  group,
  collapsed,
  onToggle,
  selectedPageId,
  tabStopId,
  sort,
  query,
  onFocusItem,
  onOpenRoute,
}) {
  const color =
    WIKI_GRAPH_TYPES.find((graphType) => graphType.type === group.type)?.cssColor ??
    "var(--graph-node-default)";
  const listId = `wiki-index-list-${group.type}`;

  return (
    <section className="wiki-index-section" aria-labelledby={`wiki-index-${group.type}`}>
      <h3 className="wiki-index-section-heading" id={`wiki-index-${group.type}`}>
        <button
          type="button"
          className="wiki-index-section-toggle"
          aria-expanded={collapsed ? "false" : "true"}
          aria-controls={listId}
          onClick={() => onToggle(group.type)}
          data-catalog-stop=""
        >
          <span className="wiki-catalog-group-chevron" aria-hidden="true">
            {collapsed ? "▸" : "▾"}
          </span>
          <span
            className="wiki-catalog-group-dot"
            style={{ backgroundColor: color }}
            aria-hidden="true"
          />
          <span className="wiki-catalog-group-label">{getGroupLabel(group.type)}</span>
          <span className="wiki-catalog-group-count">{group.pages.length}</span>
        </button>
      </h3>
      {collapsed ? null : (
        <div className="wiki-catalog-group-list" id={listId}>
          {group.pages.map((page) => (
            <WikiCatalogItem
              key={page.id}
              page={page}
              selected={page.id === selectedPageId}
              sort={sort}
              query={query}
              tabStop={page.id === tabStopId}
              onFocusItem={onFocusItem}
              onOpenRoute={onOpenRoute}
            />
          ))}
        </div>
      )}
    </section>
  );
}

function getInitialStateFromSearch(search) {
  return parseWikiExplorerSearch(search);
}

export default function WikiExplorer({ manifest, error, onRetry, focusedWikiId, search = "", onOpenRoute }) {
  const initial = useMemo(() => getInitialStateFromSearch(search), [search]);
  const [query, setQuery] = useState(initial.query);
  const [typeFilter, setTypeFilter] = useState(initial.typeFilter);
  const [tagFilter, setTagFilter] = useState(initial.tagFilter);
  const [entityFilters, setEntityFilters] = useState(initial.entityFilters);
  const [conceptFilters, setConceptFilters] = useState(initial.conceptFilters);
  const [sort, setSort] = useState(initial.sort);
  const [visibleTypes, setVisibleTypes] = useState(initial.visibleTypes);
  const [selectedId, setSelectedId] = useState(focusedWikiId ?? null);
  const [isFullGraphOpen, setIsFullGraphOpen] = useState(false);
  const [isSwitcherOpen, setIsSwitcherOpen] = useState(false);
  // Below the "wide" layout the catalog is a slide-over drawer (a full-height
  // sheet on phones) and, on phones, the rail is a bottom sheet.
  const [mode, workspaceRef] = useWikiLayout();
  const [isCatalogOpen, setIsCatalogOpen] = useState(false);
  const [isContextOpen, setIsContextOpen] = useState(false);
  const [isContextMounted, setIsContextMounted] = useState(false);
  const [contextTab, setContextTab] = useState("article");
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const pendingSearchFocusRef = useRef(false);
  const [collapseOverrides, setCollapseOverrides] = useState({});
  const [tabStopId, setTabStopId] = useState(null);
  const [visits, setVisits] = useState([]);
  const [navAnnouncement, setNavAnnouncement] = useState("");
  const lastSyncedSearchRef = useRef(search);
  const searchInputRef = useRef(null);
  const catalogRef = useRef(null);
  const catalogListRef = useRef(null);
  const lastGRef = useRef(0);
  const [topicJumpRequest, setTopicJumpRequest] = useState(0);
  const handledJumpRef = useRef(0);
  const pages = manifest?.pages ?? [];
  const activeSort = normalizeCatalogSort(sort);

  useEffect(() => {
    setSelectedId(focusedWikiId ?? null);
    setIsCatalogOpen(false);
    setIsContextOpen(false);
    setContextTab("article");
  }, [focusedWikiId]);

  useEffect(() => {
    // Leaving a layout mode drops any sheet that only exists in it.
    setIsCatalogOpen(false);
    setIsContextOpen(false);
    if (mode !== "tablet") setContextTab("article");
  }, [mode]);

  useEffect(() => {
    // Keep the sheet's contents mounted through its slide-out, then release the graph.
    if (isContextOpen) {
      setIsContextMounted(true);
      return undefined;
    }
    const timer = setTimeout(() => setIsContextMounted(false), 280);
    return () => clearTimeout(timer);
  }, [isContextOpen]);

  useEffect(() => {
    // After the drawer opens (and its focus trap has run), land in the search field.
    if (isCatalogOpen && pendingSearchFocusRef.current) {
      pendingSearchFocusRef.current = false;
      searchInputRef.current?.focus();
      searchInputRef.current?.select();
    }
  }, [isCatalogOpen]);

  useEffect(() => {
    setVisits(readHistory(getSessionStorage()));
  }, []);

  useEffect(() => {
    if (!focusedWikiId || !manifest?.pagesById?.[focusedWikiId]) {
      return;
    }
    setVisits((current) => {
      const next = pushVisit(current, focusedWikiId);
      if (next !== current) {
        writeHistory(getSessionStorage(), next);
      }
      return next;
    });
  }, [focusedWikiId, manifest]);

  useEffect(() => {
    const next = getInitialStateFromSearch(search);
    if (search === lastSyncedSearchRef.current) {
      return;
    }
    lastSyncedSearchRef.current = search;
    setQuery(next.query);
    setTypeFilter(next.typeFilter);
    setTagFilter(next.tagFilter);
    setEntityFilters(next.entityFilters);
    setConceptFilters(next.conceptFilters);
    setSort(next.sort);
    setVisibleTypes(next.visibleTypes);
  }, [search]);

  useEffect(() => {
    const nextSearch = buildWikiExplorerSearch({
      query,
      typeFilter,
      tagFilter,
      entityFilters,
      conceptFilters,
      sort,
      visibleTypes,
    });
    if (nextSearch === lastSyncedSearchRef.current) {
      return;
    }
    lastSyncedSearchRef.current = nextSearch;
    onOpenRoute(buildWikiPath(focusedWikiId), { replace: true, search: nextSearch });
  }, [
    query,
    typeFilter,
    tagFilter,
    entityFilters,
    conceptFilters,
    sort,
    visibleTypes,
    focusedWikiId,
    onOpenRoute,
  ]);

  const { tabs: catalogTabs, folded: foldedTypes } = useMemo(() => getCatalogTabs(pages), [pages]);
  const hiddenTypeTags = useMemo(() => getTypeDuplicateTags(pages), [pages]);
  const sortedPages = useMemo(() => sortPages(pages, activeSort), [pages, activeSort]);
  const searchResult = useMemo(
    () => searchPages(sortedPages, query, manifest?.pagesById ?? {}),
    [sortedPages, query, manifest],
  );
  const searchedPages = searchResult.pages;
  // Tab counts and tag chips each ignore their own filter, so they stay useful as you narrow.
  const tagScopedPages = useMemo(
    () => (tagFilter === ALL ? searchedPages : searchedPages.filter((page) => page.tags.includes(tagFilter))),
    [searchedPages, tagFilter],
  );
  const typeScopedPages = useMemo(
    () => searchedPages.filter((page) => pageMatchesCatalogTab(page, typeFilter, foldedTypes, ALL)),
    [searchedPages, typeFilter, foldedTypes],
  );
  const filteredPages = useMemo(
    () => tagScopedPages.filter((page) => pageMatchesCatalogTab(page, typeFilter, foldedTypes, ALL)),
    [tagScopedPages, typeFilter, foldedTypes],
  );
  const tabCounts = useMemo(() => {
    const counts = new Map([[ALL, tagScopedPages.length]]);
    for (const page of tagScopedPages) {
      const key = foldedTypes.has(page.type) ? CATALOG_MORE_TAB : page.type;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    return counts;
  }, [tagScopedPages, foldedTypes]);
  const tagCounts = useMemo(
    () => buildTagCounts(typeScopedPages, { hidden: hiddenTypeTags, activeTag: tagFilter === ALL ? "" : tagFilter }),
    [typeScopedPages, hiddenTypeTags, tagFilter],
  );
  const groupedPages = useMemo(
    () =>
      groupPagesByType(filteredPages, new Set(pages.map((page) => page.type)), {
        preserveFirstMatchOrder: Boolean(query.trim()),
      }),
    [filteredPages, pages, query],
  );
  const filteredTopics = useMemo(
    () =>
      filterTopicsByExplorerState(manifest?.topics ?? [], {
        query,
        entityFilters,
        conceptFilters,
      }),
    [manifest, query, entityFilters, conceptFilters],
  );
  const activeTopicFilterIds = useMemo(
    () => getSelectedTopicFilterIds({ entityFilters, conceptFilters }),
    [entityFilters, conceptFilters],
  );
  const shouldShowTopicResults = Boolean(query || activeTopicFilterIds.length > 0);
  const activeTypeTab = foldedTypes.has(typeFilter) ? CATALOG_MORE_TAB : typeFilter;

  const isGroupCollapsed = useCallback(
    (type) =>
      collapseOverrides[type] ??
      (DEFAULT_COLLAPSED_TYPES.has(type) && typeFilter !== type && !query.trim() && tagFilter === ALL),
    [collapseOverrides, typeFilter, query, tagFilter],
  );
  const toggleGroup = useCallback(
    (type) => setCollapseOverrides((current) => ({ ...current, [type]: !isGroupCollapsed(type) })),
    [isGroupCollapsed],
  );

  const selectPage = useCallback((id) => {
    setSelectedId(id);
    onOpenRoute(buildWikiPath(id, lastSyncedSearchRef.current));
  }, [onOpenRoute]);

  const filterTopicsForPage = useCallback((page) => {
    if (page.type === "entity") {
      setEntityFilters((current) => [...new Set([...current, page.id])].sort());
    } else if (page.type === "concept") {
      setConceptFilters((current) => [...new Set([...current, page.id])].sort());
    }
  }, []);

  const handleToggleType = useCallback((type) => {
    setVisibleTypes((current) => toggleVisibleType(current, type));
  }, []);

  const clearFilters = useCallback(() => {
    setQuery("");
    setTypeFilter(ALL);
    setTagFilter(ALL);
    setEntityFilters([]);
    setConceptFilters([]);
  }, []);

  const handleSurprise = useCallback(() => {
    const pick = pickRandomPage(pages, { excludeId: selectedId });
    if (pick) {
      setSelectedId(pick.id);
      onOpenRoute(buildWikiPath(pick.id, lastSyncedSearchRef.current));
    }
  }, [pages, selectedId, onOpenRoute]);

  const jumpToTopicResults = useCallback(() => {
    const scrollToResults = () => {
      const target = document.getElementById(TOPIC_RESULTS_ID);
      if (target) {
        target.scrollIntoView({ block: "start" });
        target.focus({ preventScroll: true });
      }
    };
    // Results live in the article; a catalog drawer or the Graph tab would be covering them.
    setContextTab("article");
    if (isCatalogOpen) {
      setIsCatalogOpen(false);
      setTimeout(scrollToResults, 60);
    } else {
      setTimeout(scrollToResults, 0);
    }
  }, [isCatalogOpen]);

  const searchTopicsFromSwitcher = useCallback((text) => {
    setQuery(text);
    setTopicJumpRequest((count) => count + 1);
  }, []);

  useEffect(() => {
    if (topicJumpRequest !== handledJumpRef.current && shouldShowTopicResults) {
      handledJumpRef.current = topicJumpRequest;
      jumpToTopicResults();
    }
  }, [topicJumpRequest, filteredTopics, shouldShowTopicResults, jumpToTopicResults]);

  useEffect(() => {
    const handler = (event) => {
      if (event.defaultPrevented) return;

      if ((event.metaKey || event.ctrlKey) && !event.altKey && event.key.toLowerCase() === "k") {
        // Cmd/Ctrl+K opens the switcher from anywhere, but never stacks on another dialog.
        if (!isSwitcherOpen && hasOpenModal()) return;
        event.preventDefault();
        setIsSwitcherOpen((open) => !open);
        return;
      }

      if (hasOpenModal()) return;

      const hasFilters = Boolean(query) || typeFilter !== ALL || tagFilter !== ALL || activeTopicFilterIds.length > 0;
      if (event.key === "Escape" && hasFilters) {
        // Popovers and menus claim Escape with preventDefault first (checked above),
        // so reaching here means nothing else wanted it: clear the filters.
        event.preventDefault();
        clearFilters();
        return;
      }

      if (
        event.key === SEARCH_INPUT_KEY &&
        isPlainKey(event) &&
        !isTypingTarget(document.activeElement)
      ) {
        event.preventDefault();
        if (mode === "wide") {
          searchInputRef.current?.focus();
          searchInputRef.current?.select();
        } else {
          pendingSearchFocusRef.current = true;
          setIsCatalogOpen(true);
        }
      }
    };

    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [query, typeFilter, tagFilter, activeTopicFilterIds, clearFilters, isSwitcherOpen, mode]);

  const getCatalogStops = () => [...(catalogListRef.current?.querySelectorAll("[data-catalog-stop]") ?? [])];

  const handleCatalogKeyDown = (event) => {
    if (!isPlainKey(event) || isTypingTarget(event.target)) return;
    const stops = getCatalogStops();
    const current = stops.indexOf(event.target.closest("[data-catalog-stop]"));
    if (current < 0) return;
    let target = -1;

    if (event.key === "ArrowDown" || event.key === "j") {
      target = stepIndex(current, 1, stops.length);
    } else if (event.key === "ArrowUp" || event.key === "k") {
      if (current === 0) {
        event.preventDefault();
        searchInputRef.current?.focus();
        return;
      }
      target = stepIndex(current, -1, stops.length);
    } else if (event.key === "Home") {
      target = 0;
    } else if (event.key === "End") {
      target = stops.length - 1;
    } else if (event.key === "g") {
      const now = Date.now();
      if (now - lastGRef.current < GO_TOP_CHORD_MS) {
        lastGRef.current = 0;
        target = 0;
      } else {
        lastGRef.current = now;
        return;
      }
    } else {
      return;
    }

    if (target >= 0 && stops[target]) {
      event.preventDefault();
      stops[target].focus();
      stops[target].scrollIntoView({ block: "nearest" });
      setNavAnnouncement(`${target + 1} of ${stops.length}`);
    }
  };

  const handleSearchKeyDown = (event) => {
    if (event.key === "ArrowDown" && isPlainKey(event) && !event.shiftKey) {
      const first = getCatalogStops().find((stop) => stop.matches("a"));
      if (first) {
        event.preventDefault();
        first.focus();
        first.scrollIntoView({ block: "nearest" });
      }
    }
  };

  if (!manifest) {
    return <WikiLoading onOpenRoute={onOpenRoute} error={error} onRetry={onRetry} />;
  }

  const hasActiveFilters = Boolean(query) || typeFilter !== ALL || tagFilter !== ALL || activeTopicFilterIds.length > 0;
  const selectedCandidate = selectedId ? manifest.pagesById[selectedId] : null;
  const selectedCandidateIsVisible =
    selectedCandidate && (!hasActiveFilters || filteredPages.some((page) => page.id === selectedCandidate.id));
  const searchDefaultPage = hasActiveFilters ? filteredPages[0] ?? null : null;
  const selectedPage =
    (focusedWikiId ? selectedCandidate : null) ??
    (selectedCandidateIsVisible ? selectedCandidate : null) ??
    (focusedWikiId ? null : searchDefaultPage ?? getDefaultWikiPage(pages));
  const selectedPageId = selectedPage?.id ?? selectedId;
  const graphSelectedId = resolveGraphFocusId(selectedPage, manifest.pagesById, visibleTypes);

  const pageCount = pages.length;
  const linkCount = manifest.graph?.links?.length ?? 0;
  const trail = getTrail(visits, selectedPage?.id);
  const recentIds = getRecentIds(visits, selectedPage?.id);
  const historyReach = getHistoryReach();
  const openGroups = groupedPages.filter((group) => !isGroupCollapsed(group.type));
  const visibleIds = new Set(openGroups.flatMap((group) => group.pages.map((page) => page.id)));
  const effectiveTabStopId = visibleIds.has(tabStopId)
    ? tabStopId
    : visibleIds.has(selectedPageId)
      ? selectedPageId
      : (openGroups[0]?.pages[0]?.id ?? null);

  const isWide = mode === "wide";
  const isTablet = mode === "tablet";
  const isPhone = mode === "phone";
  const closeCatalog = () => setIsCatalogOpen(false);
  const closeContext = () => setIsContextOpen(false);
  const connectedIds = new Set(
    [...(selectedPage?.outgoingIds ?? []), ...(selectedPage?.backlinkIds ?? [])].filter(
      (id) => id !== selectedPage?.id && manifest.pagesById[id],
    ),
  );
  const connectedCount = connectedIds.size;
  const activeFilterCount = tagFilter !== ALL ? 1 : 0;
  // Phones tuck tags and sort behind a disclosure; elsewhere they are always shown.
  const filtersCollapsed = isPhone && !isFiltersOpen;
  const articleHidden = isTablet && contextTab === "context";
  const railInline = !isPhone && (!isTablet || contextTab === "context");

  const catalogPane = (
    <aside
      ref={catalogRef}
      className="wiki-catalog"
      aria-label="Wiki catalog"
      data-in-drawer={isWide ? "false" : "true"}
    >
      <div className="wiki-controls">
        <label className="wiki-search">
          <span className="sr-only">Search wiki</span>
          <input
            ref={searchInputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleSearchKeyDown}
            placeholder={`Search ${pageCount} pages…`}
            type="search"
          />
          <kbd className="wiki-search-kbd" aria-hidden="true">/</kbd>
        </label>
        {searchResult.fuzzy ? (
          <p className="wiki-search-note" role="status">
            No exact matches. Showing close spellings.
          </p>
        ) : null}
        {isPhone ? (
          <button
            type="button"
            className="wiki-filters-toggle"
            aria-expanded={isFiltersOpen ? "true" : "false"}
            aria-controls="wiki-filter-body"
            onClick={() => setIsFiltersOpen((open) => !open)}
          >
            <span>Filters{activeFilterCount ? ` · ${activeFilterCount}` : ""}</span>
            <span aria-hidden="true">{isFiltersOpen ? "▴" : "▾"}</span>
          </button>
        ) : null}
        <div className="wiki-filter-body" id="wiki-filter-body" hidden={filtersCollapsed}>
          <WikiTagPane tagCounts={tagCounts} activeTag={tagFilter} onSelectTag={setTagFilter} />
          <div className="wiki-select-row">
            <label>
              <span className="sr-only">Sort catalog</span>
              <select value={activeSort} onChange={(event) => setSort(event.target.value)}>
                {WIKI_SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
        {hasActiveFilters ? (
          <button
            type="button"
            className="wiki-clear-filters"
            onClick={clearFilters}
          >
            Clear filters
          </button>
        ) : null}
      </div>

      {shouldShowTopicResults ? (
        <WikiTopicHitsLink count={filteredTopics.length} onJump={jumpToTopicResults} />
      ) : null}

      <div className="wiki-index-browser" id="wiki-index-browser">
        <WikiIndexTabs
          tabs={catalogTabs}
          activeTab={activeTypeTab}
          counts={tabCounts}
          onSelectType={setTypeFilter}
        />
        <div
          className="wiki-catalog-list"
          aria-label="Wiki pages"
          ref={catalogListRef}
          onKeyDown={handleCatalogKeyDown}
          onClick={(event) => {
            // Re-selecting the page already open does not change the route, so close the drawer here.
            const plain = event.button === 0 && !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey);
            if (plain && event.target.closest?.("a[href]")) setIsCatalogOpen(false);
          }}
        >
          {groupedPages.length > 0 ? (
            groupedPages.map((group) => (
              <WikiCatalogSection
                key={group.type}
                group={group}
                collapsed={isGroupCollapsed(group.type)}
                onToggle={toggleGroup}
                selectedPageId={selectedPageId}
                tabStopId={effectiveTabStopId}
                sort={activeSort}
                query={query}
                onFocusItem={setTabStopId}
                onOpenRoute={onOpenRoute}
              />
            ))
          ) : (
            <p className="wiki-empty-copy">No wiki pages match those filters.</p>
          )}
          <p className="sr-only" role="status" aria-live="polite">
            {navAnnouncement}
          </p>
        </div>
      </div>
    </aside>
  );

  const contextRail = (
    <WikiContextRail
      manifest={manifest}
      selectedPage={selectedPage}
      onSelectPage={selectPage}
      onOpenRoute={onOpenRoute}
      onOpenFullMap={() => setIsFullGraphOpen(true)}
    />
  );

  return (
    <ArchiveShell onOpenRoute={onOpenRoute} shellClassName="shell--wiki" activePath="/wiki">
      <main id="main-content" tabIndex={-1} className="wiki-shell" data-layout={mode}>
        <section className="wiki-topbar-strip" aria-label="Wiki overview and actions">
          <div className="wiki-topbar-identity">
            <h2>LLM Wiki</h2>
            <WikiHistoryTrail
              past={trail.past}
              truncated={trail.truncated}
              currentPage={selectedPage}
              pagesById={manifest.pagesById}
              canGoBack={historyReach.canGoBack}
              canGoForward={historyReach.canGoForward}
              onOpenRoute={onOpenRoute}
            />
            <span className="wiki-topbar-stats">
              {pageCount.toLocaleString()} pages · {linkCount.toLocaleString()} links
            </span>
          </div>
          <div className="wiki-topbar-actions">
            {isWide ? null : (
              <button
                type="button"
                className="wiki-topbar-btn wiki-topbar-btn--browse"
                onClick={() => setIsCatalogOpen(true)}
                aria-haspopup="dialog"
                aria-expanded={isCatalogOpen ? "true" : "false"}
                aria-controls="wiki-catalog-layer"
                title="Browse and search all pages ( / )"
              >
                Browse
              </button>
            )}
            <button
              type="button"
              className="wiki-topbar-btn wiki-topbar-btn--switcher"
              onClick={() => setIsSwitcherOpen(true)}
              aria-haspopup="dialog"
              aria-label="Open quick switcher"
              title="Jump to any page"
            >
              <span>Jump</span>
              <kbd>{getShortcutLabel()}</kbd>
            </button>
            <button
              type="button"
              className="wiki-topbar-btn wiki-topbar-btn--accent"
              onClick={() => setIsFullGraphOpen(true)}
              aria-label="Open full map"
            >
              <span className="wiki-btn-long">Full&nbsp;</span>Map ⤢
            </button>
            <button type="button" className="wiki-topbar-btn" onClick={handleSurprise}>
              Surprise
            </button>
          </div>
        </section>

        <div className="wiki-workspace-frame">
          <section ref={workspaceRef} className="wiki-workspace" data-layout={mode} data-tab={contextTab}>
            {isTablet ? (
              <div className="wiki-view-tabs" role="group" aria-label="Page view">
                <button
                  type="button"
                  className="wiki-view-tab"
                  aria-pressed={contextTab === "article" ? "true" : "false"}
                  onClick={() => setContextTab("article")}
                >
                  Article
                </button>
                <button
                  type="button"
                  className="wiki-view-tab"
                  aria-pressed={contextTab === "context" ? "true" : "false"}
                  onClick={() => setContextTab("context")}
                >
                  Graph &amp; links <span className="wiki-view-tab-count">{connectedCount}</span>
                </button>
              </div>
            ) : null}

            {isWide ? catalogPane : null}

            <div className="wiki-detail-stack" hidden={articleHidden}>
              {shouldShowTopicResults ? (
                <WikiTopicResults
                  topics={filteredTopics}
                  pagesById={manifest.pagesById}
                  activeFilterIds={activeTopicFilterIds}
                  onOpenRoute={onOpenRoute}
                />
              ) : null}
              <WikiDetail
                manifest={manifest}
                selectedPage={selectedPage}
                focusedWikiId={focusedWikiId}
                onOpenRoute={onOpenRoute}
                onTagClick={(tag) => setTagFilter(tag)}
                onTopicFilterClick={filterTopicsForPage}
                activeTag={tagFilter}
                showSideSections={false}
              />
            </div>

            {railInline ? contextRail : null}
          </section>
        </div>

        {isWide ? null : (
          <WikiPaneDrawer
            id="wiki-catalog-layer"
            open={isCatalogOpen}
            onClose={closeCatalog}
            label="Browse pages"
            side={isPhone ? "full" : "left"}
          >
            {catalogPane}
          </WikiPaneDrawer>
        )}

        {isPhone ? (
          <>
            <div className="wiki-context-bar">
              <button
                type="button"
                className="wiki-context-bar-btn"
                onClick={() => setIsContextOpen(true)}
                aria-haspopup="dialog"
                aria-expanded={isContextOpen ? "true" : "false"}
                aria-controls="wiki-context-layer"
              >
                <span>Graph &amp; links</span>
                <span className="wiki-context-bar-count">{connectedCount} links ▴</span>
              </button>
            </div>
            <WikiPaneDrawer
              id="wiki-context-layer"
              open={isContextOpen}
              onClose={closeContext}
              label="Graph & links"
              side="bottom"
            >
              {isContextMounted ? contextRail : null}
            </WikiPaneDrawer>
          </>
        ) : null}

        <WikiFullGraphModal
          open={isFullGraphOpen}
          onClose={() => setIsFullGraphOpen(false)}
          graph={manifest.graph}
          selectedId={graphSelectedId}
          selectedPageTitle={selectedPage?.title ?? ""}
          readerPageId={selectedPage?.id}
          visibleTypes={visibleTypes}
          onToggleType={handleToggleType}
          onSelectPage={selectPage}
          onSurprise={handleSurprise}
        />

        <WikiQuickSwitcher
          open={isSwitcherOpen}
          onClose={() => setIsSwitcherOpen(false)}
          pages={pages}
          pagesById={manifest.pagesById}
          recentIds={recentIds}
          onSelectPage={selectPage}
          onSearchTopics={searchTopicsFromSwitcher}
        />
      </main>
    </ArchiveShell>
  );
}
