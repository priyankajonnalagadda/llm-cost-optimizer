# Project Retrospective — Lumen AI Cost Intelligence

## 1. What Was the Hardest Bug You Hit, and How Did You Debug It?

The most challenging part of building Lumen was getting the workload information and cost calculation flow to work consistently. The application accepts workload information, processes it through validation and calculation logic, and presents estimated costs and optimization recommendations. A small inconsistency in any stage could affect the final results.

One issue involved incorrect workload result calculations and cost rounding. This was important because users rely on the results to understand their potential monthly and annual savings. An inaccurate calculation could make a recommendation misleading.

I approached the problem by examining the calculation flow, checking how workload values were passed into the cost engine, and reviewing the displayed results. I corrected the calculation and rounding behavior and added automated tests for important cost-engine scenarios.

I also strengthened workload validation using Zod. This helped ensure that invalid or incomplete input was handled before it reached the calculation logic.

The experience taught me that financial estimation features require careful handling of units, input validation, rounding, and assumptions. A result that looks correct in the interface is not necessarily correct mathematically. Testing the underlying logic is just as important as testing the user interface.

## 2. What Did You Initially Decide That You Later Reversed?

An important change in my thinking was how to approach LLM cost optimization.

Initially, it is tempting to think that optimization mainly means replacing an expensive model with a cheaper one. However, a lower-priced model is not automatically the right choice for every workload. Some tasks require stronger reasoning or higher output quality, while simpler tasks may work well with a smaller model.

I therefore moved toward a workload-oriented recommendation approach instead of treating the cheapest model as the universal recommendation. The results experience was also improved to support alternative model selection for individual workloads rather than relying only on one global choice.

This changed how I thought about the product. Lumen should not simply calculate a price difference. It should help users understand why a particular alternative might be suitable and what trade-offs they should evaluate.

The broader lesson is that optimization is a constrained decision problem. Cost, quality, latency, and reliability must be considered together. A recommendation that saves money but damages the user experience is not a successful optimization.

A future improvement would be to connect recommendations to more complete provider-specific pricing data and measured quality benchmarks rather than relying on simplified assumptions.

## 3. How Did Your Intake Prompt Evolve? What Input Broke It?

The intake experience was designed to let users describe their AI workloads in plain English rather than requiring them to understand every technical field before using the product.

The initial approach needed to extract structured workload information from natural-language descriptions. However, natural language is often incomplete. A user might describe the type of application and its usage without specifying exact monthly requests, token counts, or quality requirements.

To make the flow more reliable, I developed a structured extraction approach using an LLM and defined an expected output schema. The extracted information is validated using Zod before it is used by the application.

The prompt and schema are documented in PROMPTS.md. The API also includes input limits and a fallback extraction path when the AI request fails.

One important lesson was that the model should not silently turn missing information into facts. Inferred values need to be distinguishable from explicitly provided values, and users should be able to review extracted information.

The current implementation is a foundation for more robust intake. Further work should include broader testing with ambiguous descriptions, missing values, contradictory requirements, and unusually long inputs. These tests would help establish where extraction is reliable and where manual clarification is necessary.

## 4. Which AI Coding Tools Did You Use, and Where Were They Wrong?

I used ChatGPT as an AI development assistant during the project. I used it to help break down the assignment, reason about application architecture, review implementation approaches, troubleshoot errors, prepare test cases, and improve technical documentation.

The important lesson was that AI-generated code and suggestions cannot be treated as automatically correct. Suggestions sometimes need adjustment to match the actual project structure, installed package versions, existing types, and application behavior.

For example, a proposed implementation can appear reasonable but still fail during TypeScript checking, testing, or production builds. Similarly, an optimization formula can look convincing while relying on assumptions that are not supported by actual provider pricing.

I therefore used the development environment and project checks to validate changes. I ran linting, type checking, automated tests, and production builds rather than relying only on an AI explanation.

The project also reinforced the importance of understanding code before accepting generated changes. AI tools are useful for increasing development speed, but the developer remains responsible for architecture, correctness, security, and final decisions.

My main takeaway is to use AI as a collaborator rather than an authority. I should question generated assumptions, inspect the implementation, test important behavior, and clearly document any limitations.

## 5. Rate Yourself: Discipline, Code Quality, Design, Problem Solving, and Product Thinking

### Discipline — 7/10

I maintained progress across multiple development sessions and tracked work through Git commits. I also recognized the importance of automated checks and documentation. One area I can improve is planning the work more consistently against the assignment requirements instead of leaving several deliverables until the final stage.

### Code Quality — 7/10

I used TypeScript, structured validation with Zod, reusable application logic, and automated tests. I also introduced continuous integration through GitHub Actions. However, the cost engine still needs more comprehensive provider-specific pricing coverage and additional edge-case tests.

### Design — 7/10

I focused on making the application understandable to users who may not be experts in LLM pricing. The intake and results experiences aim to communicate costs and recommendations clearly. Further improvements could include accessibility testing, more detailed mobile testing, and additional usability feedback.

### Problem Solving — 8/10

I worked through calculation issues, validation requirements, API integration, and deployment-related development checks. I learned to break problems into smaller parts, inspect the actual implementation, and verify fixes through testing.

### Product Thinking — 7/10

I considered the needs of engineering teams that want to control growing LLM expenses. I also documented target users, product metrics, positioning, and distribution ideas. The main gap is real customer validation. The next step should be conducting genuine conversations with developers and testing whether Lumen's recommendations solve a meaningful problem.

### Overall Reflection

Building Lumen helped me understand that a useful AI product requires more than integrating an LLM. It requires reliable data handling, clear calculations, thoughtful product decisions, testing, and honest communication of limitations.

My biggest learning is that engineering quality and product trust must develop together. I would continue improving Lumen by validating provider pricing, strengthening optimization calculations, collecting genuine user feedback, and measuring whether recommendations lead to actual cost reductions.