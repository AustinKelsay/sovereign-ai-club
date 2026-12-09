import { describe, expect, it } from "vitest";
import {
  CATALOG_MORE_TAB,
  getCatalogTabs,
  getGroupOrder,
  groupPagesByType,
  pageMatchesCatalogTab,
} from "./wikiCatalogGroups.js";

function page(type, id) {
  return { id, type, title: `${id}` };
}

describe("wikiCatalogGroups", () => {
  it("groups pages by type and keeps a stable default order", () => {
    const pages = [
      page("entity", "anthropic"),
      page("meetup", "june-10"),
      page("concept", "agent-infra"),
      page("entity", "openai"),
    ];

    const groups = groupPagesByType(pages, ["meetup", "entity", "concept"]);

    expect(groups.map((group) => group.type)).toEqual(["meetup", "entity", "concept"]);
    expect(groups[0].pages.map((p) => p.id)).toEqual(["june-10"]);
    expect(groups[1].pages.map((p) => p.id)).toEqual(["anthropic", "openai"]);
    expect(groups[2].pages.map((p) => p.id)).toEqual(["agent-infra"]);
  });

  it("drops empty groups", () => {
    const groups = groupPagesByType([page("entity", "openai")], ["entity", "concept"]);

    expect(groups.map((g) => g.type)).toEqual(["entity"]);
  });

  it("appends unknown types at the end of the order", () => {
    const order = getGroupOrder(["concept", "experimental"]);

    expect(order).toContain("concept");
    expect(order.indexOf("concept")).toBeLessThan(order.indexOf("experimental"));
  });

  it("handles pages whose type is not in the provided known set", () => {
    const groups = groupPagesByType([page("experimental", "x")], ["entity"]);

    expect(groups).toHaveLength(1);
    expect(groups[0].type).toBe("experimental");
  });

  it("can order groups by the first ranked page match during search", () => {
    const pages = [
      page("entity", "cursor"),
      page("query", "cursor-spacex"),
      page("meetup", "may-27"),
      page("entity", "spacex"),
    ];

    const groups = groupPagesByType(pages, ["meetup", "entity", "query"], {
      preserveFirstMatchOrder: true,
    });

    expect(groups.map((group) => group.type)).toEqual(["entity", "query", "meetup"]);
    expect(groups[0].pages.map((p) => p.id)).toEqual(["cursor", "spacex"]);
  });
});

describe("getCatalogTabs", () => {
  const pages = [
    ...["summary", "summary", "entity", "entity", "meetup", "meetup", "concept", "concept"].map((type) => ({ type })),
    { type: "comparison" },
    { type: "query" },
  ];

  it("orders tabs like the catalog sections and folds single-page types into More", () => {
    const { tabs, folded } = getCatalogTabs(pages);
    expect(tabs).toEqual(["meetup", "entity", "concept", "summary", "more"]);
    expect([...folded].sort()).toEqual(["comparison", "query"]);
  });

  it("omits More when nothing is folded", () => {
    expect(getCatalogTabs([{ type: "entity" }, { type: "entity" }]).tabs).toEqual(["entity"]);
  });

  it("matches pages to tabs", () => {
    const folded = new Set(["query"]);
    expect(pageMatchesCatalogTab({ type: "query" }, CATALOG_MORE_TAB, folded)).toBe(true);
    expect(pageMatchesCatalogTab({ type: "entity" }, CATALOG_MORE_TAB, folded)).toBe(false);
    expect(pageMatchesCatalogTab({ type: "entity" }, "all", folded)).toBe(true);
    expect(pageMatchesCatalogTab({ type: "entity" }, "entity", folded)).toBe(true);
  });
});
