import { describe, expect, it } from "vitest";
import { getCatalogMetric, normalizeCatalogSort, sortPages } from "./wikiCatalogSort.js";

const page = (id, title, extra = {}) => ({ id, title, outgoingIds: [], backlinkIds: [], sourceLinks: [], ...extra });

describe("sortPages", () => {
  const pages = [
    page("b", "Bravo", { outgoingIds: ["a"], sourceLinks: ["x", "y"] }),
    page("a", "Alpha", { outgoingIds: ["a", "b", "c"] }),
    page("m1", "Meetup Old", { relativePath: "2026-01-01.md" }),
    page("m2", "Meetup New", { relativePath: "2026-06-01.md" }),
  ];

  it("defaults to dated pages newest first, then titles", () => {
    expect(sortPages(pages, "title").map((p) => p.id)).toEqual(["m2", "m1", "a", "b"]);
  });

  it("sorts A-Z, most connected, and most sources", () => {
    expect(sortPages(pages, "az").map((p) => p.id)).toEqual(["a", "b", "m2", "m1"]);
    expect(sortPages(pages, "connections").map((p) => p.id).slice(0, 2)).toEqual(["a", "b"]);
    expect(sortPages(pages, "sources").map((p) => p.id)[0]).toBe("b");
  });

  it("treats the retired updated sort as the default", () => {
    expect(normalizeCatalogSort("updated")).toBe("title");
    expect(sortPages(pages, "updated")).toEqual(sortPages(pages, "title"));
  });
});

describe("getCatalogMetric", () => {
  it("shows connections by default and source links under the sources sort", () => {
    const p = page("x", "X", { outgoingIds: ["a", "b"], backlinkIds: ["c"], sourceLinks: ["u"] });
    expect(getCatalogMetric(p, "title")).toEqual({ count: 3, unit: "connections" });
    expect(getCatalogMetric(p, "sources")).toEqual({ count: 1, unit: "source link" });
    expect(getCatalogMetric(page("y", "Y"), "title")).toBeNull();
  });
});
