export interface ChartInput {
  x: number[];
  y: number[];
  title?: string;
}

export function validateChart(input: ChartInput): void {
  for (const name of ["x", "y"] as const) {
    const values = input[name];
    if (!Array.isArray(values) || values.length < 2 || values.length > 10_000) {
      throw new Error(`${name} must contain 2 to 10000 numbers.`);
    }
    for (const value of values) {
      if (!Number.isFinite(value)) {
        throw new Error(`${name} values must be finite numbers.`);
      }
    }
  }
  if (input.x.length !== input.y.length) {
    throw new Error("x and y must have the same length.");
  }
  if (input.title !== undefined && (typeof input.title !== "string" || input.title.length > 120)) {
    throw new Error("title must be a string of at most 120 characters.");
  }
}
