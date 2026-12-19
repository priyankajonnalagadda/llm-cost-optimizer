# Model Quality Tiers — Lumen AI Cost Intelligence

## 1. Purpose

This document defines a practical framework for grouping LLMs into quality tiers for workload-based cost optimization.

The objective is to recommend the lowest-cost model that can reasonably satisfy a workload's quality requirements.

Model selection is task-dependent. A model suitable for classification may not be suitable for complex reasoning, code generation, or multi-step agentic workflows.

These tiers are qualitative starting points for recommendation logic, not universal rankings or guarantees of equivalent output quality.

## 2. Quality Tier Definitions

| Tier | Description | Typical use cases |
|---|---|---|
| Frontier | Higher-capability models intended for demanding tasks requiring strong reasoning, accuracy, and complex instruction following. | Complex reasoning, agentic workflows, difficult coding, advanced RAG. |
| Balanced | Models offering a practical balance of capability, speed, and cost. | General chat, summarisation, routine coding, business Q&A. |
| Economy | Smaller or lower-cost models suitable for well-defined tasks with simpler requirements. | Classification, extraction, tagging, short summaries, simple routing. |

### Recommendation policy

- **Must stay frontier:** Recommend only models in the Frontier tier for the relevant task.
- **Good enough is fine:** Consider Balanced models first, then evaluate Economy models where the task is simple.
- **Cheapest that works:** Evaluate Economy models first, subject to task-specific quality requirements.

A lower tier should only be recommended after evaluating the task's output quality, error tolerance, and reliability requirements.

## 3. Task-Specific Model Tiering

### A. Chat and General Assistance

| Tier | Candidate model families | Reasoning |
|---|---|---|
| Frontier | OpenAI GPT-4.1, Anthropic Claude Opus, Google Gemini Pro | Suitable candidates for complex instructions, nuanced conversations, and multi-turn reasoning. |
| Balanced | OpenAI GPT-4.1 mini, Anthropic Claude Sonnet, Google Gemini Flash | Candidates for general-purpose support and conversational applications. |
| Economy | OpenAI GPT-4.1 nano, Anthropic Claude Haiku | Candidates for simpler conversations and constrained response tasks. |

**Trade-off:** Smaller models may reduce token costs, but complex conversations can require stronger instruction following and contextual reasoning.

### B. Classification and Information Extraction

| Tier | Candidate model families | Reasoning |
|---|---|---|
| Frontier | OpenAI GPT-4.1, Anthropic Claude Sonnet, Google Gemini Pro | Useful when extraction involves ambiguous information, complex documents, or difficult structured decisions. |
| Balanced | OpenAI GPT-4.1 mini, Google Gemini Flash, DeepSeek V3 | Candidates for structured extraction and routine classification. |
| Economy | OpenAI GPT-4.1 nano, Anthropic Claude Haiku, suitable hosted Llama models | Candidates for simple labels, tagging, and predictable extraction schemas. |

**Trade-off:** Economy models are attractive for high-volume classification, but structured-output validity and field-level accuracy must be tested.

### C. Summarisation

| Tier | Candidate model families | Reasoning |
|---|---|---|
| Frontier | OpenAI GPT-4.1, Anthropic Claude Opus, Google Gemini Pro | Candidates for long, complex documents and summaries requiring synthesis. |
| Balanced | Anthropic Claude Sonnet, OpenAI GPT-4.1 mini, Google Gemini Flash | Candidates for routine document and conversation summaries. |
| Economy | Anthropic Claude Haiku, OpenAI GPT-4.1 nano, suitable hosted Llama models | Candidates for short summaries and simple repetitive content. |

**Trade-off:** Context length, source coverage, factual consistency, and omission rates matter alongside token price.

### D. Code Generation

| Tier | Candidate model families | Reasoning |
|---|---|---|
| Frontier | OpenAI GPT-4.1, Anthropic Claude Opus, DeepSeek R1 | Candidates for complex code generation, debugging, and multi-step programming tasks. |
| Balanced | Anthropic Claude Sonnet, OpenAI GPT-4.1 mini, DeepSeek V3 | Candidates for routine code generation and explanation. |
| Economy | Suitable hosted Llama models and smaller provider models | Candidates for boilerplate, simple code transformations, and constrained coding tasks. |

**Trade-off:** Code quality must be evaluated using execution-based tests, correctness, and maintainability rather than response fluency alone.

### E. Retrieval-Augmented Generation (RAG) and Q&A

| Tier | Candidate model families | Reasoning |
|---|---|---|
| Frontier | OpenAI GPT-4.1, Anthropic Claude Opus, Google Gemini Pro | Candidates for multi-document synthesis and complex evidence-based questions. |
| Balanced | Anthropic Claude Sonnet, OpenAI GPT-4.1 mini, Google Gemini Flash | Candidates for routine retrieval-grounded question answering. |
| Economy | OpenAI GPT-4.1 nano, Anthropic Claude Haiku, suitable hosted Llama models | Candidates for short answers grounded in clear retrieved context. |

