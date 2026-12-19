import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "../../../lib/supabase-admin";

const MAX_BODY_SIZE = 50_000;

type ReportPayload = {
  workloads: unknown[];
  totals: {
    currentCost: number;
    optimizedCost: number;
    savings: number;
    annualSavings: number;
    savingsPercent: number;
    alternativeCost: number;
    cacheSavings: number;
    batchSavings: number;
  };
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isValidNumber(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isFinite(value) &&
    value >= 0
  );
}

function normalizeReport(body: unknown): ReportPayload | null {
  if (!isRecord(body)) return null;

  // Accept either { workloads, totals } or { report: { workloads, totals } }.
  const candidate = isRecord(body.report) ? body.report : body;

  if (
    !Array.isArray(candidate.workloads) ||
    candidate.workloads.length < 1 ||
    candidate.workloads.length > 50
  ) {
    return null;
  }

  if (!isRecord(candidate.totals)) return null;

  const totals = candidate.totals;

  const requiredFields = [
    "currentCost",
    "optimizedCost",
    "savings",
    "annualSavings",
    "savingsPercent",
  ] as const;

  for (const field of requiredFields) {
    if (!isValidNumber(totals[field])) return null;
  }

  const optionalFields = [
    "alternativeCost",
    "cacheSavings",
    "batchSavings",
  ] as const;

  for (const field of optionalFields) {
    if (
      totals[field] !== undefined &&
      !isValidNumber(totals[field])
    ) {
      return null;
    }
  }

  return {
    workloads: candidate.workloads,
    totals: {
      currentCost: totals.currentCost as number,
      optimizedCost: totals.optimizedCost as number,
      savings: totals.savings as number,
      annualSavings: totals.annualSavings as number,
      savingsPercent: totals.savingsPercent as number,
      alternativeCost: (totals.alternativeCost as number | undefined) ?? 0,
      cacheSavings: (totals.cacheSavings as number | undefined) ?? 0,
      batchSavings: (totals.batchSavings as number | undefined) ?? 0,
    },
  };
}

export async function POST(request: NextRequest) {
  try {
    const contentLength = Number(
      request.headers.get("content-length") ?? 0
    );

    if (contentLength > MAX_BODY_SIZE) {
      return NextResponse.json(
        { error: "Report is too large." },
        { status: 413 }
      );
    }

    const body: unknown = await request.json();
    const report = normalizeReport(body);

    if (!report) {
      return NextResponse.json(
        { error: "Invalid report data. Check workloads and totals." },
        { status: 400 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from("lumen_reports")
      .insert({
        report,
      })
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
      { error: "Invalid request." },
      { status: 400 }
    );
  }
}