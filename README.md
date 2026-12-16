
# Lumen – AI Cost Intelligence

An AI-powered LLM cost optimization platform that helps businesses analyze AI workloads, compare model costs, and identify opportunities to reduce API spending.

## Overview

Lumen helps organizations understand their LLM infrastructure expenses through workload analysis and cost optimization recommendations.

Users can describe their AI usage in natural language, extract workload information using AI, configure usage parameters, and view estimated cost savings.

## Key Features

- AI-powered workload extraction
- LLM provider and model configuration
- Monthly token consumption analysis
- Alternative model cost comparison
- Prompt caching savings estimation
- Batch processing optimization
- Monthly and annual savings breakdown
- Interactive workload configuration
- Results dashboard

## Technology Stack

| Category | Technology |
|---|---|
| Frontend | Next.js, React |
| Language | TypeScript |
| Styling | Tailwind CSS |
| AI Integration | OpenAI API |
| Validation | Zod |
| API | Next.js API Routes |
| Storage | Browser LocalStorage |

## Project Structure

```text
llm-cost-optimizer/
│
├── public/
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
├── .env.local
├── .gitignore
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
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

Create a `.env.local` file in the project root.

```env
OPENAI_API_KEY=your_openai_api_key
OPENAI_MODEL=gpt-4.1-mini
```

Never commit your API key to GitHub.

### 5. Start the development server

```bash
npm run dev
```

Open:

http://localhost:3000

## How It Works

1. Users describe their AI application and workload.
2. OpenAI extracts workload information.
3. Users review and configure workload parameters.
4. Lumen estimates current API spending.
5. The platform compares alternative models.
6. Optimization strategies estimate potential savings.
7. Results are presented through a financial dashboard.

## Example Optimization Results

Illustrative prototype scenario:

| Metric | Result |
|---|---:|
| Current Monthly Cost | $800.00 |
| Optimized Monthly Cost | $95.20 |
| Monthly Savings | $704.80 |
| Annual Savings | $8,457.60 |
| Estimated Reduction | 88.1% |

Note: These figures are illustrative estimates, not guaranteed savings. Actual results depend on provider pricing, workload characteristics, and optimization eligibility.

## Future Enhancements

- Multi-provider pricing integration
- Real-time model pricing updates
- Historical cost tracking
- User authentication
- Database-backed workload management
- PDF cost reports
- Enterprise analytics dashboard

## Project Status

Core prototype implemented. Further improvements and production validation are ongoing.

## Author

Developed as an AI infrastructure cost optimization project.
