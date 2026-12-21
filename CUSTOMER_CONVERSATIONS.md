# CUSTOMER_CONVERSATIONS.md

# Customer Discovery and Market Research

## 1. Research Objective

I wanted to understand the problems developers and startups face when managing LLM API expenses, selecting models, and optimizing AI workloads.

Lumen AI Cost Intelligence is designed to help developers estimate monthly AI costs, compare model options, and identify potential savings through model selection, prompt caching, and batch processing.

For this research, I reviewed publicly available developer discussions, engineering experiences, and industry research from Microsoft and Google Cloud.

**Research method:** Secondary research using public online sources.

**Important distinction:** These are public developer experiences and expert research, not interviews conducted personally by me. Spending figures and results are self-reported where applicable.

---

## 2. Customer Research 1 — Managing LLM API Costs in Production

**Source:** Reddit — r/LangChain  
**Date:** December 11, 2025  
**Participant:** Developer working on an AI product  
**Reported monthly spending:** Not disclosed.

### Problem

The developer explained that their OpenAI and Anthropic bills were increasing as the product started scaling. API expenses were becoming an important part of the product's budget.

The developer wanted to understand which optimization methods actually worked and whether dedicated cost-monitoring tools were useful.

### Experience and discussion

The discussion highlighted several approaches:

- Breaking down the application into individual LLM workflows.
- Identifying expensive model calls.
- Replacing expensive models with smaller alternatives for simpler tasks.
- Improving prompts and evaluating model quality.
- Tracking which parts of the application contribute most to spending.

One response also emphasized that teams should first make their workflow reliable and then optimize the simpler parts of the pipeline.

### Key finding

Developers need visibility into where their LLM spending comes from before they can make effective optimization decisions.

### Relevance to Lumen

This supports workload-level cost analysis instead of showing only a single monthly spending figure.

**Product decisions influenced:**
1. Separate cost calculations for individual workloads.
2. Compare model options for each workload.
3. Show the estimated savings from changing models.
4. Explain the assumptions behind recommendations.

**Original source:**  
https://www.reddit.com/r/LangChain/comments/1pju3z0/how_are_you_handling_llm_api_costs_in_production/

---

## 3. Customer Research 2 — Unexpected Production Token Costs

**Source:** Hugging Face Forums  
**Date:** August 24, 2026  
**Participant:** Developer building an LLM-powered mobile application  
**Reported cost difference:** Approximately four times the original estimate. Exact monthly spending was not disclosed.

### Problem

The developer described an LLM-powered assistant integrated into a mobile application using a product knowledge base and conversational memory.

During development and QA, the estimated per-session costs appeared reasonable. After the application reached real users, the API bill was approximately four times higher than expected.

The developer identified two major reasons:

- Full conversation history was repeatedly sent with each request.
- Retrieved knowledge-base context was repeatedly included, even when it had not changed.

### Approaches implemented

The developer described four optimization techniques:

1. Prompt caching for repeated context.
2. Summarizing and truncating older conversation history.
3. Caching retrieval results when the conversation topic remained similar.
4. Routing simpler requests to smaller models.

The author reported that the combined changes reduced per-session costs substantially, but this was a self-reported result.

### Key finding

Repeated context and unrealistic development assumptions can cause production costs to grow unexpectedly.

### Relevance to Lumen

This supports the importance of realistic token assumptions and identifying repeated-prefix opportunities.

**Product decisions influenced:**
1. Include input and output token estimates separately.
2. Capture repeated-prefix percentages.
3. Include prompt caching savings estimates.
4. Allow workload-specific monthly request volumes.
5. Explain the assumptions used in savings calculations.

**Original source:**  
https://discuss.huggingface.co/t/token-cost-blew-up-in-production-how-are-you-handling-context-compression-for-mobile-embedded-llm-features/179178

---

## 4. Customer Research 3 — Controlling LLM Costs as Usage Grows

**Source:** Reddit — r/SaaS  
**Date:** August 13, 2026  
**Participants:** Developers discussing LLM cost management  
**Reported monthly spending:** Not disclosed.

### Problem

A developer described how LLM expenses became harder to understand as product usage increased.

The discussion highlighted that API costs are not determined only by model prices. Long context, retries, agent loops, and unnecessary model calls can also increase spending.

### Approaches discussed

Developers in the discussion described:

- Sending simpler requests to cheaper models.
- Using more capable models for tasks that require them.
- Tracking retries and unnecessary repeated calls.
- Separating failed downstream operations from successful LLM calls.
- Limiting unnecessary agent iterations.

One response emphasized that routing by task type can be more useful than selecting a cheaper model for the entire application.

### Key finding

Model pricing alone does not explain the total cost of an AI application. Request patterns, retries, and workflow design also matter.

### Relevance to Lumen

This supports recommendations based on workload complexity and makes it important to avoid presenting model-price comparisons as guaranteed total savings.

**Product decisions influenced:**
1. Compare models by workload type.
2. Consider quality requirements when recommending cheaper models.
3. Make the cost assumptions transparent.
4. Avoid double counting optimization savings.

**Original source:**  
https://www.reddit.com/r/SaaS/comments/1vn1xur/how_are_you_managing_llm_costs/

---

## 5. Industry Research — Microsoft Developer

