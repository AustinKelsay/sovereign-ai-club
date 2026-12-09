import { useCallback, useRef, useState } from "react";
import "../../styles/wiki-graph-map.css";
import { useModalFocus } from "../../lib/useModalFocus.js";
import { WikiGraphLegend } from "./WikiGraphLegend.jsx";
import WikiGraphView from "./WikiGraphView.jsx";

/**
 * Full-viewport modal hosting the complete interactive force-directed graph.
 * Lazy-loaded via WikiGraphView so initial /wiki page reads stay instant.
 *
 * Clicking a node focuses it inside the map (footer "Focused: X"); only
 * "Open in Reader", double-click or Enter navigate and then close the modal.
 */
export function WikiFullGraphModal({
  open,
  onClose,
  graph,
  selectedId,
  selectedPageTitle,
  readerPageId,
  visibleTypes,
  onToggleType,
  onSelectPage,
  onSurprise,
}) {
  if (!open) {
    return null;
  }

  return (
    <WikiFullGraphModalBody
      onClose={onClose}
      graph={graph}
      selectedId={selectedId}
      selectedPageTitle={selectedPageTitle}
      readerPageId={readerPageId}
      visibleTypes={visibleTypes}
      onToggleType={onToggleType}
      onSelectPage={onSelectPage}
      onSurprise={onSurprise}
    />
  );
}

function WikiFullGraphModalBody({
  onClose,
  graph,
  selectedId,
  selectedPageTitle,
  readerPageId,
  visibleTypes,
  onToggleType,
  onSelectPage,
  onSurprise,
}) {
  const dialogRef = useRef(null);
  const [focusedId, setFocusedId] = useState(selectedId ?? null);
  useModalFocus(dialogRef, true, onClose);

  // `selectedId` is the map's (possibly fallback) focus; `readerPageId` is the page open in the Reader.
  const readerId = readerPageId ?? selectedId;
  const focusedNode = focusedId ? graph.nodes.find((node) => node.id === focusedId) : null;
  const focusedTitle =
    focusedId && focusedId === readerId && selectedPageTitle
      ? selectedPageTitle
      : focusedId
        ? (focusedNode?.label ?? "")
        : (selectedPageTitle ?? "");

  const openPage = useCallback(
    (id) => {
      if (id && id !== readerId) {
        onSelectPage(id);
      }
      onClose();
    },
    [onClose, onSelectPage, readerId],
  );

  return (
    <div className="wiki-graph-modal-backdrop" onClick={onClose}>
      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label="Full interactive wiki knowledge graph"
        className="wiki-graph-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="wiki-graph-modal-header">
          <div className="wiki-graph-modal-title">
            <span className="wiki-rail-label">Knowledge Graph</span>
            <span className="wiki-rail-meta">
              {graph.nodes.length} nodes · {graph.links.length} links
            </span>
          </div>

          <div className="wiki-graph-modal-actions">
            <button type="button" className="wiki-surprise" onClick={onSurprise}>
              Surprise
            </button>
            <button
              type="button"
              className="wiki-modal-close"
              onClick={onClose}
              aria-label="Close full knowledge graph"
            >
              Close
            </button>
          </div>

          <WikiGraphLegend visibleTypes={visibleTypes} onToggle={onToggleType} />
        </div>

        <div className="wiki-graph-modal-canvas">
          <WikiGraphView
            graph={graph}
            selectedId={selectedId}
            onSelectPage={onSelectPage}
            onOpenPage={openPage}
            onFocusChange={setFocusedId}
            visibleTypes={visibleTypes}
            embeddedInModal
          />
        </div>

        {focusedTitle ? (
          <div className="wiki-graph-modal-footer">
            <span className="wiki-graph-modal-focused">
              Focused: <strong>{focusedTitle}</strong>
              <span className="wiki-graph-modal-hint">
                click focus · double-click or Enter open · drag pins · / search
              </span>
            </span>
            <button type="button" className="wiki-source-link" onClick={() => openPage(focusedId)}>
              Open in Reader →
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
