# Testing – Lumen AI Cost Intelligence

## Overview

I used automated tests and manual checks during development to make sure the main parts of Lumen were working as expected. I mainly focused on the cost calculation logic and workload input validation because these directly affect the results shown to users.

## Automated Tests

I used **Vitest** to run the automated tests.

The project currently includes two test files:

- `src/lib/cost-engine.test.ts` – tests the cost calculation and optimization logic.
- `src/lib/workload-schema.test.ts` – tests workload input validation.

The test suite contains 13 tests in total.

### What I tested

**Cost engine**
- Basic cost calculations.
- Current cost and optimized cost comparison.
- Savings calculation.
- Handling different workload inputs.
- Avoiding double-counting optimization savings.

**Workload validation**
- Valid workload data.
- Missing or invalid fields.
- Incorrect numeric values.
- Validation of workload details.
- Handling invalid input.

## Running the Tests

Run the following commands from the project folder:

```bash
npm install
npm run lint
npm run test
npm run build
```

## Manual Testing

Along with automated tests, I checked the main application flow manually:

- Opened the landing page and reviewed the layout.
- Entered workload details and checked the analysis flow.
- Reviewed the cost comparison and recommendations.
- Checked report saving and public report retrieval.
- Reviewed the lead capture flow.
- Checked the deployed application.

## Results

During the latest local verification, the following checks passed:

- **Lint:** Passed.
- **Automated tests:** 13 tests passed across 2 test files.
- **Production build:** Completed successfully.

## Future Testing Improvements

I would like to add more tests for API error handling, database failures, rate limiting, and different provider pricing scenarios. I would also like to add end-to-end tests for the complete user journey.