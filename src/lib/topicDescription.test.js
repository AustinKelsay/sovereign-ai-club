import { describe, expect, it } from "vitest";
import { getDescriptionPoints, getDescriptionText } from "./topicDescription.js";

describe("topic descriptions", () => {
  it("keeps bullet arrays and drops empty or non-string points", () => {
    expect(getDescriptionPoints([" One. ", "", null, "Two."])).toEqual(["One.", "Two."]);
  });

  it("treats a legacy string as a single point", () => {
    expect(getDescriptionPoints("Legacy blob.")).toEqual(["Legacy blob."]);
    expect(getDescriptionPoints(undefined)).toEqual([]);
  });

  it("flattens points into prose", () => {
    expect(getDescriptionText(["One.", "Two."])).toBe("One. Two.");
  });
});
