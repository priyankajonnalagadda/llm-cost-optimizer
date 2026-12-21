
import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "../../../../lib/supabase-admin";

const MAX_BODY_SIZE = 50_000;

type ReportData = {
  totals: Record<string, unknown>;
  workloads: unknown[];
  [key: string]: unknown;
};

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function POST(request: NextRequest) {
  try {
    // Check request size before parsing.
    const rawBody = await request.text();

    if (new TextEncoder().encode(rawBody).length > MAX_BODY_SIZE) {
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
        { success: false, error: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    if (!isObject(body)) {
      return NextResponse.json(
        { success: false, error: "A valid report is required." },
        { status: 400 }
      );
    }

    // Support both { totals, workloads } and { report: { totals, workloads } }.
    const reportData = (isObject(body.report) ? body.report : body) as ReportData;

    if (
      !isObject(reportData.totals) ||
      !Array.isArray(reportData.workloads) ||
      reportData.workloads.length < 1 ||
      reportData.workloads.length > 50
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "A valid report with totals and 1–50 workloads is required.",
        },
        { status: 400 }
      );
    }

    // Validate numeric values in the totals object.
    for (const [key, value] of Object.entries(reportData.totals)) {
      if (
        typeof value !== "number" ||
        !Number.isFinite(value) ||
        value < 0
      ) {
        return NextResponse.json(
          {
            success: false,
            error: `Invalid numeric total: ${key}.`,
          },
          { status: 400 }
        );
      }
    }

    // Validate that every workload is an object.
    if (!reportData.workloads.every(isObject)) {
      return NextResponse.json(
        { success: false, error: "One or more workloads are invalid." },
        { status: 400 }
      );
    }

    const supabaseAdmin = getSupabaseAdmin();

    const { data, error } = await supabaseAdmin
      .from("lumen_reports")
      .insert({
        report: reportData,
      })
      .select("public_id")
      .single();

    if (error) {
  console.error(
    "Supabase report insert error:",
    JSON.stringify(error, Object.getOwnPropertyNames(error))
  );

  return NextResponse.json(
    {
      success: false,
      error: "Could not save the report.",
      details: error.message,
      code: error.code,
    },
    { status: 500 }
  );
}
    if (!data?.public_id) {
      return NextResponse.json(
        { success: false, error: "Report was saved without a public ID." },
        { status: 500 }
      );
    }

    const baseUrl =
      process.env.NEXT_PUBLIC_APP_URL || request.nextUrl.origin;

    return NextResponse.json({
      success: true,
      publicId: data.public_id,
      url: `${baseUrl.replace(/\/$/, "")}/report/${data.public_id}`,
    });
  } catch (error) {
    console.error("Report API error:", error);

    return NextResponse.json(
      { success: false, error: "An unexpected error occurred." },
      { status: 500 }
    );
  }
}
