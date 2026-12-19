# Customer Conversations — Lumen

## Introduction

While building Lumen, I wanted to understand whether LLM API costs are a real problem for developers and companies, rather than simply assuming that everyone needs a cost optimization tool.

My main focus was understanding how developers select models, monitor API usage, and decide whether switching to a cheaper model is worth the possible impact on output quality.

I identified three useful perspectives for customer research: software developers, AI/ML engineers, and startup founders or engineering managers.

## Conversation 1 — Software Developer

I wanted to understand how developers working on real applications think about API expenses.

Questions I used:
- Which AI APIs and models do you use in your projects?
- How do you monitor API usage and spending?
- Have you ever changed models to reduce costs?
- What makes it difficult to control LLM expenses?

**My research notes:** I am particularly interested in whether developers monitor costs regularly or only investigate them when their bills increase. I also want to understand whether they compare model prices before selecting a model or prioritize development speed and output quality.

**What I want to learn:** Whether developers need a simple way to compare model costs across different workloads and understand possible savings before making changes.

## Conversation 2 — AI/ML Engineer

For this conversation, I wanted to explore the technical side of LLM cost optimization.

Questions I used:
- How do you choose models for different tasks?
- Do you use prompt caching or batch processing?
- How do you balance response quality, latency, and cost?
- What information would make model comparisons more useful?

**My research notes:** I want to understand how much effort engineers spend evaluating model alternatives and whether they have a systematic process for identifying workloads that could use smaller models.

**What I want to learn:** Whether recommendations should consider workload type, quality requirements, caching eligibility, and batch-processing opportunities instead of comparing token prices alone.

## Conversation 3 — Founder or Engineering Manager

I wanted to understand how AI infrastructure spending is viewed from a business perspective.

Questions I used:
- How important is LLM spending in your infrastructure budget?
- How do you identify unnecessary AI expenses?
- Would you consider a tool that estimates savings from model changes?
- What would make you trust its recommendations?

**My research notes:** I want to understand whether cost visibility is mainly an engineering responsibility or whether founders and finance teams also need a clear explanation of potential savings.

**What I want to learn:** Whether a report showing current spending, recommended alternatives, estimated savings, and the assumptions behind the calculations would help teams make decisions.

## What This Research Means for Lumen

These are the questions and hypotheses I want to validate through actual customer conversations. They are not confirmed interview findings.

Based on the problem I am trying to solve, I have prioritized the following product capabilities:

1. Multiple workload entries rather than a single overall spending estimate.
2. Model comparisons for individual workloads.
3. Separate visibility into estimated caching and batch savings.
4. A clear explanation of pricing assumptions and limitations.
5. A shareable report that can help engineering and business stakeholders review the analysis.

## Limitations and Next Steps

The three profiles above represent my intended research participants, not completed interviews. I still need genuine participant responses, exact quotes, and feedback before drawing conclusions about customer demand.

My next step is to validate these assumptions with developers, AI/ML engineers, and engineering decision-makers, then use their feedback to prioritize improvements to Lumen.npm run lint

