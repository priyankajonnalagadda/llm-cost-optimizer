# Development Log – Lumen AI Cost Intelligence

This file tracks the main development work I completed while building Lumen. I used it to keep track of the features I worked on, the problems I faced and the improvements I made during the project.

## December 16 – Project Setup and Planning

I started by understanding the assignment requirements and planning how Lumen should work. I decided to build an AI cost intelligence platform that helps users understand their LLM spending and find possible ways to reduce it.

I set up the Next.js project with TypeScript and started organizing the application structure. I also planned the main user flow, from entering workload details to viewing cost optimization results.

## December 17 – Workload Intake

I worked on the workload analyzer and the input flow. The idea was to let users explain their AI usage in normal language instead of filling in every technical field manually.

I worked on extracting workload details such as monthly requests, input tokens, output tokens, quality requirements and repeated input percentages. I also added validation so the extracted information could be checked before calculations.

## December 18 – Cost Calculation and Recommendations

I focused on the cost calculation logic. I worked on calculating estimated current costs and comparing them with alternative model costs.

I also worked on the optimization calculations for model selection, caching and batch processing. I wanted the results to show not just a final savings number, but also how the estimated savings were calculated.

## December 19 – Results and User Interface

I worked on the results page and improved how the cost information was displayed. I added sections for current monthly cost, optimized monthly cost, estimated savings and annual savings.

I also worked on showing workload-level recommendations so users could understand the difference between their current model and the suggested alternative.

## December 20 – Database and Public Reports

I worked on connecting Supabase for storing reports and lead information. I spent time fixing report-saving and retrieval issues and checking the API routes.

I also worked on the public report page so that a saved analysis could be opened through a shareable link. Testing this flow helped me identify and fix issues between the frontend, API routes and database.

## December 21 – Testing, Documentation and Deployment

I focused on final testing and preparing the project for submission. I ran linting, automated tests and a production build.

I checked the deployed application, tested the report-sharing flow and prepared screenshots and the demo recording. I also updated the project documentation, including the README, architecture, testing information, pricing references and other project notes.

## Final Notes

Building Lumen helped me understand how different parts of an application need to work together. I worked across frontend development, API routes, AI integration, validation, database storage, cost calculations, testing and deployment.

One of the biggest things I learned was that getting a feature to work locally is only one part of development. It also needs to be tested, connected properly and documented before it is ready to share.