**Trade-off:** Retrieval quality, context construction, citation correctness, and hallucination rates can matter more than the model's general benchmark score.

### F. Agentic and Multi-Step Workflows

| Tier | Candidate model families | Reasoning |
|---|---|---|
| Frontier | OpenAI GPT-4.1, Anthropic Claude Opus, Google Gemini Pro | Candidates for complex planning, tool selection, and multi-step execution. |
| Balanced | Anthropic Claude Sonnet, OpenAI GPT-4.1 mini, DeepSeek V3 | Candidates for bounded workflows with clearly defined tools and tasks. |
| Economy | Smaller models for individual subtasks, such as classification and routing | Better suited to simple steps than unrestricted autonomous workflows. |

**Trade-off:** Tool-call correctness, recovery from failures, and completion rate must be measured. A cheaper model that repeatedly fails can increase total application cost.

## 4. Provider Coverage

The following provider families are considered in the Lumen workload model.

| Provider | Flagship candidate | Mid-tier candidate | Smallest candidate |
|---|---|---|---|
| OpenAI | GPT-4.1 | GPT-4.1 mini | GPT-4.1 nano |
| Anthropic | Claude Opus | Claude Sonnet | Claude Haiku |
| Google | Gemini 2.5 Pro | Gemini 2.5 Flash | Verify current smallest supported model |
| Mistral | Mistral Large | Mistral Medium | Mistral Small |
| DeepSeek | DeepSeek R1 | DeepSeek V3 | Verify current smaller supported model |
| Hosted open-weight | Llama flagship variant | Llama smaller variant | Smallest supported Llama variant |

**Important:** These are candidate model families for the tiering framework, not confirmation that every model is currently supported by Lumen's pricing engine. Exact model IDs, availability, and current pricing must be verified against official provider documentation before enabling a recommendation.

For hosted open-weight models, the serving provider also matters. The same model family may have different prices, latency, availability, and rate limits across Groq, Together, and other hosting providers.

## 5. Evidence and Benchmark Sources

Model placement should be reviewed against public benchmarks and provider documentation.

### General capability and task benchmarks

1. **Microsoft Foundry Model Benchmarks**  
   https://learn.microsoft.com/en-us/azure/foundry/concepts/model-benchmarks  
   Provides information about reasoning, knowledge, question answering, mathematics, coding, and agentic task benchmarks.

2. **Chatbot Arena Leaderboard**  
   https://arena.ai/leaderboard  
   Provides human preference comparisons across model responses. Useful for general conversational quality, but not a substitute for workload-specific evaluation.

3. **SWE-bench**  
   https://www.swebench.com/  
   Useful for evaluating models on real-world software engineering tasks.

4. **GAIA Benchmark**  
   https://hal.cs.princeton.edu/gaia  
   Evaluates general AI assistant capabilities involving reasoning, browsing, and tool use.

5. **Stanford AI Index 2026**  
   https://hai.stanford.edu/ai-index/2026-ai-index-report  
   Provides broader research context on language-model performance and benchmark trends.

### Provider documentation

- OpenAI models: https://platform.openai.com/docs/models
- Anthropic models: https://docs.anthropic.com/en/docs/about-claude/models
- Google Gemini models: https://ai.google.dev/gemini-api/docs/models
- Mistral models: https://docs.mistral.ai/getting-started/models/
- DeepSeek models: https://api-docs.deepseek.com/
- Groq models: https://console.groq.com/docs/models
- Together models: https://docs.together.ai/docs/serverless-models

## 6. How Lumen Should Apply These Tiers

The recommendation process should follow these steps:

1. Identify the workload's task type.
2. Read the user's quality requirement.
3. Identify candidate models that meet the required quality tier.
4. Compare verified input and output token prices.
5. Select the lowest-cost eligible candidate.
6. Explain the quality and performance trade-offs.
7. Encourage workload-specific evaluation before production migration.

For example, a high-volume ticket classification workload may be suitable for an Economy model if it meets the required accuracy threshold. A multi-step coding assistant may need a Frontier model because errors can have a much higher downstream cost.

## 7. Limitations and Validation

Public benchmark results are useful evidence, but they do not guarantee performance on a specific application's data.

Benchmark results can vary based on:

- Benchmark version and evaluation methodology.
- Prompt design and reasoning configuration.
- Context length and output constraints.
- Model version and provider implementation.
- Tool availability and surrounding application architecture.

Before making a production recommendation, teams should run representative evaluation datasets and compare accuracy, latency, failure rates, and total cost.

Lumen's current tiers are a qualitative recommendation framework. They should not be presented as empirically validated equivalence classes.

## 8. Future Improvements

- Maintain versioned model catalogues for all supported providers.
- Attach benchmark evidence to individual model placements.
- Introduce workload-specific evaluation thresholds.
- Track model availability and pricing changes.
- Add quality-versus-cost comparisons for the top three eligible candidates.
- Support custom evaluation datasets for enterprise workloads.

**Core principle:** The best optimization is not always the cheapest model. It is the lowest-cost model that reliably meets the workload's quality requirements.