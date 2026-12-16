
import { NextResponse } from "next/server";
import OpenAI from "openai";
import { z } from "zod";

// ------------------------------------------
// 1. WORKLOAD VALIDATION
// ------------------------------------------

const workloadSchema = z.object({
  provider: z.string().min(1),
  model: z.string().min(1),
  requests: z.number().nonnegative(),
  inputTokens: z.number().nonnegative(),
  outputTokens: z.number().nonnegative(),
  task: z.enum([
    "chat",
    "classification",
    "summarisation",
    "code",
    "rag",
    "agentic",
  ]),
  quality: z.enum([
    "frontier",
    "good-enough",
    "cheapest",
  ]),
  cache: z.number().min(0).max(100),
  batch: z.number().min(0).max(100),
});

const responseSchema = z.object({
  workloads: z.array(workloadSchema).min(1).max(10),
});

// ------------------------------------------
// 2. HELPER: EXTRACT NUMBERS
// ------------------------------------------

function findNumber(
  text: string,
  pattern: RegExp
): number {
  const match = text.match(pattern);

  if (!match) return 0;

  return Number(match[1].replace(/,/g, "")) || 0;
}

// ------------------------------------------
// 3. LOCAL DEMO EXTRACTION
// ------------------------------------------

function extractDemoWorkload(description: string) {
  const text = description.toLowerCase();

  const requests = findNumber(
    description,
    /([\d,]+)\s*(?:requests|reqs)(?:\s+per\s+month|\s+monthly)?/i
  );

  const inputTokens = findNumber(
    description,
    /([\d,]+)\s*input\s+tokens?/i
  );

  const outputTokens = findNumber(
    description,
    /([\d,]+)\s*output\s+tokens?/i
  );

  const cache = findNumber(
    description,
    /(\d+(?:\.\d+)?)\s*%\s*(?:of\s+)?(?:input\s+tokens?\s+)?(?:are\s+)?(?:repeated|cached)/i
  );

  const batch = findNumber(
    description,
    /(\d+(?:\.\d+)?)\s*%\s*(?:of\s+)?(?:requests?\s+)?(?:can\s+wait|eligible\s+for\s+batch)/i
  );

  // Identify provider
  let provider = "Unknown";

  if (text.includes("openai") || text.includes("gpt")) {
    provider = "OpenAI";
  } else if (text.includes("claude") || text.includes("anthropic")) {
    provider = "Anthropic";
  } else if (text.includes("gemini") || text.includes("google")) {
    provider = "Google";
  } else if (text.includes("llama") || text.includes("meta")) {
    provider = "Meta";
  }

  // Identify model
  const modelMatch = description.match(
    /\b(GPT[- ]?[\w.]+|Claude[- ]?[\w.]+|Gemini[- ]?[\w.]+|Llama[- ]?[\w.]+)\b/i
  );

  const model = modelMatch
    ? modelMatch[0]
    : "Unknown";

  // Identify task
  let task:
    | "chat"
    | "classification"
    | "summarisation"
    | "code"
    | "rag"
    | "agentic" = "chat";

  if (text.includes("classification")) {
    task = "classification";
  } else if (
    text.includes("summarisation") ||
    text.includes("summarization")
  ) {
    task = "summarisation";
  } else if (
    text.includes("coding") ||
    text.includes("code generation")
  ) {
    task = "code";
  } else if (
    text.includes("rag") ||
    text.includes("retrieval augmented")
  ) {
    task = "rag";
  } else if (
    text.includes("agentic") ||
    text.includes("ai agent")
  ) {
    task = "agentic";
  }

  // Identify quality requirement
  let quality:
    | "frontier"
    | "good-enough"
    | "cheapest" = "good-enough";

  if (text.includes("highest quality") || text.includes("frontier")) {
    quality = "frontier";
  } else if (
    text.includes("cheapest") ||
    text.includes("lowest cost")
  ) {
    quality = "cheapest";
  }

  return {
    workloads: [
      {
        provider,
        model,
        requests,
        inputTokens,
        outputTokens,
        task,
        quality,
        cache,
        batch,
      },
    ],
  };
}

// ------------------------------------------
// 4. DEMO RESPONSE
// ------------------------------------------

