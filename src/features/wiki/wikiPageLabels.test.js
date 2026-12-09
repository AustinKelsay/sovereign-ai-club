import { describe, expect, it } from "vitest";
import { getShortTitle } from "./wikiPageLabels.js";

describe("getShortTitle", () => {
  it("shortens meetup titles and keeps the year", () => {
    expect(getShortTitle({ title: "Sovereign AI Club - December 9, 2026" })).toBe("Dec 9, 2026");
    expect(getShortTitle({ title: "Austin AI Club - September 30, 2026" })).toBe("Sep 30, 2026");
  });

  it("shortens source record titles", () => {
    expect(getShortTitle({ title: "April 1, 2026 Source Link Records" })).toBe("Apr 1, 2026 sources");
    expect(getShortTitle({ title: "Sovereign AI Club - May 27, 2026 - Source Link Records" })).toBe("May 27, 2026 sources");
  });

  it("leaves other titles alone", () => {
    expect(getShortTitle({ title: "Agent Sandbox Stacks" })).toBe("Agent Sandbox Stacks");
    expect(getShortTitle(null)).toBe("");
  });
});
