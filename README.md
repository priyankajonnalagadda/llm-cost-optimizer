# Lumen – AI Cost Intelligence

<p align="center">
  **Understand your AI spending. Discover smarter ways to reduce it.**
</p>

<p align="center">
  <a href="https://llm-cost-optimizer-f1xf.vercel.app">🚀 Live Demo</a> •
  <a href="https://github.com/priyankajonnalagadda/llm-cost-optimizer">GitHub Repository</a>
</p>

---

## Overview

Lumen is an AI workload cost intelligence platform designed to help businesses understand, analyze, and estimate ways to optimize their AI infrastructure expenses.

Users can describe their AI workloads in natural language or enter workload details manually. Lumen extracts workload information, estimates current model costs, compares alternative models, and calculates potential savings through optimization strategies.

## Features

- **Natural Language Workload Extraction:** Extract workload information from natural-language descriptions using a local rule-based parser.
- **Workload Configuration:** Configure AI providers, models, token usage, and request volumes.
- **Cost Analysis:** Estimate monthly LLM API spending based on workload usage.
- **Model Optimization:** Compare current model costs with alternative models.
- **Prompt Caching:** Estimate potential savings from repeated input tokens.
- **Batch Processing:** Identify opportunities to optimize eligible requests.
- **Savings Dashboard:** View current costs, optimized costs, monthly savings, and annual savings.
- **Multi-Workload Support:** Configure and analyze multiple AI workloads.

## Live Demo

**Explore the deployed application:**

🚀 [https://llm-cost-optimizer-two.vercel.app](https://llm-cost-optimizer-two.vercel.app)

## Screenshots
![Homepage](public/screenshots/homepage.jpeg)
![Results](public/screenshots/results.jpeg)
![Savings Breakdown](public/screenshots/savings-breakdown.jpeg)

### Home Page

The landing page introduces Lumen and its AI spending intelligence capabilities.

### Workload Analyzer

Users describe their AI application usage and extract workload information.

### Optimization Results

The results dashboard displays estimated costs, alternative models, optimization strategies, and potential savings.

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | Application framework |
| React | User interface |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Node.js | Runtime |
| Vercel | Deployment |

## Application Workflow

1. Describe your AI workload.
2. Extract workload information.
3. Review and configure the extracted workloads.
4. Select an alternative model.
5. Enable or disable caching and batch processing.
6. View individual and combined cost estimates.
7. Compare potential monthly and annual savings.

## Cost Calculation

The application estimates model costs using token consumption and configured model pricing.

**Estimated input cost:**

`(Requests × Input tokens × Input price per million) / 1,000,000`

**Estimated output cost:**

`(Requests × Output tokens × Output price per million) / 1,000,000`

The application combines input and output costs and applies simplified caching and batch-processing assumptions to estimate optimized costs.

## Important Limitations

- Natural-language extraction currently uses a local rule-based parser; it does not call an external LLM API.
- Model pricing is illustrative and should not be treated as live provider pricing.
- Caching and batch-processing savings use simplified assumptions.
- Actual savings depend on provider-specific pricing, model compatibility, caching eligibility, batch discounts, and workload requirements.
- Alternative model comparisons are estimates, not production deployment recommendations.

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/priyankajonnalagadda/llm-cost-optimizer.git
```

Navigate to the project:

```bash
cd llm-cost-optimizer
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### Production Build

```bash
npm run build
```

## Project Structure

```text
llm-cost-optimizer/
├── public/
├── src/
│   └── app/
│       ├── analyze/
│       ├── api/
│       │   └── intake/
│       ├── results/
│       ├── globals.css
│       └── layout.tsx
├── package.json
├── package-lock.json
├── next.config.ts
├── tsconfig.json
└── README.md
```

## Deployment

The application is deployed using Vercel and connected to the GitHub repository.

**Live application:**  
https://llm-cost-optimizer-f1xf.vercel.app

## Future Improvements

- Integrate live provider pricing APIs.
- Add provider-compatible model recommendations.
- Improve workload extraction accuracy.
- Add historical cost tracking and usage analytics.
- Support workload exports and downloadable reports.
- Introduce more advanced optimization recommendations.

---

## Author

**Priyanka Jonnalagadda**

B.Tech – Information Technology

GitHub: https://github.com/priyankajonnalagadda

---

<p align="center">
  Built with Next.js, React, TypeScript, and Tailwind CSS.
</p>
