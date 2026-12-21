# Model Tiers – Lumen AI Cost Intelligence

## Overview

While building Lumen, I wanted the recommendations to consider both cost and the type of work a model needs to perform. Choosing the cheapest model is not always the best option because different workloads have different requirements.

I grouped models into three broad tiers based on their capabilities. These tiers are used as a way to compare possible options, rather than a guarantee that every model in a tier will perform equally well.

## 1. Basic Tier

The Basic tier is intended for simple and repetitive tasks where advanced reasoning is not usually required.

Some suitable use cases include:
- Text classification and categorization.
- Simple extraction and formatting.
- Basic summarization.
- FAQ responses and routine queries.

For these workloads, a smaller or faster model may be sufficient and can help reduce token costs.

## 2. Standard Tier

The Standard tier is intended for workloads that need a balance between cost and output quality.

Some suitable use cases include:
- General question answering.
- Content generation.
- Document summarization.
- Customer support responses.
- Everyday coding assistance.

This tier is useful when a task needs more context and reasoning than a basic request but does not always require a high-end model.

## 3. Advanced Tier

The Advanced tier is intended for complex workloads where accuracy, reasoning, and output quality are more important.

Some suitable use cases include:
- Complex reasoning and analysis.
- Multi-step problem solving.
- Advanced coding and debugging.
- Long or detailed document analysis.
- Tasks that require more careful responses.

These models may cost more, so I would use them when the workload actually needs their capabilities.

## How I Approach Model Recommendations

When comparing models, I consider the task type, expected quality, token usage, and estimated monthly cost.

My general approach is:

- Use a Basic model for simple and repetitive tasks.
- Use a Standard model for regular workloads that need a balance of quality and cost.
- Use an Advanced model for tasks that require stronger reasoning or more complex outputs.

The recommendation should also consider whether a model can meet the workload's quality requirements. A cheaper model should not be recommended just because its token price is lower.

## Important Considerations

Model capabilities and pricing change over time. The same model may also perform differently depending on the task, prompt, and context.

The tier labels in Lumen are broad categories for cost comparison. They are not official classifications from the AI providers, and model suitability should ideally be checked through workload-specific testing.

## Future Improvements

I would like to improve this feature by adding benchmark-based comparisons and regularly updating model pricing. It would also be useful to let users compare multiple model options for the same workload and choose based on their own quality and cost requirements.

My goal is to make the recommendations practical, so users can understand not only which option costs less but also whether it is suitable for their actual use case.