import { buildWikiPath } from "../../app/routes.js";
import RouteLink from "../../components/RouteLink.jsx";
import { getShortTitle } from "./wikiPageLabels.js";

/**
 * Topbar breadcrumb of recently visited wiki pages plus browser back/forward.
 * On narrow screens the earlier pages collapse to "… › Current Title".
 */
export function WikiHistoryTrail({ past, truncated, currentPage, pagesById, canGoBack, canGoForward, onOpenRoute }) {
  const pastPages = past.map((id) => pagesById[id]).filter(Boolean);
  const hasEarlier = pastPages.length > 0 || truncated;

  return (
    <nav className="wiki-trail" aria-label="Wiki history">
      <div className="wiki-trail-buttons">
        <button
          type="button"
          className="wiki-trail-btn"
          onClick={() => window.history.back()}
          disabled={!canGoBack}
          aria-label="Back"
          title="Back"
        >
          ‹
        </button>
        <button
          type="button"
          className="wiki-trail-btn"
          onClick={() => window.history.forward()}
          disabled={!canGoForward}
          aria-label="Forward"
          title="Forward"
        >
          ›
        </button>
      </div>
      <ol className="wiki-trail-list">
        {truncated ? (
          <li className="wiki-trail-gap" aria-hidden="true">
            …
          </li>
        ) : null}
        {pastPages.map((page) => (
          <li key={page.id} className="wiki-trail-past">
            <RouteLink
              to={buildWikiPath(page.id)}
              onOpenRoute={onOpenRoute}
              title={page.title}
              aria-label={`Back to ${page.title}`}
            >
              {getShortTitle(page)}
            </RouteLink>
          </li>
        ))}
        {hasEarlier ? (
          <li className="wiki-trail-ellipsis" aria-hidden="true">
            …
          </li>
        ) : null}
        {currentPage ? (
          <li className="wiki-trail-current" aria-current="page" title={currentPage.title}>
            {getShortTitle(currentPage)}
          </li>
        ) : null}
      </ol>
    </nav>
  );
}