**Source:** Microsoft Developer — Azure Essentials Show  
**Video:** Why AI Agents Cost So Much  
**Published:** October 20, 2026  
**Speakers:** Takuto Higuchi and Sindhura Bandhakavi, Director of Engineering at Microsoft CoreAI.

### Main topic

The discussion explores the economics of AI agents and why their operating costs can increase as usage scales.

It covers:

- Token consumption and model costs.
- Model routing.
- Agent optimization.
- Measuring AI return on investment.
- Balancing cost, performance, and output quality.

The discussion also explains why reducing token usage alone is not always the best optimization strategy.

### Key finding

AI cost optimization should consider the business value and quality of the output, not just the number of tokens consumed.

### Relevance to Lumen

This supports Lumen's approach of recommending models according to workload requirements and explaining the cost and quality trade-offs.

**Product decisions influenced:**
1. Quality-aware model recommendations.
2. Transparent cost comparisons.
3. Separate current and optimized spending.
4. Clear explanations for optimization recommendations.

**Original video:**  
https://www.youtube.com/watch?v=QQHy0Ekesgc

---

## 6. Industry Research — Google Cloud

**Source:** Google Cloud  
**Report:** The Unit Economics of Agentic AI  
**Research type:** Industry research report.

### Main topic

Google Cloud's report examines how organizations can estimate, optimize, and govern the costs of agentic AI solutions.

It highlights the importance of understanding the economics of AI workloads rather than relying only on the price of an individual model call.

### Key areas relevant to Lumen

- Estimating AI workload costs.
- Understanding the economics of agentic systems.
- Optimizing resource consumption.
- Governing AI usage and expenses.
- Evaluating cost efficiency as AI usage grows.

### Relevance to Lumen

This supports the need for realistic workload assumptions, transparent cost calculations, and optimization recommendations that consider the wider application.

**Product decisions influenced:**
1. Provide monthly and annual cost estimates.
2. Make workload assumptions editable.
3. Show potential savings separately by optimization method.
4. Explain that estimates depend on actual usage and provider pricing.

**Original report:**  
https://services.google.com/fh/files/misc/google_cloud_unit_economics_of_agentic_ai_2026.pdf

---

## 7. Common Problems Identified

After reviewing the developer discussions and industry research, I identified the following recurring themes.

| Problem | Opportunity for Lumen |
|---|---|
| Increasing API bills | Monthly and annual cost forecasting |
| Difficult workload-level cost visibility | Individual workload analysis |
| Expensive models used for simple tasks | Quality-aware model recommendations |
| Repeated prompts and context | Prompt caching estimates |
| Unnecessary model calls and retries | More efficient workload assumptions |
| Unpredictable production usage | Editable request and token inputs |
| Unclear optimization trade-offs | Transparent savings breakdown |

---

## 8. How the Research Influenced Lumen

The research helped me focus on the following product capabilities.

### Workload-level analysis

Users can enter multiple workloads and estimate the cost of each one instead of relying on a single overall number.

### Model recommendations

The application compares model options based on task type and quality requirements.

### Prompt caching

Lumen considers repeated-prefix usage when estimating possible caching savings.

### Batch processing

The application considers whether suitable workloads can use delayed processing to reduce costs.

### Transparent savings

The results explain the difference between current and optimized spending, including the assumptions behind the calculations.

### Shareable reports

Users can share their cost analysis to communicate optimization opportunities.

---

## 9. Main Learnings

My main learning is that LLM cost optimization is not simply about selecting the model with the lowest token price.

The right model depends on workload complexity, output quality, context size, and response-time requirements.

I also learned that development estimates can differ significantly from production expenses. Repeated context, unnecessary requests, and retries can contribute to costs that are difficult to identify without workload-level visibility.

Another important learning is that optimization methods should be evaluated separately. Combining savings estimates without considering overlap can produce misleading results.

These findings influenced my decision to make Lumen's recommendations workload-specific and its cost calculations transparent.

---

## 10. Research Limitations and Next Steps

This document is based on public developer discussions and industry research. It does not represent three direct customer interviews conducted by me.

Reddit and forum posts are individual self-reported experiences. Their reported spending and savings have not been independently audited. Microsoft and Google Cloud provide industry-level insights rather than feedback from Lumen customers.

The next step is to conduct direct conversations with independent developers, startup founders, and technical leads who currently use LLM APIs.

I would validate their actual monthly spending, provider choices, cost-monitoring practices, and interest in model optimization. Their direct feedback and quotes will be documented separately.

---

## 11. Sources

1. Reddit — How are you handling LLM API costs in production?  
   https://www.reddit.com/r/LangChain/comments/1pju3z0/how_are_you_handling_llm_api_costs_in_production/

2. Hugging Face — Token Cost Blew Up in Production  
   https://discuss.huggingface.co/t/token-cost-blew-up-in-production-how-are-you-handling-context-compression-for-mobile-embedded-llm-features/179178

3. Reddit — How are you managing LLM costs?  
   https://www.reddit.com/r/SaaS/comments/1vn1xur/how_are_you_managing_llm_costs/

4. Microsoft Developer — Why AI Agents Cost So Much  
   https://www.youtube.com/watch?v=QQHy0Ekesgc

5. Google Cloud — The Unit Economics of Agentic AI  
   https://services.google.com/fh/files/misc/google_cloud_unit_economics_of_agentic_ai_2026.pdf