# Project Retrospective – Lumen AI Cost Intelligence

## 1. What was the hardest bug I faced?

One of the difficult parts of this project was getting report saving and retrieval to work properly. The application could generate the cost analysis, but connecting the results to Supabase and making them available through a public report URL required additional debugging.

I faced database permission issues while inserting reports. I had to check the API route, database configuration, environment variables, and table permissions to understand where the problem was coming from.

I also had to make sure that the public report page could retrieve the correct report using its ID. Working through these issues helped me understand how the frontend, backend, and database depend on each other.

If I work on this again, I would test database operations earlier instead of leaving the complete report flow until later.

## 2. What decision did I reverse during development?

Initially, I focused more on getting the main screens and cost calculations ready. As I worked on the project, I realized that showing a final savings number was not enough.

Users also need to understand where the savings come from and why a particular model or optimization method is being recommended.

I changed my approach to make the results more informative by including cost comparisons, optimization recommendations, and savings breakdowns.

This made me think more about the person using the product rather than just the technical implementation. If I build another product, I would spend more time defining the complete user journey before starting development.

## 3. How did my intake prompt improve?

The workload intake was one of the important parts of Lumen because users should be able to describe their AI usage in normal language instead of filling in every technical field manually.

While working on this, I understood that a plain-English description may not always contain all the required information. Some users might mention the type of task but leave out monthly requests or token usage.

I therefore focused on getting structured workload details and validating the output before using it in the cost calculation. I also wanted users to be able to review and edit the extracted information.

One thing I learned is that AI output should not be treated as correct automatically. Validation and a manual input option are important, especially when the output affects cost estimates.

## 4. How did I use AI coding tools, and where did they go wrong?

I used AI coding assistance during development to understand errors, work through implementation problems, review code, and improve different parts of the application.

It helped me move faster when working with unfamiliar areas, especially API routes, validation, database integration, and debugging.

However, I also learned that AI-generated code is not always correct. Sometimes a suggested solution did not match my existing project structure or caused issues in another part of the application. I had to check the code, run the application, read the errors, and make changes instead of accepting every suggestion directly.

I treated AI as a development assistant rather than relying on it to make every decision. This experience taught me that understanding and testing the code is still my responsibility.

## 5. How would I rate myself?

I would rate myself based on the work I completed and the areas where I still need improvement.

- **Discipline:** I stayed focused on completing the project within the given timeline and worked through issues instead of leaving them unresolved.
- **Code quality:** I used TypeScript, input validation, automated tests, and separate modules to keep the project organized. I still have more to learn about writing scalable and maintainable code.
- **Design:** I focused on making the application simple to understand, with clear workload inputs, cost comparisons, and recommendations.
- **Problem solving:** I spent time debugging issues related to APIs, database permissions, report retrieval, and deployment.
- **Product thinking:** I tried to build something that solves a practical problem rather than just creating a basic demonstration. I also considered how users would understand the results and use the recommendations.

Overall, this project helped me improve both my technical skills and the way I approach building an application. I learned that completing a project involves understanding the problem, making decisions, testing the implementation, and improving it based on what does not work.