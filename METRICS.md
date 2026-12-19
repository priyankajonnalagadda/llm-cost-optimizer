# Product Metrics — Lumen AI Cost Intelligence

## 1. North Star Metric

### Monthly Verified Optimization Opportunity (MVOO)

The North Star Metric for Lumen is the total estimated monthly cost savings identified across completed workload analyses.

This metric represents the core value Lumen aims to deliver: helping teams understand their LLM spending and identify practical opportunities to reduce it.

The metric should be treated as an estimated opportunity, not actual realized savings. Actual savings can only be confirmed after a team implements a recommendation and compares its production spending.

## 2. Supporting Metrics

### Metric 1 — Analysis Completion Rate

**Definition:** Percentage of users who start a workload analysis and successfully reach the results page.

**Formula:**

Analysis Completion Rate = (Completed Analyses / Started Analyses) × 100

**Why it matters:** Measures whether users can successfully move through the core product experience.

### Metric 2 — Recommendation Engagement Rate

**Definition:** Percentage of completed analyses where users interact with at least one model recommendation or optimization breakdown.

**Formula:**

Recommendation Engagement Rate = (Analyses With Recommendation Interaction / Completed Analyses) × 100

**Why it matters:** Indicates whether the recommendations are understandable and useful enough to explore.

### Metric 3 — Qualified Lead Conversion Rate

**Definition:** Percentage of users who complete an analysis and voluntarily submit their contact information.

**Formula:**

Lead Conversion Rate = (Qualified Leads / Completed Analyses) × 100

**Why it matters:** Measures whether the product creates enough value for users to express interest in further discussions.

## 3. Instrumentation Plan

Lumen should collect product events that help understand the user journey without collecting sensitive workload content unnecessarily.

| Event | Purpose | Key properties |
|---|---|---|
| `analysis_started` | Track analysis initiation | Session ID, input method |
| `intake_completed` | Track successful workload intake | Input method, workload count |
| `analysis_completed` | Track successful results generation | Workload count, estimated monthly cost |
| `recommendation_viewed` | Measure recommendation engagement | Workload index, recommendation type |
| `optimization_expanded` | Track savings breakdown engagement | Optimization category |
| `lead_submitted` | Measure lead conversion | Company size band, role category |

### Privacy Considerations

- Avoid collecting API keys, raw prompts, or confidential business information in analytics.
- Use anonymous session identifiers where possible.
- Collect contact details only when users voluntarily submit them.
- Restrict access to analytics and lead information.
- Define retention and deletion policies before introducing persistent analytics storage.

## 4. Measurement and Reporting

Metrics should be reviewed weekly during the initial product validation period.

The initial dashboard should show:

- Number of analyses started and completed.
- Analysis completion rate.
- Average workloads per completed analysis.
- Average estimated monthly optimization opportunity.
- Recommendation engagement rate.
- Qualified lead conversion rate.

These measurements can help identify friction in the intake experience, gaps in recommendation quality, and opportunities to improve the product.

## 5. Decision Thresholds

The following are proposed initial product hypotheses, not measured results or established benchmarks.

| Metric | Initial target | Action if below target |
|---|---:|---|
| Analysis completion rate | 60% | Simplify workload input and improve validation feedback. |
| Recommendation engagement rate | 40% | Improve recommendation explanations and savings breakdown visibility. |
| Qualified lead conversion rate | 5% | Reassess the value proposition and lead capture experience. |

Targets should be revisited after collecting sufficient real usage data.

## 6. Product Direction

Lumen should optimize for meaningful cost intelligence rather than maximizing page views or daily active users.

If users complete analyses but rarely explore recommendations, the priority should be improving recommendation relevance and clarity.

If users engage with recommendations but do not submit contact information, the product should investigate whether the results provide enough actionable business value.

If estimated savings are consistently low, Lumen should communicate that honestly rather than exaggerating potential savings.

**Long-term objective:** Help engineering and product teams make informed LLM infrastructure decisions through transparent cost estimates, explainable recommendations, and measurable optimization outcomes.