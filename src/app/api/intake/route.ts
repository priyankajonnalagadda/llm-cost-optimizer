
import { NextResponse } from "next/server";

type Workload = {
  provider: string;
  model: string;
  requests: number;
  inputTokens: number;
  outputTokens: number;
  task: "chat" | "classification" | "summarisation" | "code" | "rag" | "agentic";
  quality: "frontier" | "good-enough" | "cheapest";
  cache: number;
  batch: number;
};

function numberFrom(text: string, pattern: RegExp, fallback = 0) {
  const match = text.match(pattern);
  if (!match) return fallback;

  const raw = match[1].replace(/,/g, "").toLowerCase();
  const value = parseFloat(raw);

  if (!Number.isFinite(value)) return fallback;

  if (raw.endsWith("k")) return value * 1000;
  if (raw.endsWith("m")) return value * 1000000;

  return value;
}

function extractWorkloads(description: string): Workload[] {
  const modelRegex =
    /\b(GPT[- ]?4\.1 mini|GPT[- ]?4\.1|GPT[- ]?4o mini|GPT[- ]?4o|GPT[- ]?4|Claude(?: 3\.5| 3\.7| Sonnet| Haiku| Opus)?|Gemini(?: 1\.5| 2\.0| 2\.5)?(?: Pro| Flash)?|DeepSeek(?:-V\d+)?|Mistral(?: Large)?)\b/gi;

  const matches = [...description.matchAll(modelRegex)];

  if (matches.length === 0) return [];

  const workloads: Workload[] = [];

  for (let i = 0; i < matches.length; i++) {
    const model = matches[i][0];
    const start = matches[i].index ?? 0;
    const end = matches[i + 1]?.index ?? description.length;

    const section = description.slice(start, end);

    const provider =
      /^gpt/i.test(model) ? "OpenAI" :
      /^claude/i.test(model) ? "Anthropic" :
      /^gemini/i.test(model) ? "Google" :
      /^deepseek/i.test(model) ? "DeepSeek" :
      /^mistral/i.test(model) ? "Mistral" : "Other";

    const requests = numberFrom(
      section,
      /([\d,.]+(?:\s*[km])?)\s*(?:requests|calls)\s*(?:per\s*month|monthly)/i
    );

    const inputTokens = numberFrom(
      section,
      /([\d,.]+(?:\s*[km])?)\s*(?:input\s*tokens|tokens\s*of\s*input)/i
    );

    const outputTokens = numberFrom(
      section,
      /([\d,.]+(?:\s*[km])?)\s*(?:output\s*tokens|tokens\s*of\s*output)/i
    );

    const cache = numberFrom(
      section,
      /([\d.]+)\s*%\s*(?:of\s*)?(?:input\s*)?tokens?\s*(?:are\s*)?repeated/i
    );

    const batch = numberFrom(
      section,
      /([\d.]+)\s*%\s*of\s*(?:the\s*)?requests?\s*(?:can\s*)?(?:wait|be\s*delayed)/i
    );

    const task: Workload["task"] =
      /code|coding|generation/i.test(section) ? "code" :
      /rag|retrieval/i.test(section) ? "rag" :
      /agent/i.test(section) ? "agentic" :
      /classif/i.test(section) ? "classification" :
      /summari[sz]/i.test(section) ? "summarisation" : "chat";

    workloads.push({
      provider,
      model,
      requests,
      inputTokens,
      outputTokens,
      task,
      quality: "good-enough",
      cache: Math.min(cache, 100),
      batch: Math.min(batch, 100),
    });
  }

  return workloads.slice(0, 10);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const description =
      typeof body.description === "string"
        ? body.description.trim()
        : "";

    if (description.length < 10 || description.length > 5000) {
      return NextResponse.json(
        { success: false, message: "Enter a description between 10 and 5000 characters." },
        { status: 400 }
      );
    }

    const workloads = extractWorkloads(description);

    if (workloads.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "No supported AI models found. Mention models such as GPT-4.1 or Claude.",
        },
        { status: 422 }
      );
    }

    return NextResponse.json({
      success: true,
      message: `Extracted ${workloads.length} workload(s) locally.`,
      mode: "local",
      data: { workloads },
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request. Please try again." },
      { status: 400 }
    );
  }
}
