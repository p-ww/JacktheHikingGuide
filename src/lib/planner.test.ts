import { describe, it, expect } from "vitest";
import { buildOutline } from "./planner";
describe("buildOutline", () => {
  it("includes style, pace and date", () => {
    const o = buildOutline("ridge", "brisk", "2027-06-01");
    expect(o).toContain("Ridge-view outing");
    expect(o).toContain("Brisk");
    expect(o).toContain("2027-06-01");
  });
  it("marks date flexible when omitted", () => {
    expect(buildOutline("easy", "relaxed")).toContain("flexible");
  });
});
