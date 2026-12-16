
# Lumen – System Architecture

## 1. Architecture Overview

Lumen is a Next.js-based AI cost intelligence platform.

It accepts natural-language workload descriptions, extracts structured information using OpenAI, and presents estimated cost optimization opportunities.

## 2. Technology Architecture

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS

### Backend
- Next.js API Routes
- OpenAI API integration
- Zod schema validation

### Storage
- Browser LocalStorage for workload persistence.

## 3. System Flow

```text
User
 |
 v
Landing Page
 |
 v
Workload Analyzer
 |
 v
Natural Language Input
 |
 v
Next.js API Route
 |
 v
Input Validation
 |
 v
OpenAI API
 |
 v
Structured JSON Response
 |
 v
Zod Validation
 |
 v
Workload Configuration
 |
 v
LocalStorage
 |
 v
Cost Calculation Engine
 |
 v
Optimization Results Dashboard
```

## 4. API Design

### POST /api/intake

Purpose:
Extract structured AI workload information from natural-language descriptions.

Request:

```json
{
  "description": "We use GPT-4.1 for customer support. We process 100000 requests monthly, with 2000 input tokens and 500 output tokens."
}
```

Response:

```json
{
  "success": true,
  "message": "Workloads extracted successfully.",
  "data": {
    "workloads": [
      {
        "provider": "OpenAI",
        "model": "GPT-4.1",
        "requests": 100000,
        "inputTokens": 2000,
        "outputTokens": 500,
        "task": "chat",
        "quality": "good-enough",
        "cache": 60,
        "batch": 30
      }
    ]
  }
}
```

## 5. Workload Validation

Zod validates extracted workload information.

Validation includes:
- Provider and model names
- Monthly request volume
- Input and output token counts
- Task classification
- Quality requirements
- Cache percentage
- Batch processing percentage

## 6. Cost Optimization Engine

The cost engine estimates:

1. Current monthly API expenditure.
2. Alternative model expenditure.
3. Potential prompt caching savings.
4. Potential batch processing savings.
5. Optimized monthly expenditure.
6. Monthly and annual savings.

All estimates depend on configured pricing assumptions and eligibility.

## 7. Error Handling

The API handles:
- Invalid JSON requests
- Missing API configuration
- Invalid API credentials
- API quota and rate limits
- Invalid AI-generated responses
- Unexpected server errors

## 8. Security Considerations

- API credentials are stored in environment variables.
- API keys are never exposed in frontend code.
- Zod validates structured AI responses.
- Environment files are excluded through `.gitignore`.

## 9. Future Architecture Improvements

- Database integration
- Authentication and authorization
- Multi-provider pricing services
- Background workload processing
- Historical analytics
- Production monitoring
- Automated testing

## 10. Conclusion

Lumen combines AI-powered workload extraction, structured validation, and cost optimization calculations to help organizations make informed decisions about their LLM infrastructure spending.
