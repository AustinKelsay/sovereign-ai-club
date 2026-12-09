import { describe, expect, it } from "vitest";
import { buildTagCounts, filterTagCounts, getTypeDuplicateTags } from "./wikiTags.js";

const pages = [
  { type: "entity", tags: ["entity", "company", "open-source"] },
  { type: "entity", tags: ["entity", "company"] },
  { type: "meetup", tags: ["meetup", "open-source"] },
  { type: "summary", tags: ["source-record", "meetup"] },
];

describe("buildTagCounts", () => {
  const hidden = getTypeDuplicateTags(pages);

  it("sorts by count and hides type-duplicate tags", () => {
    expect(buildTagCounts(pages, { hidden })).toEqual([
      { tag: "company", count: 2 },
      { tag: "open-source", count: 2 },
    ]);
  });

  it("keeps a hidden tag visible when it is the active filter", () => {
    expect(buildTagCounts(pages, { hidden, activeTag: "entity" })).toContainEqual({ tag: "entity", count: 2 });
    expect(buildTagCounts([], { hidden, activeTag: "ghost" })).toEqual([{ tag: "ghost", count: 0 }]);
  });
});

describe("filterTagCounts", () => {
  it("matches substrings, treating spaces as hyphens", () => {
    const list = [{ tag: "agent-security", count: 3 }, { tag: "privacy", count: 1 }];
    expect(filterTagCounts(list, "agent sec")).toEqual([list[0]]);
    expect(filterTagCounts(list, "")).toBe(list);
  });
});
