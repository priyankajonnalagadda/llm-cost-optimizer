
import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "../../../../../lib/supabase-admin";


const MAX_BODY_SIZE = 50_000;

const NUMERIC_FIELDS = [
  "currentCost",
  "alternativeCost",
  "optimizedCost",
  "savings",
  "annualSavings",
  "savingsPercent",
  "cacheSavings",
  "batchSavings",
] as const;

function isValidReport(value: unknown): boolean {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return false;
  }

  const report = value as Record<string, unknown>;

  if (
    !Array.isArray(report.workloads) ||
    report.workloads.length < 1 ||
    report.workloads.length > 50
  ) {
    return false;
  }

  if (
    !report.totals ||
    typeof report.totals !== "object" ||
    Array.isArray(report.totals)
  ) {
    return false;
  }

  const totals = report.totals as Record<string, unknown>;

  return NUMERIC_FIELDS.every((field) => {
    const amount = totals[field];

    return (
      typeof amount === "number" &&
      Number.isFinite(amount) &&
      amount >= 0
    );
  });
}

export async function POST(request: NextRequest) {
  try {
    const contentLength = Number(
      request.headers.get("content-length") ?? 0
    );

    if (contentLength > MAX_BODY_SIZE) {
      return NextResponse.json(
        { success: false, error: "Request body is too large." },
        { status: 413 }
      );
    }

    const rawBody = await request.text();

    if (
      new TextEncoder().encode(rawBody).byteLength > MAX_BODY_SIZE
    ) {
      return NextResponse.json(
        { success: false, error: "Request body is too large." },
        { status: 413 }
      );
    }

    let body: unknown;

    try {
      body = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        { success: false, error: "Invalid JSON request." },
        { status: 400 }
      );
    }

    if (!isValidReport(body)) {
      return NextResponse.json(
        { success: false, error: "Invalid report data." },
        { status: 400 }
      );
    }

    const supabaseAdmin = getSupabaseAdmin();

    const { data, error } = await supabaseAdmin
      .from("lumen_reports")
      .insert({
        report: body,
      })
      .select("public_id")
      .single();

    if (error) {
      console.error("Report save failed:", error.message);

      return NextResponse.json(
        { success: false, error: "Unable to save report." },
        { status: 500 }
      );
    }

    if (!data?.public_id) {
      return NextResponse.json(
        { success: false, error: "Report ID was not generated." },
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
      { success: false, error: "Unable to process report." },
      { status: 500 }
    );
  }
}
