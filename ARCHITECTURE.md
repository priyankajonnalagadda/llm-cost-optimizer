# Lumen – System Architecture

## 1. Project Overview

Lumen is an AI cost intelligence platform built to help teams understand their LLM usage and identify opportunities to reduce AI infrastructure costs.

Users can enter workload details manually or describe their AI usage in plain English. The application extracts structured workload information, validates the inputs, estimates current model costs, compares alternative models, and presents potential savings.

The application also supports saving and sharing cost reports through unique public report links.

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Application framework and server-side API routes |
| React | User interface |
| TypeScript | Type-safe application development |
| Tailwind CSS | Responsive styling |
| OpenAI API | Natural-language workload extraction |
| Zod | Input and structured response validation |
| Supabase | Persistent storage for reports and leads |
| PostgreSQL | Database behind Supabase |
| Resend | Optional transactional email integration |
| Vercel | Application deployment |
| Vitest | Automated testing |

## 3. High-Level Architecture

The application follows a Next.js architecture with frontend pages, server-side API routes, reusable business logic, and external services.

```text
                    USER
                      |
                      v
              Next.js Application
                      |
          +-----------+-----------+
          |                       |
          v                       v
     Workload Input          Results Dashboard
          |                       ^
          v                       |
     Intake API             Cost Engine
          |                       |
          v                       |
     Input Validation             |
          |                       |
          v                       |
       OpenAI API                 |
          |                       |
          v                       |
   Structured Workloads ----------+
                                  |
                    +-------------+-------------+
                    |                           |
                    v                           v
              Supabase Database           Public Reports
                    |
                    v
                Lead Storage
                    |
                    v
              Optional Resend Email
```

## 4. Main Application Components

### 4.1 Frontend

The frontend is built with Next.js, React, TypeScript, and Tailwind CSS.

Main application pages:

- **Landing Page:** Introduces Lumen and its purpose.
- **Workload Analyzer:** Allows users to enter workload information manually or describe it in natural language.
- **Results Dashboard:** Displays estimated current costs, optimized costs, savings, and recommendations.
- **Public Report Page:** Displays a saved report using its unique public ID.

### 4.2 Workload Intake API

**Endpoint:** `POST /api/intake`

This endpoint accepts a natural-language description of an AI workload.

The request is validated before being processed. The OpenAI API is used to extract relevant workload information into a structured format.

The extracted information includes:

- AI provider and model
- Monthly request volume
- Average input tokens
- Average output tokens
- Workload task type
- Quality requirements
- Repeated-prefix percentage
- Batch processing eligibility

The extracted result is validated against the workload schema before it is returned to the frontend.

If extraction fails or the response does not meet the expected schema, the application can use the manual workload input flow.

### 4.3 Workload Validation

Zod is used to validate workload data.

Validation covers:

- Required fields
- Supported provider and model values
- Request volume
- Input and output token counts
- Task classification
- Quality tier
- Cache and batch-related percentages

This helps prevent invalid or incomplete workload data from reaching the cost calculation engine.

### 4.4 Cost Calculation Engine

The cost engine calculates estimated monthly spending for each workload.

The main calculations include:

**Input token cost**

`(Monthly requests × Input tokens × Input price per million) / 1,000,000`

**Output token cost**

`(Monthly requests × Output tokens × Output price per million) / 1,000,000`

The engine then evaluates alternative models and applicable optimization strategies.

The optimization analysis includes:

- Model downgrade opportunities
- Prompt caching opportunities
- Batch processing opportunities
- Routing suitable requests to lower-cost models

The final dashboard presents estimated current spending, optimized spending, monthly savings, and annual savings.

All results are estimates based on configured pricing data and workload assumptions. Actual savings depend on provider pricing, model suitability, and feature eligibility.

## 5. Data Flow

The typical application workflow is:

1. The user opens Lumen and enters workload information.
2. The user chooses manual entry or natural-language extraction.
3. The intake API processes the description when AI extraction is selected.
4. The extracted information is validated using Zod.
5. The user reviews and adjusts the workload information.
6. The cost engine calculates current estimated spending.
7. Alternative models and optimization strategies are evaluated.
8. The results dashboard displays cost comparisons and estimated savings.
9. The user can save the report and receive a unique shareable URL.
10. A user can optionally submit contact details through the lead capture flow.

## 6. API Design

### POST /api/intake

**Purpose:** Extract structured workload information from natural-language input.

Example request:

