# Pricing Sources

**Project:** Lumen – AI Cost Intelligence  
**Currency:** USD  
**Unit:** USD per 1 million tokens  
**Last reviewed:** 19 December 2026

## Official pricing references

| Provider | Official source |
|---|---|
| OpenAI | https://developers.openai.com/api/docs/pricing |
| Anthropic | https://platform.claude.com/docs/en/about-claude/pricing |
| Google Gemini | https://ai.google.dev/gemini-api/docs/pricing |
| Mistral | https://docs.mistral.ai/deployment/ai-studio/pricing/ |
| DeepSeek | https://api-docs.deepseek.com/quick_start/pricing/ |
| Groq | https://groq.com/pricing/ |
| Together AI | https://www.together.ai/pricing |

## Pricing methodology

Lumen estimates monthly token costs using:

`Monthly cost = (requests × input tokens × input price + requests × output tokens × output price) / 1,000,000`

Input and output prices are evaluated separately.

## Provider-specific pricing considerations

- OpenAI: Check standard input, output, cached input and Batch API prices for the exact model.
- Anthropic: Check standard input/output, cache writes, cache reads and Message Batches pricing.
- Google: Check model-specific input/output, context caching and batch pricing.
- Mistral: Check model-specific token prices and supported batch or caching features.
- DeepSeek: Check model-specific prices, cache-hit pricing and peak/off-peak conditions.
- Groq: Check the exact hosted model and its current token rates.
- Together AI: Check the exact hosted model and any applicable service-specific rates.

## Price verification record

Before adding a model to the application's pricing catalogue, record:

| Field | Required value |
|---|---|
| Provider | Provider name |
| Model | Exact API model ID |
| Input price | USD per 1M input tokens |
| Output price | USD per 1M output tokens |
| Cached input price | If officially published |
| Cache write price | If officially published |
| Batch price | If officially published |
| Source URL | Direct official pricing page |
| Date checked | Date the price was verified |

## Optimization assumptions

1. Model prices must be tied to exact model IDs.
2. Cached input savings apply only to eligible repeated input tokens.
3. Cache write charges must be included where applicable.
4. Batch discounts apply only to eligible requests.
5. Do not stack discounts unless the provider explicitly permits it.
6. Committed-capacity discounts are assumptions unless a provider contract confirms them.
7. Unsupported pricing must be clearly identified rather than estimated as an official price.

## Limitations

Provider pricing and model availability change frequently. The application should label estimates clearly and should not represent unverified or illustrative prices as live provider quotes.