function demoResponse(description: string) {
  const extracted = extractDemoWorkload(description);

  const validation = responseSchema.safeParse(extracted);

  if (!validation.success) {
    throw new Error("Unable to extract workload information.");
  }

  return NextResponse.json({
    success: true,
    mode: "demo",
    message:
      "Workload extracted using local demo mode. No API credits were used.",
    data: validation.data,
  });
}

// ------------------------------------------
// 5. MAIN API ROUTE
// ------------------------------------------

export async function POST(request: Request) {
  try {
    // Read request body
    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid JSON request.",
        },
        { status: 400 }
      );
    }

    // Validate description
    const description =
      typeof body === "object" &&
      body !== null &&
      "description" in body
        ? body.description
        : undefined;

    if (
      typeof description !== "string" ||
      description.trim().length < 10 ||
      description.length > 5000
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Description must contain 10–5000 characters.",
        },
        { status: 400 }
      );
    }

    // --------------------------------------
    // 6. DEMO MODE
    // --------------------------------------

    if (process.env.DEMO_MODE === "true") {
      return demoResponse(description);
    }

    const apiKey = process.env.OPENAI_API_KEY;

    // If no API key, use local extraction
    if (!apiKey) {
      return demoResponse(description);
    }

    // --------------------------------------
    // 7. OPENAI EXTRACTION
    // --------------------------------------

    const openai = new OpenAI({
      apiKey,
      timeout: 20000,
      maxRetries: 0,
    });

    try {
      const completion =
        await openai.chat.completions.create({
          model:
            process.env.OPENAI_MODEL || "gpt-4.1-mini",

          messages: [
            {
              role: "system",
              content: `
You are an AI workload extraction assistant.

Extract LLM API usage information.

Return JSON only in this format:

{
  "workloads": [
    {
      "provider": "OpenAI",
      "model": "GPT-4.1",
      "requests": 100000,
      "inputTokens": 2000,
      "outputTokens": 500,
      "task": "chat",
      "quality": "good-enough",
      "cache": 60,
      "batch": 30
    }
  ]
}

Rules:
1. Extract different workloads separately.
2. Never invent numerical values.
3. Use zero for unknown numerical values.
4. Use zero for missing cache and batch percentages.
5. Identify provider and model when possible.
6. Task: chat, classification, summarisation,
   code, rag, agentic.
7. Quality: frontier, good-enough, cheapest.
8. Default quality: good-enough.
9. Maximum 10 workloads.
10. Return JSON only.
              `,
            },
            {
              role: "user",
              content: description,
            },
          ],

          response_format: {
            type: "json_object",
          },

          max_tokens: 2000,
        });

      // Read AI response
      const content =
        completion.choices[0]?.message?.content;

      if (!content) {
        return NextResponse.json(
          {
            success: false,
            error: "AI returned an empty response.",
          },
          { status: 502 }
        );
      }

      // Parse JSON
      let parsed: unknown;

      try {
        parsed = JSON.parse(content);
      } catch {
        return NextResponse.json(
          {
            success: false,
            error: "AI returned invalid JSON.",
          },
          { status: 502 }
        );
      }

      // Validate extracted workload
      const validation =
        responseSchema.safeParse(parsed);

      if (!validation.success) {
        console.error(
          "Validation errors:",
          validation.error.issues
        );

        return NextResponse.json(
          {
            success: false,
            error: "AI returned incomplete workload information.",
          },
          { status: 422 }
        );
      }

      return NextResponse.json({
        success: true,
        mode: "ai",
        message: "Workloads extracted successfully using OpenAI.",
        data: validation.data,
      });

    } catch (error) {
      console.error("OpenAI extraction error:", error);

      // Invalid API key should not be silently hidden
      if (
        error instanceof OpenAI.APIError &&
        error.status === 401
      ) {
        return NextResponse.json(
          {
            success: false,
            error: "Invalid OpenAI API key.",
          },
          { status: 502 }
        );
      }

      // Quota or rate limit: use local demo extraction
      if (
        error instanceof OpenAI.APIError &&
        error.status === 429
      ) {
        return demoResponse(description);
      }

      return NextResponse.json(
        {
          success: false,
          error: "Unable to process workload. Please try again.",
        },
        { status: 500 }
      );
    }

  } catch (error) {
    console.error("Intake API error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "An unexpected error occurred.",
      },
      { status: 500 }
    );
  }
}
