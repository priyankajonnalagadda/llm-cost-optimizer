# AI Prompts – Lumen AI Cost Intelligence

## Overview

One of the main features I wanted to build in Lumen was the ability to understand a workload described in normal language. Not every user knows the technical details of their AI usage, so I wanted to make the input process easier.

For example, instead of manually entering every field, a user should be able to describe what their application does and provide the usage details they know. The AI intake feature then helps convert that description into structured workload information.

## 1. Workload Extraction Prompt

The prompt is designed to extract useful workload details without making up information that the user has not provided.

**Prompt used as the design for workload extraction:**

```text
You are an assistant that helps users describe their AI workloads.

Read the user's description and extract the available workload
information into the required structured format.

Identify details such as:
- AI provider
- Model or model tier, if mentioned
- Task type
- Monthly request volume
- Average input tokens
- Average output tokens
- Repeated prompt prefix percentage
- Whether the workload can wait up to 24 hours

Important rules:
- Do not invent missing values.
- Use null for information that is not provided.
- Do not assume a provider or model without evidence.
- Keep inferred information separate from explicitly provided details.
- Return structured output that follows the expected schema.
- If the description is unclear, indicate that it needs user review.
```

## 2. Structured Output and Validation

The extracted information needs to follow the workload structure expected by the application.

I used TypeScript and Zod validation to check the data before it is used by the cost analysis flow.

The main fields include:

- Provider and model information.
- Task type and quality requirements.
- Monthly request volume.
- Input and output token estimates.
- Repeated-prefix percentage.
- Batch processing eligibility.

If required information is missing or invalid, the user should be able to review and correct it instead of relying on an incorrect estimate.

## 3. Why I Used This Approach

I wanted the intake feature to make the application easier for people who may not know all the technical details of LLM pricing.

At the same time, I did not want AI to silently fill in missing information. Cost estimates depend on the workload details, so incorrect assumptions could lead to misleading results.

That is why validation and user review are important parts of this process.

## 4. Challenges and Improvements

During development, I learned that natural-language descriptions can be incomplete or ambiguous. A user might explain the purpose of an application without mentioning token usage or monthly request volume.

The main things I focused on were:

- Keeping the extracted output structured.
- Handling missing information safely.
- Validating the response before using it.
- Allowing users to review and edit the extracted details.
- Keeping a manual input option available.

## 5. Future Improvements

I would like to improve the intake feature by testing it with more real-world workload descriptions, handling more ambiguous inputs, and adding better feedback when important information is missing.

I would also like to compare the extracted information against the user's final edited values to understand where the AI intake needs improvement.