```json
{
  "description": "We use GPT-4.1 for customer support. We process 100000 requests monthly, with 2000 input tokens and 500 output tokens."
}
```

Example response structure:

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

The values above illustrate the expected response structure. Actual extracted values depend on the user's description and validation.

### POST /api/intake/reports

**Purpose:** Save a generated cost report.

The endpoint validates the report payload and stores the report in the Supabase database. A unique public ID is returned for sharing.

### GET /api/intake/reports/[id]

**Purpose:** Retrieve a previously saved report.

The endpoint validates the report ID and retrieves the corresponding report from Supabase.

### POST /api/intake/leads

**Purpose:** Store lead information associated with a report.

The endpoint validates the submitted contact information and report reference before storing the lead. Email delivery can be handled through Resend when the required environment variables are configured.

## 7. Database Design and Storage

Supabase is used for persistent report and lead storage.

### Reports

The `lumen_reports` table stores generated report data.

The stored information includes:

- Unique public report ID
- Report totals
- Workload details
- Creation timestamp

### Leads

The `lumen_leads` table stores submitted lead information associated with saved reports.

The report and lead data are handled separately so that public report sharing does not require exposing contact information.

### Browser Storage

Browser LocalStorage is used for local workload persistence where applicable. It helps retain workload information between page reloads.

Supabase is used for persistent reports and lead records.

## 8. Security and Error Handling

Security and validation are important because the application processes user input and external API requests.

Current design considerations include:

- API credentials are stored in environment variables.
- OpenAI and Supabase secret keys are used on the server side.
- Secret keys are not included in frontend code.
- Environment files are excluded from Git.
- Zod validates structured workload data.
- Report IDs are validated before database retrieval.
- Report payloads have size and workload-count limits.
- Public reports are designed to contain report information rather than lead contact details.

The API also handles common errors, including:

- Invalid JSON requests
- Missing environment configuration
- Invalid API credentials
- AI extraction failures
- Invalid structured responses
- Database errors
- Missing reports
- Unexpected server errors

## 9. Deployment Architecture

The application is deployed on Vercel and connected to the GitHub repository.

Deployment workflow:

```text
Local Development
       |
       v
   Git Changes
       |
       v
  GitHub Repository
       |
       v
  Vercel Deployment
       |
       v
  Production Application
       |
       +-----------> OpenAI API
       |
       +-----------> Supabase
       |
       +-----------> Resend (Optional)
```

Environment variables are configured separately in the deployment environment.

Important environment variable names:

- `OPENAI_API_KEY`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_APP_URL`
- `RESEND_API_KEY` (optional)
- `RESEND_FROM_EMAIL` (optional)

Secret values should never be committed to the repository or included in public documentation.

## 10. Performance and Scaling Considerations

The application is designed so that frontend rendering, workload processing, cost calculations, and report storage are handled by separate components.

If usage grows to approximately 10,000 reports per day, the following improvements would help support the increased workload:

1. Use database indexes on public report IDs and frequently queried fields.
2. Apply request rate limits to public APIs.
3. Keep workload calculations efficient and avoid unnecessary repeated computations.
4. Add background processing for operations that do not need an immediate response.
5. Monitor API usage, response times, database performance, and error rates.
6. Use pagination for report and lead queries.
7. Add caching for suitable frequently accessed data.
8. Monitor external AI API costs and configure usage limits.

These are scaling considerations rather than claims that the application has already been load-tested at 10,000 reports per day.

## 11. Design Decisions and Trade-offs

### Next.js API Routes

Using Next.js API routes keeps frontend and backend functionality within one application, reducing deployment complexity.

### TypeScript

TypeScript improves maintainability and helps catch type-related issues during development.

### Zod Validation

Zod provides a clear way to validate extracted workload information before using it in calculations.

### Supabase

Supabase provides managed PostgreSQL storage and simplifies persistent report and lead management.

### Configured Pricing Data

Using configured pricing data makes cost calculations predictable and testable. The trade-off is that estimates must be updated when providers change their pricing.

## 12. Future Improvements

Some improvements that could be added as the platform develops include:

- User authentication and private report management
- Live provider pricing updates
- Historical cost tracking
- More advanced model routing
- Background processing for large workloads
- Automated price-drop notifications
- Usage analytics and monitoring
- Performance and load testing

## 13. Conclusion

Lumen brings together natural-language workload extraction, structured validation, cost estimation, and optimization recommendations in one application.

The architecture keeps the main application logic separate from external services and uses Supabase for persistent reports and lead storage. This provides a foundation for improving the platform as more workloads and users are added.