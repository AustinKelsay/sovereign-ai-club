import { useRef } from "react";
import { useModalFocus } from "../../lib/useModalFocus.js";

/**
 * Modal pane layer used for the catalog drawer, the phone Browse sheet and the
 * phone Context bottom sheet. Always mounted (so children keep their state and
 * the layer can animate), but inert and hidden while closed. Focus is trapped,
 * Escape and the scrim close it, and page scroll is locked while open.
 * `side`: "left" (drawer), "full" (full-height sheet), "bottom" (bottom sheet).
 */
export function WikiPaneDrawer({ open, onClose, label, side = "left", id, children }) {
  const layerRef = useRef(null);
  useModalFocus(layerRef, open, onClose);

  return (
    <div
      ref={layerRef}
      id={id}
      className={`wiki-pane-layer wiki-pane-layer--${side}`}
      data-open={open ? "true" : "false"}
      role={open ? "dialog" : undefined}
      aria-modal={open ? "true" : undefined}
      aria-label={open ? label : undefined}
      tabIndex={-1}
      inert={!open}
    >
      <button type="button" className="wiki-pane-scrim" tabIndex={-1} aria-label={`Close ${label}`} onClick={onClose} />
      <div className="wiki-pane-panel">
        <div className="wiki-pane-head">
          <span className="wiki-pane-title">{label}</span>
          <button type="button" className="wiki-pane-close" onClick={onClose}>
            Close <span aria-hidden="true">✕</span>
          </button>
        </div>
        <div className="wiki-pane-body">{children}</div>
      </div>
    </div>
  );
}
