import { useRef } from "react";
import { useModalFocus } from "../../lib/useModalFocus.js";
import { WikiGraphLegend } from "./WikiGraphLegend.jsx";
import WikiGraphView from "./WikiGraphView.jsx";

/**
 * Full-viewport modal hosting the complete 262-node interactive force-directed graph.
 * Lazy-loaded via WikiGraphView so initial /wiki page reads stay instant.
 */
export function WikiFullGraphModal({
  open,
  onClose,
  graph,
  selectedId,
  selectedPageTitle,
  visibleTypes,
  onToggleType,
  onSelectPage,
  onSurprise,
}) {
  const dialogRef = useRef(null);
  useModalFocus(dialogRef, open, onClose);

  if (!open) {
    return null;
  }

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

          <WikiGraphLegend visibleTypes={visibleTypes} onToggle={onToggleType} />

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
        </div>

        <div className="wiki-graph-modal-canvas">
          <WikiGraphView
            graph={graph}
            selectedId={selectedId}
            onSelectPage={onSelectPage}
            visibleTypes={visibleTypes}
            embeddedInModal
          />
        </div>

        {selectedPageTitle ? (
          <div className="wiki-graph-modal-footer">
            <span className="wiki-graph-modal-focused">
              Focused: <strong>{selectedPageTitle}</strong>
            </span>
            <button type="button" className="wiki-source-link" onClick={onClose}>
              Open in Reader →
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
