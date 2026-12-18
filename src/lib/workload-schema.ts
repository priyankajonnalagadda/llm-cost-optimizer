import { z } from "zod";

export const WorkloadSchema = z.object({
  provider: z.enum([
    "OpenAI", "Anthropic", "Google", "Mistral",
    "DeepSeek", "Groq", "Together", "Other"
  ]),
  model: z.string().min(1).max(100),
  requests: z.number().finite().min(0),
  inputTokens: z.number().finite().min(0),
  outputTokens: z.number().finite().min(0),
  task: z.enum([
    "chat", "classification", "summarisation",
    "code", "rag", "agentic"
  ]),
  quality: z.enum(["frontier", "good-enough", "cheapest"]),
  cache: z.number().finite().min(0).max(100),
  batch: z.number().finite().min(0).max(100),
});

export const WorkloadsSchema = z.object({
  workloads: z.array(WorkloadSchema).min(1).max(10),
});
