import { describe, expect, it } from "vitest";
import { WorkloadSchema, WorkloadsSchema } from "../src/lib/workload-schema";

const valid = {
  provider: "OpenAI",
  model: "GPT-4.1",
  requests: 100000,
  inputTokens: 2000,
  outputTokens: 500,
  task: "chat",
  quality: "good-enough",
  cache: 30,
  batch: 20,
};

describe("Workload schema", () => {
  it("accepts valid workload", () => {
    expect(WorkloadSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects empty model", () => {
    expect(WorkloadSchema.safeParse({ ...valid, model: "" }).success).toBe(false);
  });

  it("rejects negative requests", () => {
    expect(WorkloadSchema.safeParse({ ...valid, requests: -1 }).success).toBe(false);
  });

  it("rejects cache above 100", () => {
    expect(WorkloadSchema.safeParse({ ...valid, cache: 101 }).success).toBe(false);
  });

  it("rejects invalid provider", () => {
    expect(WorkloadSchema.safeParse({ ...valid, provider: "Invalid" }).success).toBe(false);
  });

  it("rejects invalid task", () => {
    expect(WorkloadSchema.safeParse({ ...valid, task: "invalid" }).success).toBe(false);
  });

  it("accepts multiple workloads", () => {
    expect(WorkloadsSchema.safeParse({ workloads: [valid, valid] }).success).toBe(true);
  });

  it("rejects more than ten workloads", () => {
    expect(WorkloadsSchema.safeParse({ workloads: Array(11).fill(valid) }).success).toBe(false);
  });
});
