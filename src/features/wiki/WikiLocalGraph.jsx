import { useMemo, useState } from "react";
import { buildLocalEgoGraph } from "./wikiLocalGraph.js";

/**
 * Compact interactive 1-hop ego-graph for the Obsidian Terminal right context rail.
 * Renders instantaneously on page changes and launches the full 262-node map on demand.
 */
export function WikiLocalGraph({
  graph,
  pagesById,
  selectedPage,
  onSelectPage,
  onOpenFullMap,
}) {
  const [hoveredId, setHoveredId] = useState(null);

  const layout = useMemo(
    () => buildLocalEgoGraph({ graph, pagesById, centerPage: selectedPage }),
    [graph, pagesById, selectedPage],
  );

  const countLabel =
    layout.totalNeighborCount > layout.neighbors.length
      ? `${layout.neighbors.length} of ${layout.totalNeighborCount}`
      : `${layout.totalNeighborCount} ${layout.totalNeighborCount === 1 ? "node" : "nodes"}`;

  return (
    <section className="wiki-ego-card" aria-label="Local 1-hop graph">
      <div className="wiki-rail-heading">
        <span className="wiki-rail-label">Local Graph (1-Hop)</span>
        <span className="wiki-rail-meta">{countLabel}</span>
      </div>

      <div className="wiki-ego-stage">
        {layout.center ? (
          <svg
            viewBox="0 0 300 206"
            className="wiki-ego-svg"
            role="img"
            aria-label={`Local 1-hop graph for ${layout.center.title}`}
          >
            <g className="wiki-ego-edges">
              {layout.edges.map((edge) => {
                const isHighlighted =
                  hoveredId &&
                  (edge.sourceId === hoveredId || edge.targetId === hoveredId);
                return (
                  <line
                    key={edge.id}
                    x1={edge.x1}
                    y1={edge.y1}
                    x2={edge.x2}
                    y2={edge.y2}
                    className={[
                      "wiki-ego-edge",
                      edge.primary ? "wiki-ego-edge--primary" : "wiki-ego-edge--secondary",
                      isHighlighted ? "wiki-ego-edge--active" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  />
                );
              })}
            </g>

            {layout.neighbors.map((node) => {
              const isHovered = hoveredId === node.id;
              return (
                <g
                  key={node.id}
                  className={`wiki-ego-node ${isHovered ? "wiki-ego-node--active" : ""}`}
                  role="button"
                  tabIndex={0}
                  aria-label={`Open ${node.title}`}
                  onClick={() => onSelectPage(node.id)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      onSelectPage(node.id);
                    }
                  }}
                  onMouseEnter={() => setHoveredId(node.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(node.id)}
                  onBlur={() => setHoveredId(null)}
                >
                  <title>{`${node.title} (${node.type})`}</title>
                  <circle cx={node.x} cy={node.y} r="13" fill="transparent" />
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isHovered ? 6.5 : 5}
                    fill={node.color}
                    className="wiki-ego-node-dot"
                  />
                  <text
                    x={node.x}
                    y={node.y + node.labelOffsetY}
                    textAnchor="middle"
                    className="wiki-ego-label"
                  >
                    {node.shortLabel}
                  </text>
                </g>
              );
            })}

            <g className="wiki-ego-center">
              <title>{layout.center.title}</title>
              <circle
                cx={layout.center.x}
                cy={layout.center.y}
                r="13"
                fill={layout.center.color}
                opacity="0.16"
              />
              <circle
                cx={layout.center.x}
                cy={layout.center.y}
                r="7.5"
                fill={layout.center.color}
                stroke="var(--graph-node-selected)"
                strokeWidth="1.6"
              />
              <text
                x={layout.center.x}
                y={layout.center.y - 14}
                textAnchor="middle"
                className="wiki-ego-label wiki-ego-label--center"
              >
                {layout.center.shortLabel}
              </text>
            </g>
          </svg>
        ) : (
          <p className="wiki-empty-copy wiki-ego-empty">Select a page to inspect its neighborhood.</p>
        )}

        <button
          type="button"
          className="wiki-ego-expand"
          onClick={onOpenFullMap}
          aria-label="Open full interactive knowledge graph"
        >
          Full Map ⤢
        </button>
      </div>
    </section>
  );
}
