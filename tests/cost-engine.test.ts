import { describe, expect, it } from "vitest";
import {
  calculateTokenCost,
  calculateOptimization,
} from "../src/lib/cost-engine";

describe("Lumen cost engine", () => {
  it("calculates input token cost", () => {
    expect(calculateTokenCost(1000, 1000, 0, {
      input: 2, output: 8
    })).toBe(2);
  });

  it("calculates output token cost", () => {
    expect(calculateTokenCost(1000, 0, 1000, {
      input: 2, output: 8
    })).toBe(8);
  });

  it("calculates combined monthly cost", () => {
    expect(calculateTokenCost(100000, 2000, 500, {
      input: 2, output: 8
    })).toBe(800);
  });

  it("calculates caching savings on input cost only", () => {
    const result = calculateOptimization(
      800, 400, 30, 0, true, false
    );
    expect(result.cacheSavings).toBe(60);
    expect(result.optimizedCost).toBe(740);
  });

  it("applies batch after caching without double counting", () => {
    const result = calculateOptimization(
      800, 400, 30, 20, true, true
    );
    expect(result.cacheSavings).toBe(60);
    expect(result.batchSavings).toBe(74);
    expect(result.optimizedCost).toBe(666);
  });
});
