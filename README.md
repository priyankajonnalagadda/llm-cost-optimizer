# Lumen – AI Cost Intelligence

\<p align="center">   \<strong>Understand your AI spending. Discover smarter ways to reduce it.\</strong> \</p>

\<p align="center">   \<a href="[https://llm-cost-optimizer-two.vercel.app](https://llm-cost-optimizer-two.vercel.app)">🚀 Live Demo\</a> •   \<a href="[https://github.com/priyankajonnalagadda/llm-cost-optimizer](https://github.com/priyankajonnalagadda/llm-cost-optimizer)">GitHub Repository\</a> \</p>

---

## Overview

Lumen is an AI-powered LLM cost optimization and workload intelligence platform designed to help businesses understand, analyze, and optimize their AI infrastructure expenses.

Users can describe their AI workloads in natural language, extract workload information using OpenAI, compare alternative model costs, and discover potential savings through prompt caching and batch processing strategies.

## Key Features

- **AI-Powered Workload Extraction:** Extract AI usage information from natural language descriptions using OpenAI.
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

### Home Page

The landing page introduces Lumen and its AI spending intelligence capabilities.

### Workload Analyzer

Users describe their AI application usage and extract workload information.

### Optimization Results

The results dashboard displays estimated costs, alternative models, optimization strategies, and potential savings.

## Technology Stack

| Category             | Technology           |
| -------------------- | -------------------- |
| Frontend             | Next.js, React       |
| Programming Language | TypeScript           |
| Styling              | Tailwind CSS         |
| AI Integration       | OpenAI API           |
| Validation           | Zod                  |
| Backend              | Next.js API Routes   |
| Storage              | Browser LocalStorage |
| Deployment           | Vercel               |
| Version Control      | Git, GitHub          |

## Project Architecture

```text
llm-cost-optimizer/
│
├── public/
│
├── src/
│   └── app/
│       ├── api/
│       │   └── intake/
│       │       └── route.ts
│       │
│       ├── analyze/
│       │   └── page.tsx
│       │
│       ├── results/
│       │   └── page.tsx
│       │
│       ├── globals.css
│       ├── layout.tsx
│       └── page.tsx
│
├── .gitignore
├── package.json
├── package-lock.json
├── postcss.config.mjs
├── next.config.ts
├── tsconfig.json
└── README.md
```

## How It Works

1. **Describe Workload:** Users describe their AI application and usage patterns in natural language.
2. **AI Extraction:** OpenAI extracts relevant workload information.
3. **Configure Workload:** Users review and configure workload parameters.
4. **Calculate Costs:** Lumen estimates current monthly API expenses.
5. **Compare Models:** Alternative models are evaluated for potential cost reductions.
6. **Apply Optimization Strategies:** Prompt caching and batch processing savings are estimated.
7. **View Results:** Users explore cost comparisons and estimated savings through the dashboard.

## Example Optimization Results

Illustrative workload scenario:

| Metric                    | Estimated Result |
| ------------------------- | ---------------: |
| Current Monthly Cost      |          $800.00 |
| Alternative Model Cost    |          $160.00 |
| Estimated Cache Savings   |           $48.00 |
| Estimated Batch Savings   |           $16.80 |
| Optimized Monthly Cost    |           $95.20 |
| Estimated Monthly Savings |          $704.80 |
| Estimated Annual Savings  |        $8,457.60 |
| Estimated Cost Reduction  |            88.1% |

*Note: These figures are illustrative estimates based on simplified pricing and optimization assumptions. Actual costs and savings depend on provider pricing, model selection, workload patterns, and optimization eligibility.*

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

Create a `.env.local` file in the project root:

```env
OPENAI_API_KEY=your_openai_api_key
OPENAI_MODEL=gpt-4.1-mini
```

**Important:** Never expose your API key or commit `.env.local` to GitHub.

AI-powered workload extraction requires an active OpenAI API account with available API credits.

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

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

Further enhancements and production validation are ongoing.

## Author

Developed as an AI infrastructure cost optimization project.

**GitHub:** [priyankajonnalagadda](https://github.com/priyankajonnalagadda)

**Repository:** [Lumen – AI Cost Intelligence](https://github.com/priyankajonnalagadda/llm-cost-optimizer)

**Live Application:** [https://llm-cost-optimizer-two.vercel.app](https://llm-cost-optimizer-two.vercel.app)

---

\<p align="center">
&#x20; Built with Next.js, TypeScript and OpenAI.
\</p>
