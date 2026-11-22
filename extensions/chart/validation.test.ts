import assert from "node:assert/strict";
import { validateChart, type ChartInput } from "./validation.ts";

validateChart({ x: [0, 1], y: [2, 2] });
validateChart({ x: [-1e12, 1e12], y: [0, 1], title: "x".repeat(120) });
validateChart({ x: Array(10_000).fill(0), y: Array(10_000).fill(1) });
validateChart({ x: [1_800_000_000_000, 1_800_000_001_000], y: [0, 1] });
for (const input of [
  { x: [], y: [] },
  { x: [1], y: [1] },
  { x: [0, 1], y: [0, 1, 2] },
  { x: Array(10_001).fill(0), y: Array(10_001).fill(0) },
  { x: [NaN, 1], y: [0, 1] },
  { x: [0, Infinity], y: [0, 1] },
  { x: [0, 1], y: [-Infinity, 1] },
  { x: [0, "1"], y: [0, 1] },
  { x: Array(2), y: [0, 1] },
  { x: null, y: [0, 1] },
  { x: [0, 1], y: [0, 1], title: "x".repeat(121) },
  { x: [0, 1], y: [0, 1], title: 1 },
]) {
  assert.throws(() => validateChart(input as ChartInput));
}
console.log("Validation passed: 4 valid and 12 invalid inputs.");
