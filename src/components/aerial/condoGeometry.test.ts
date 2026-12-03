import { describe, expect, it } from "vitest";
import { condoUnits } from "@/data/aerial-map";
import {
  VIEW_H,
  VIEW_W,
  centroid,
  depthOf,
  project,
  projectedArea,
  unitFace,
} from "./condoGeometry";

describe("project", () => {
  it("puts farther and higher points higher on screen", () => {
    expect(project(8, 20)[1]).toBeLessThan(project(8, 5)[1]);
    expect(project(8, 10, 3)[1]).toBeLessThan(project(8, 10, 0)[1]);
  });

  it("shrinks the same width with distance", () => {
    const near = project(16, 0)[0] - project(0, 0)[0];
    const far = project(16, 31)[0] - project(0, 31)[0];
    expect(near).toBeGreaterThan(far);
    expect(far).toBeGreaterThan(0);
  });

  it("sees the lot from the front left", () => {
    expect(depthOf(16, 0)).toBeGreaterThan(depthOf(0, 0));
    expect(depthOf(0, 31)).toBeGreaterThan(depthOf(0, 0));
  });

  it("keeps the whole lot inside the view", () => {
    for (const [x, z] of [
      [0, 0],
      [16, 0],
      [0, 31],
      [16, 31],
    ]) {
      const [px, py] = project(x, z, 3);
      expect(px).toBeGreaterThan(0);
      expect(px).toBeLessThan(VIEW_W);
      expect(py).toBeGreaterThan(0);
      expect(py).toBeLessThan(VIEW_H);
    }
  });
});

describe("units", () => {
  it("has 16 units with unique ids, 8 per block", () => {
    expect(condoUnits).toHaveLength(16);
    expect(new Set(condoUnits.map((u) => u.id)).size).toBe(16);
    expect(condoUnits.filter((u) => u.block === "frente")).toHaveLength(8);
    expect(condoUnits.filter((u) => u.block === "lado")).toHaveLength(8);
  });

  it("gives every unit a clickable facade inside the view", () => {
    for (const unit of condoUnits) {
      const face = unitFace(unit);
      const [cx, cy] = centroid(face);
      expect(cx).toBeGreaterThan(0);
      expect(cx).toBeLessThan(VIEW_W);
      expect(cy).toBeGreaterThan(0);
      expect(cy).toBeLessThan(VIEW_H);
      // Grande o bastante para clicar sem zoom.
      expect(projectedArea(face)).toBeGreaterThan(600);
    }
  });

  it("stacks the upper floor above the ground floor", () => {
    const ground = condoUnits.find((u) => u.block === "lado" && u.floor === 0 && u.slot === 0)!;
    const upper = condoUnits.find((u) => u.block === "lado" && u.floor === 1 && u.slot === 0)!;
    expect(centroid(unitFace(upper))[1]).toBeLessThan(centroid(unitFace(ground))[1]);
  });
});
