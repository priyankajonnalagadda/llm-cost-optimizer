# Lumen – AI Cost Intelligence

**A practical tool to understand LLM spending and find opportunities to reduce it.**

[Live Demo](https://llm-cost-optimizer-two.vercel.app) · [GitHub Repository](https://github.com/priyankajonnalagadda/llm-cost-optimizer)

---

## About the Project

I built Lumen to explore a problem that comes with using large language models in real applications: API costs can increase quickly as request volume and token usage grow.

Choosing a model is not only about its capabilities. The number of requests, input and output tokens, repeated prompts, and workload requirements also affect the overall cost.

Lumen helps users enter their AI workload details, estimate their current monthly spending, compare alternative models, and understand where potential savings might come from.

The main goal was to bring workload information and cost calculations together in one place instead of making users calculate everything manually.

## Live Application

**Try Lumen:** https://llm-cost-optimizer-two.vercel.app

The application follows this workflow:

1. Enter workload information manually or describe the workload in plain English.
2. Extract and review the workload details.
3. Analyze estimated monthly LLM costs.
4. Compare alternative model options.
5. Review possible optimization strategies.
6. Save and share the generated report.

## Screenshots

The following screenshots show the main parts of the application.

<!-- Add your actual screenshot files from public/screenshots/ -->

### Landing Page

![Lumen Landing Page]("C:\Users\priya\Downloads\WhatsApp Image 2026-12-21 at 10.47.14 AM.jpeg")

### Workload Analysis

![Workload Analysis]("C:\Users\priya\Downloads\WhatsApp Image 2026-12-21 at 10.47.15 AM.jpeg")

### Optimization Results

![Optimization Results]("C:\Users\priya\Downloads\WhatsApp Image 2026-12-21 at 10.47.14 AM (1).jpeg")

### Public Cost Report

![Public Cost Report]("C:\Users\priya\Downloads\WhatsApp Image 2026-12-21 at 10.47.15 AM (1).jpeg")

---

## Features

### 1. Workload Input and Extraction

Users can describe their AI application in plain English or enter workload details manually.

The application extracts structured information and validates the input before using it for cost calculations. Users can review and edit the extracted values.

### 2. Multiple Workloads

Users can configure and analyze more than one workload.

Each workload can include:

- AI provider and model
- Monthly request volume
- Average input tokens
- Average output tokens
- Task and quality requirements
- Repeated input percentage
- Requests that can wait for batch processing

This makes it possible to estimate spending across different parts of an application.

### 3. Cost Calculation

The cost engine estimates monthly input and output token expenditure using the configured model prices.

It calculates:

- Current monthly cost
- Estimated optimized monthly cost
- Monthly savings
- Annual savings
- Savings percentage

The calculations are performed separately for individual workloads and combined for the overall report.

### 4. Model Comparison

Lumen compares the current model with alternative options and identifies potentially less expensive models for suitable workloads.

The intention is to consider both cost and workload requirements rather than automatically recommending the cheapest available model.

### 5. Optimization Opportunities

The application evaluates different approaches to reducing LLM expenditure:

| Strategy | Purpose |
|---|---|
| Model selection | Consider less expensive models for suitable tasks |
| Prompt caching | Estimate savings from eligible repeated input |
| Batch processing | Consider discounted processing for requests that can wait |
| Intelligent routing | Use smaller models for simpler tasks where appropriate |

The actual benefit depends on model capabilities, provider pricing, and workload requirements.

### 6. Results Dashboard

The results page brings the calculations together and displays:

- Total workloads analyzed
- Current monthly expenditure
- Optimized monthly expenditure
- Estimated monthly savings
- Estimated annual savings
- Savings percentage
- Individual workload recommendations
- Caching and batch savings breakdown

### 7. Save and Share Reports

Users can save their analysis and receive a unique public report link.

I implemented report storage using Supabase and added an API endpoint to retrieve saved reports. This allows someone with the report URL to view the saved cost analysis without repeating the calculation.

### 8. Lead Capture

The application also includes lead capture associated with generated reports. This provides a way to follow up with users who are interested in exploring their cost optimization results.

---

## Technology Stack

| Technology | How I used it |
|---|---|
| Next.js 16 | Application structure and API routes |
| React 19 | Building the user interface |
| TypeScript | Type-safe application development |
| Tailwind CSS 4 | Styling and responsive layouts |
| OpenAI API | Natural-language workload extraction |
| Zod | Validating structured workload data |
| Supabase | Storing reports and leads |
| Vitest | Writing automated tests |
| GitHub Actions | Running CI checks |
| Vercel | Deploying the application |

---

## How It Works

The main application flow is:

```text
User enters workload details
          |
          v
Natural-language intake
          |
          v
Structured workload extraction
          |
          v
Input validation
          |
          v
Cost calculation
          |
          v
Model and optimization comparison
          |
          v
Results dashboard
          |
          v
Save report in Supabase
          |
          v
Generate public report URL
```

The manual input flow is also available, so users can configure workloads without relying on natural-language extraction.

## Cost Calculation

The application estimates monthly LLM costs using request volume, token consumption, and model pricing.

**Input cost**

```text
Monthly requests × Input tokens per request
× Input price per million tokens / 1,000,000
```

**Output cost**

```text
Monthly requests × Output tokens per request
× Output price per million tokens / 1,000,000
```

**Current monthly cost**

```text
Input cost + Output cost
```

**Estimated monthly savings**

```text
Current monthly cost - Optimized monthly cost
```

**Estimated annual savings**

```text
Monthly savings × 12
```

The optimization calculations consider the applicable workload assumptions. Caching and batch processing are not suitable for every request, and actual savings may differ from the estimates.

For the model pricing references and assumptions, see [PRICING_SOURCES.md](PRICING_SOURCES.md) and [MODEL_TIERS.md](MODEL_TIERS.md).

---

## Project Structure

```text
llm-cost-optimizer/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── public/
│   └── screenshots/
│
├── src/
│   ├── app/
│   │   ├── analyze/
│   │   ├── api/
│   │   │   └── intake/
│   │   │       ├── leads/
│   │   │       └── reports/
│   │   ├── report/
│   │   │   └── [id]/
│   │   ├── results/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   └── lib/
│
├── tests/
│
├── ARCHITECTURE.md
├── BUILD_LOG.md
├── CUSTOMER_CONVERSATIONS.md
├── GTM.md
├── LANDING_COPY.md
├── METRICS.md
├── MODEL_TIERS.md
├── PRICING_SOURCES.md
├── PROMPTS.md
├── RETRO.md
├── TESTS.md
├── UNIT_ECONOMICS.md
│
├── package.json
├── package-lock.json
└── README.md
```

## Run the Project Locally

### Requirements

- Node.js 20 or later
- npm
- Git
- OpenAI API key
- Supabase project for report storage

### 1. Clone the repository

```bash
git clone https://github.com/priyankajonnalagadda/llm-cost-optimizer.git
cd llm-cost-optimizer
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
OPENAI_API_KEY=your_openai_api_key
SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Use your own credentials. Keep secret keys in environment variables and never commit `.env.local` to GitHub.

### 4. Start the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### 5. Run checks

```bash
npm run lint
npm run test
npm run build
```

---

## Testing

I added automated tests for workload validation and cost calculation.

The latest local verification during development showed:

| Check | Result |
|---|---|
| ESLint | Passed |
| Automated tests | 13 passed |
| Production build | Passed |
| GitHub Actions | CI workflow configured |

The test cases and instructions are available in [TESTS.md](TESTS.md).

## Deployment

I deployed the application using Vercel and connected the project to its GitHub repository.

**Live application:** https://llm-cost-optimizer-two.vercel.app

The production deployment uses environment variables for API credentials and Supabase configuration.

---

## Challenges and What I Learned

Building Lumen involved more than creating the interface.

Some of the areas I worked through were:

- Designing a cost calculation flow that supports multiple workloads.
- Validating workload information before processing it.
- Handling differences between model pricing and optimization assumptions.
- Connecting Next.js API routes with Supabase.
- Implementing report saving and public report retrieval.
- Debugging deployment and environment variable issues.
- Adding automated tests and a GitHub Actions workflow.

One important learning was that a cost-saving recommendation should not be based on price alone. The model still needs to satisfy the workload's requirements.

## Limitations and Future Improvements

There are several areas I would like to improve further:

- Connect to provider pricing sources for more frequent price updates.
- Add more detailed model quality and latency comparisons.
- Improve cost estimates using actual usage data.
- Add CSV workload import and report export.
- Introduce historical spending analysis.
- Add pricing change notifications.
- Improve optimization recommendations using workload-specific evaluation.

The current results are estimates based on the configured prices and assumptions. They should be checked against actual provider invoices before making production decisions.

## Project Documentation

I have included additional documents covering the technical and business aspects of the project.

**Engineering documentation**

- [Architecture](ARCHITECTURE.md)
- [Development Log](BUILD_LOG.md)
- [Model Tiers](MODEL_TIERS.md)
- [Pricing Sources](PRICING_SOURCES.md)
- [AI Prompts](PROMPTS.md)
- [Testing](TESTS.md)
- [Retrospective](RETRO.md)

**Product and business documentation**

- [Go-to-Market Strategy](GTM.md)
- [Unit Economics](UNIT_ECONOMICS.md)
- [Customer Conversations](CUSTOMER_CONVERSATIONS.md)
- [Landing Page Copy](LANDING_COPY.md)
- [Product Metrics](METRICS.md)

---

## About Me

**Priyanka Jonnalagadda**

B.Tech – Information Technology

GitHub: [priyankajonnalagadda](https://github.com/priyankajonnalagadda)

This project gave me an opportunity to work across frontend development, backend APIs, database integration, cost calculations, testing, and deployment.

**Thanks for taking the time to explore Lumen!**