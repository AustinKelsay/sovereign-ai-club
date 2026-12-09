import { useEffect, useMemo, useState } from "react";
import { buildWikiPath } from "../../app/routes.js";
import RouteLink from "../../components/RouteLink.jsx";
import { CopyLinkButton } from "./WikiDetail.jsx";
import { WikiLocalGraph } from "./WikiLocalGraph.jsx";
import { formatLocalGraphLabel, getWikiTypeColor } from "./wikiLocalGraph.js";

const INITIAL_CHIP_LIMIT = 14;

function dedupePages(pages) {
  const seen = new Set();
  return pages.filter((page) => (seen.has(page.id) ? false : seen.add(page.id)));
}

function getConnectedPages(manifest, ids) {
  return (ids ?? []).map((id) => manifest.pagesById[id]).filter(Boolean);
}

/**
 * Sticky right context rail for the Obsidian Terminal wiki layout:
 * 1-hop local ego-graph, color-coded connected pages, unresolved links, and page actions.
 */
export function WikiContextRail({
  manifest,
  selectedPage,
  onSelectPage,
  onOpenRoute,
  onOpenFullMap,
}) {
  const [showAllSemantic, setShowAllSemantic] = useState(false);
  const [showAllMeetups, setShowAllMeetups] = useState(false);

  useEffect(() => {
    setShowAllSemantic(false);
    setShowAllMeetups(false);
  }, [selectedPage?.id]);

  const { semanticLinks, meetupLinks } = useMemo(() => {
    if (!selectedPage || !manifest?.pagesById) {
      return { semanticLinks: [], meetupLinks: [] };
    }

    const merged = dedupePages([
      ...getConnectedPages(manifest, selectedPage.outgoingIds),
      ...getConnectedPages(manifest, selectedPage.backlinkIds),
    ]).filter((page) => page.id !== selectedPage.id);

    const semantic = merged.filter((page) => page.type !== "meetup" && page.type !== "summary");
    const meetups = merged.filter((page) => page.type === "meetup");

    return { semanticLinks: semantic, meetupLinks: meetups };
  }, [manifest, selectedPage]);

  if (!selectedPage) {
    return null;
  }

  const visibleSemantic = showAllSemantic
    ? semanticLinks
    : semanticLinks.slice(0, INITIAL_CHIP_LIMIT);
  const visibleMeetups = showAllMeetups ? meetupLinks : meetupLinks.slice(0, 8);

  return (
    <aside className="wiki-context-rail" aria-label="Page context and connections">
      <WikiLocalGraph
        graph={manifest.graph}
        pagesById={manifest.pagesById}
        selectedPage={selectedPage}
        onSelectPage={onSelectPage}
        onOpenFullMap={onOpenFullMap}
      />

      <section className="wiki-rail-section" aria-label="Connected entities and concepts">
        <div className="wiki-rail-heading">
          <span className="wiki-rail-label">Connected Pages</span>
          <span className="wiki-rail-meta">{semanticLinks.length}</span>
        </div>

        {semanticLinks.length > 0 ? (
          <>
            <div className="wiki-rail-chips">
              {visibleSemantic.map((page) => (
                <RouteLink
                  key={page.id}
                  to={buildWikiPath(page.id)}
                  onOpenRoute={onOpenRoute}
                  className={`wiki-rail-chip wiki-rail-chip--${page.type}`}
                >
                  <span
                    className="wiki-rail-chip-dot"
                    style={{ backgroundColor: getWikiTypeColor(page.type) }}
                    aria-hidden="true"
                  />
                  <span>{page.title}</span>
                </RouteLink>
              ))}
            </div>
            {semanticLinks.length > INITIAL_CHIP_LIMIT ? (
              <button
                type="button"
                className="wiki-rail-toggle"
                onClick={() => setShowAllSemantic((current) => !current)}
              >
                {showAllSemantic
                  ? "Show fewer"
                  : `Show all ${semanticLinks.length} connected pages`}
              </button>
            ) : null}
          </>
        ) : (
          <p className="wiki-empty-copy">No connected entities or concepts yet.</p>
        )}
      </section>

      {meetupLinks.length > 0 ? (
        <section className="wiki-rail-section" aria-label="Connected meetups">
          <div className="wiki-rail-heading">
            <span className="wiki-rail-label">Meetup Appearances</span>
            <span className="wiki-rail-meta">{meetupLinks.length}</span>
          </div>
          <div className="wiki-rail-chips">
            {visibleMeetups.map((page) => (
              <RouteLink
                key={page.id}
                to={buildWikiPath(page.id)}
                onOpenRoute={onOpenRoute}
                className="wiki-rail-chip wiki-rail-chip--meetup"
                title={page.title}
              >
                <span
                  className="wiki-rail-chip-dot"
                  style={{ backgroundColor: getWikiTypeColor("meetup") }}
                  aria-hidden="true"
                />
                <span>{formatLocalGraphLabel(page.title, "meetup", 24)}</span>
              </RouteLink>
            ))}
          </div>
          {meetupLinks.length > 8 ? (
            <button
              type="button"
              className="wiki-rail-toggle"
              onClick={() => setShowAllMeetups((current) => !current)}
            >
              {showAllMeetups ? "Show fewer" : `Show all ${meetupLinks.length} meetups`}
            </button>
          ) : null}
        </section>
      ) : null}

      {selectedPage.unresolvedLinks?.length > 0 ? (
        <section className="wiki-rail-section">
          <div className="wiki-rail-heading">
            <span className="wiki-rail-label">Unresolved</span>
            <span className="wiki-rail-meta">{selectedPage.unresolvedLinks.length}</span>
          </div>
          <div className="wiki-tags wiki-tags--quiet">
            {selectedPage.unresolvedLinks.map((link) => (
              <span key={link} className="wiki-tag">{link}</span>
            ))}
          </div>
        </section>
      ) : null}

      <div className="wiki-rail-actions">
        <a
          className="wiki-source-link wiki-detail-action"
          href={selectedPage.rawHref}
        >
          Open .md
        </a>
        <CopyLinkButton page={selectedPage} />
      </div>
    </aside>
  );
}
