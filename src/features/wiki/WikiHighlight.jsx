import { Fragment } from "react";
import { getHighlightSegments } from "./wikiSearch.js";

/** Renders segments (from getHighlightSegments) with matched runs wrapped in <mark>. */
export function HighlightSegments({ segments }) {
  return segments.map((segment, index) =>
    segment.match ? (
      <mark key={index} className="wiki-hl">
        {segment.text}
      </mark>
    ) : (
      <Fragment key={index}>{segment.text}</Fragment>
    ),
  );
}

/** Text with the search terms marked. Plain text when the query is empty. */
export function HighlightedText({ text, query }) {
  if (!query?.trim()) {
    return text;
  }
  return <HighlightSegments segments={getHighlightSegments(text, query)} />;
}
