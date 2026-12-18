
# Lumen – Testing Documentation

## 1. Testing Overview

This document describes the testing strategy for Lumen AI Cost Intelligence.

The objective is to verify API functionality, workload validation, cost calculations, and application reliability.

## 2. Testing Environment

- Node.js
- Next.js
- TypeScript
- OpenAI API
- Zod
- Browser Developer Tools
- PowerShell

## 3. API Testing

### Endpoint

POST /api/intake

### Valid Request

```json
{
  "description": "We use GPT-4.1 for customer support. We process 100000 requests monthly, with 2000 input tokens and 500 output tokens. 60% of input tokens are repeated and 30% of requests can wait 24 hours."
}
```

Expected result:
- Successful API response.
- Structured workload extraction.
- Validated workload information.

### Invalid Request

```json
{
  "description": ""
}
```

Expected result:
- HTTP 400 response.
- Validation error message.

## 4. Functional Testing

| Test Case | Expected Result |
|---|---|
| Enter workload description | Description accepted |
| Extract workload | Structured workload returned |
| Configure model | Model selection updated |
| Change request volume | Workload values updated |
| Calculate costs | Cost estimates displayed |
| Compare alternative models | Alternative cost displayed |
| Enable prompt caching | Estimated cache savings calculated |
| Enable batch processing | Estimated batch savings calculated |
| View results | Results dashboard displayed |
| Edit workload | Return to configuration |

## 5. Error Handling Tests

| Scenario | Expected Behavior |
|---|---|
| Missing API key | Configuration error |
| Invalid API key | Authentication error |
| API quota exceeded | Quota error |
| Invalid JSON | HTTP 400 |
| Empty description | HTTP 400 |
| Invalid AI response | Validation error |

## 6. Cost Calculation Validation

Example test scenario:

- Current monthly cost: $800
- Alternative model cost: $160
- Cache savings: $48
- Batch savings: $16.80

Expected optimized cost:

$160 - $48 - $16.80 = $95.20

Expected monthly savings:

$800 - $95.20 = $704.80

Expected annual savings:

$704.80 × 12 = $8,457.60

## 7. Manual Testing Checklist

- [ ] Landing page loads successfully.
- [ ] Analyze page loads successfully.
- [ ] Workload extraction works with a valid API key and available quota.
- [ ] Workload configuration displays correctly.
- [ ] Cost calculations are consistent.
- [ ] Optimization results display correctly.
- [ ] Edit workload navigation works.
- [ ] Error messages display appropriately.
- [ ] Application works without console errors.

## 8. Future Testing Improvements

- Unit testing with Jest or Vitest.
- API integration testing.
- End-to-end testing with Playwright.
- Automated cost calculation tests.
- Performance and load testing.

## 9. Conclusion

Testing helps ensure that Lumen provides reliable workload extraction, consistent cost calculations, and a usable optimization experience.
