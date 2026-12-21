# Lumen – AI Cost Intelligence

**Understand your AI spending. Find practical ways to reduce it.**

Lumen is a project I built to help teams understand how much they spend on AI workloads and explore ways to reduce those costs. It takes workload information, estimates current LLM expenses, compares alternative model costs, and presents potential savings in one place.

The main idea behind Lumen is simple: choosing an AI model should not be based on performance alone. Cost, workload requirements, and usage patterns also matter.

## Project Links

- **Live Application:** [Lumen – AI Cost Intelligence](https://llm-cost-optimizer-two.vercel.app)
- **Demo Video:** [Watch Lumen Project Demo](https://drive.google.com/file/d/1SunPLzg_MRm5i4ySTaIFGE8budXD8_N5/view?usp=sharing)
- **GitHub Repository:** [View Source Code](https://github.com/priyankajonnalagadda/llm-cost-optimizer)

## Screenshots

Here are some screenshots of the application and its main features.

### 1. Landing Page

![Lumen Landing Page](public/screenshots/landing-page.jpeg)

### 2. Workload Analysis

![Workload Analysis](public/screenshots/workload-analysis.jpeg)

### 3. Optimization Results

![Optimization Results](public/screenshots/optimization-results.jpeg)

### 4. Public Cost Report

![Public Cost Report](public/screenshots/public-report.jpeg)

## What I Built

I developed Lumen around the following features:

### 1. Workload Input and Extraction

- Enter AI workload details manually.
- Describe workloads using natural language.
- Extract workload information from the description.
- Review workload details before running the cost analysis.

### 2. Multiple AI Providers and Models

The application supports model cost comparisons across provider families, including:

- OpenAI
- Anthropic
- Google Gemini
- Mistral
- DeepSeek
- Hosted open-weight models

### 3. Cost Analysis

Lumen estimates monthly AI expenses using workload information such as:

- Number of requests per month
- Input tokens
- Output tokens
- Selected provider and model

It displays the estimated current cost and compares it with the cost of an alternative model.

### 4. Cost Optimization

The application explores different optimization strategies:

- **Model selection:** Compare alternative models based on workload requirements.
- **Prompt caching:** Estimate possible savings from repeated input tokens.
- **Batch processing:** Identify workloads that may be suitable for batch processing.
- **Model routing:** Consider using less expensive models for simpler tasks.

### 5. Results Dashboard

The results page brings the calculations together and displays:

- Current monthly cost
- Optimized monthly cost
- Estimated monthly savings
- Estimated annual savings
- Savings percentage
- Workload-level recommendations
- Caching and batch savings breakdown

### 6. Save and Share Reports

Users can save their generated reports and access them through a public shareable URL.

Report data is stored using Supabase, allowing the saved report to be retrieved later.

## How the Application Works

1. Open Lumen and navigate to the workload analyzer.
2. Describe an AI workload or enter the details manually.
3. Review and configure the workload information.
4. Run the cost analysis.
5. Compare current and alternative model costs.
6. Review the optimization recommendations.
7. Save the report and share its public link.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Application framework |
| React | User interface |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| OpenAI API | AI-assisted workload extraction |
| Zod | Input validation |
| Supabase | Report storage and lead data |
| Vitest | Automated testing |
| Git and GitHub | Version control |
| GitHub Actions | Continuous integration |
| Vercel | Application deployment |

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
│       ├── landing-page.jpeg
│       ├── workload-analysis.jpeg
│       ├── optimization-results.jpeg
│       └── public-report.jpeg
│
├── src/
│   ├── app/
│   │   ├── analyze/
│   │   ├── api/
│   │   │   └── intake/
│   │   ├── report/
│   │   ├── results/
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
├── README.md
├── package.json
└── tsconfig.json
```

## Getting Started

### Prerequisites

Make sure the following are installed:

- Node.js
- npm
- Git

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

Create a `.env.local` file in the root directory.

Add the required variables:

```env
OPENAI_API_KEY=your_openai_api_key

SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

NEXT_PUBLIC_APP_URL=http://localhost:3000
```

For email functionality, configure these optional variables if the email integration is enabled:

```env
RESEND_API_KEY=your_resend_api_key
RESEND_FROM_EMAIL=your_verified_sender_email
```

**Important:** Never commit `.env.local` or expose API keys in frontend code or public repositories.

### 5. Run the development server

```bash
npm run dev
```

Open the application at:

http://localhost:3000

## Running Checks

Run the following commands before pushing changes:

```bash
npm run lint
npm run test
npm run build
```

These checks help identify code quality issues, test failures, and production build errors.

## Deployment

I deployed the application using Vercel and connected it to the GitHub repository.

The production environment requires the relevant environment variables to be configured in Vercel.

**Live application:** https://llm-cost-optimizer-two.vercel.app

## Cost Calculation

The application estimates costs using token consumption and configured model pricing.

**Input cost:**

```text
(Requests × Input Tokens × Input Price per Million) / 1,000,000
```

**Output cost:**

```text
(Requests × Output Tokens × Output Price per Million) / 1,000,000
```

**Estimated current cost:**

```text
Input Cost + Output Cost
```

The optimized estimate considers applicable model alternatives and optimization strategies.

## Important Notes and Limitations

- Cost calculations are estimates based on configured pricing and workload assumptions.
- Provider pricing can change, so pricing information should be checked against official provider documentation.
- Actual savings depend on the selected model, workload quality requirements, caching eligibility, and batch-processing availability.
- An alternative model should always be evaluated for output quality and suitability before being used in production.
- The estimated savings shown by Lumen are not guaranteed reductions in actual billing.

## Future Improvements

Some areas I would like to improve further:

- Connect to live provider pricing sources.
- Add more model comparison options.
- Improve workload extraction and validation.
- Include historical cost tracking.
- Add CSV import and export.
- Introduce pricing change alerts.
- Expand reporting and workload analytics.

## Project Documentation

I have also included supporting documentation covering the technical and product decisions behind the project:

| File | Description |
|---|---|
| `ARCHITECTURE.md` | Application architecture and data flow |
| `BUILD_LOG.md` | Development progress |
| `MODEL_TIERS.md` | Model selection and tier assumptions |
| `PRICING_SOURCES.md` | Pricing references |
| `PROMPTS.md` | AI prompts and extraction approach |
| `TESTS.md` | Automated testing details |
| `RETRO.md` | Development retrospective |
| `GTM.md` | Go-to-market strategy |
| `UNIT_ECONOMICS.md` | Business and revenue assumptions |
| `METRICS.md` | Product metrics |
| `LANDING_COPY.md` | Product messaging |
| `CUSTOMER_CONVERSATIONS.md` | Customer research documentation |

## About Me

I'm **Priyanka Jonnalagadda**, a B.Tech graduate in Information Technology.

I built this project to explore the practical side of AI application development, especially how model selection, token usage, and workload patterns affect infrastructure costs.

Working on Lumen gave me an opportunity to bring together frontend development, backend APIs, AI integration, database storage, testing, and deployment in one project.

**GitHub:** https://github.com/priyankajonnalagadda

---

*Built with Next.js, React, TypeScript, and a focus on practical AI cost optimization.*