
import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "../../../../lib/supabase-admin";

const MAX_BODY_SIZE = 50_000;

type ReportPayload = {
  workloads: unknown[];
  totals: {
    currentCost: number;
    alternativeCost: number;
    optimizedCost: number;
    savings: number;
    annualSavings: number;
    savingsPercent: number;
    cacheSavings: number;
    batchSavings: number;
  };
};

function isValidPayload(value: unknown): value is ReportPayload {
  if (
    !value ||
    typeof value !== "object" ||
    Array.isArray(value)
  ) {
    return false;
  }

  const data = value as Record<string, unknown>;

  if (
    !Array.isArray(data.workloads) ||
    data.workloads.length < 1 ||
    data.workloads.length > 50
  ) {
    return false;
  }

  if (
    !data.totals ||
    typeof data.totals !== "object" ||
    Array.isArray(data.totals)
  ) {
    return false;
  }

  const totals = data.totals as Record<string, unknown>;

  const fields = [
    "currentCost",
    "alternativeCost",
    "optimizedCost",
    "savings",
    "annualSavings",
    "savingsPercent",
    "cacheSavings",
    "batchSavings",
  ];

  return fields.every(
    (field) =>
      typeof totals[field] === "number" &&
      Number.isFinite(totals[field]) &&
      (totals[field] as number) >= 0
  );
}

export async function POST(request: NextRequest) {
  try {
    const bodyText = await request.text();

    if (
      new TextEncoder().encode(bodyText).byteLength >
      MAX_BODY_SIZE
    ) {
      return NextResponse.json(
        { error: "Report is too large." },
        { status: 413 }
      );
    }

    let body: unknown;

    try {
      body = JSON.parse(bodyText);
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON request." },
        { status: 400 }
      );
    }

    if (!isValidPayload(body)) {
      return NextResponse.json(
        { error: "Invalid report data." },
        { status: 400 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from("lumen_reports")
      .insert({ report: body })
      .select("public_id")
      .single();

    if (error || !data) {
      console.error("Report save failed:", error?.message);

      return NextResponse.json(
        { error: "Unable to save report." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      publicId: data.public_id,
      url: `/report/${data.public_id}`,
    });
  } catch (error) {
    console.error("Report API error:", error);

    return NextResponse.json(
      { error: "Unable to process report." },
      { status: 500 }
    );
  }
}
