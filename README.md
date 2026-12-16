# Lumen – AI Cost Intelligence

<p align="center">
  <strong>Understand your AI spending. Discover smarter ways to reduce it.</strong>
</p>

<p align="center">
  <a href="https://llm-cost-optimizer-1hivzk0n5-priyankajonnalagadda-projects.vercel.app">🚀 Live Demo</a> •
  <a href="https://github.com/priyankajonnalagadda/llm-cost-optimizer">GitHub Repository</a>
</p>

## Overview

Lumen is an AI-powered LLM cost optimization and workload intelligence platform designed to help businesses understand, analyze, and optimize their AI infrastructure expenses.

Users can describe their AI workloads in natural language, extract workload information using OpenAI, compare alternative model costs, and discover potential savings through prompt caching and batch processing strategies.

## Key Features

- **AI-Powered Workload Extraction:** Extract AI usage information from natural language descriptions.
- **Workload Configuration:** Configure providers, models, token usage, and request volumes.
- **Cost Analysis:** Estimate monthly LLM API spending.
- **Model Optimization:** Compare current model costs with alternative models.
- **Prompt Caching:** Estimate savings from repeated input tokens.
- **Batch Processing:** Identify opportunities to optimize eligible requests.
- **Savings Dashboard:** View current costs, optimized costs, monthly savings, and annual savings.
- **Multi-Workload Support:** Configure and analyze multiple AI workloads.

## Live Demo

**Try the deployed application:**

https://llm-cost-optimizer-1hivzk0n5-priyankajonnalagadda-projects.vercel.app

## Technology Stack

| Category | Technology |
|---|---|
| Frontend | Next.js, React |
| Language | TypeScript |
| Styling | Tailwind CSS |
| AI Integration | OpenAI API |
| Validation | Zod |
| Backend | Next.js API Routes |
| Storage | Browser LocalStorage |
| Deployment | Vercel |
| Version Control | Git, GitHub |

## Project Architecture

```text
llm-cost-optimizer/
│
├── public/
├── src/
│   └── app/
│       ├── api/
│       │   └── intake/
│       │       └── route.ts
│       ├── analyze/
│       │   └── page.tsx
│       ├── results/
│       │   └── page.tsx
│       ├── globals.css
│       ├── layout.tsx
│       └── page.tsx
│
├── .gitignore
├── package.json
├── postcss.config.mjs
├── next.config.ts
└── README.md
```

## How It Works

1. Users describe their AI application and usage patterns.
2. OpenAI extracts workload information.
3. Users review and configure workload parameters.
4. Lumen estimates current monthly API costs.
5. Alternative models are evaluated for potential cost reductions.
6. Prompt caching and batch processing strategies estimate additional savings.
7. Results are displayed in an optimization dashboard.

## Example Optimization Results

Illustrative workload scenario:

| Metric | Estimated Result |
|---|---:|
| Current Monthly Cost | $800.00 |
| Optimized Monthly Cost | $95.20 |
| Estimated Monthly Savings | $704.80 |
| Estimated Annual Savings | $8,457.60 |
| Estimated Cost Reduction | 88.1% |

*Note: These are illustrative estimates based on simplified pricing and optimization assumptions. Actual savings depend on provider pricing, model selection, workload patterns, and eligibility.*

## Installation and Setup

### Prerequisites

- Node.js
- npm
- OpenAI API key

### 1. Clone the repository

```bash
git clone https://github.com/priyankajonnalagadda/llm-cost-optimizer.git
```

### 2. Navigate to the project

```bash
cd llm-cost-optimizer
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the root directory:

```env
OPENAI_API_KEY=your_openai_api_key
OPENAI_MODEL=gpt-4.1-mini
```

**Important:** Keep your API key private. Never commit `.env.local` to GitHub.

AI-powered extraction requires an active OpenAI API account with available API credits.

### 5. Start the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### 6. Create a production build

```bash
npm run build
```

## Future Enhancements

- Multi-provider pricing integration
- Real-time model pricing updates
- Historical AI cost tracking
- User authentication
- Database-backed workload management
- PDF cost reports
- Enterprise analytics dashboard

## Project Status

**Core prototype implemented and deployed.**

The application includes AI-powered workload extraction, configurable workload analysis, model cost comparison, optimization strategies, and a savings dashboard.

Further improvements and production validation are ongoing.

## Author

Developed as an AI infrastructure cost optimization project.

**Repository:** https://github.com/priyankajonnalagadda/llm-cost-optimizer

**Live Application:** https://llm-cost-optimizer-1hivzk0n5-priyankajonnalagadda-projects.vercel.app

