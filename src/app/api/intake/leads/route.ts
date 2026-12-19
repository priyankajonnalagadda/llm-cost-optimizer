
import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "../../../../lib/supabase-admin";


const MAX_BODY_SIZE = 50_000;

export async function POST(request: NextRequest) {
  try {
    // Check request size before parsing JSON.
    const contentLength = Number(request.headers.get("content-length") ?? 0);

    if (contentLength > MAX_BODY_SIZE) {
      return NextResponse.json(
        { success: false, error: "Request body is too large." },
        { status: 413 }
      );
    }

    const rawBody = await request.text();

    if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_SIZE) {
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

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { success: false, error: "Invalid report data." },
        { status: 400 }
      );
    }

    const input = body as Record<string, unknown>;

    const report = input.report;

    if (!report || typeof report !== "object" || Array.isArray(report)) {
      return NextResponse.json(
        { success: false, error: "A valid report is required." },
        { status: 400 }
      );
    }

    const reportData = report as Record<string, unknown>;

    const workloads = reportData.workloads;

    if (
      !Array.isArray(workloads) ||
      workloads.length < 1 ||
      workloads.length > 50
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Report must contain between 1 and 50 workloads.",
        },
        { status: 400 }
      );
    }

    const numericFields = [
      "currentCost",
      "alternativeCost",
      "optimizedCost",
      "savings",
      "annualSavings",
      "savingsPercent",
      "cacheSavings",
      "batchSavings",
    ];

    for (const field of numericFields) {
      const value = reportData[field];

      if (
        typeof value !== "number" ||
        !Number.isFinite(value) ||
        value < 0
      ) {
        return NextResponse.json(
          {
            success: false,
            error: `Invalid or missing numeric field: ${field}.`,
          },
          { status: 400 }
        );
      }
    }

    // Initialize Supabase only when the API is called.
    const supabaseAdmin = getSupabaseAdmin();

    const { data, error } = await supabaseAdmin
      .from("lumen_reports")
      .insert({
        report: reportData,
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
    console.error("Report save error:", error);

    return NextResponse.json(
      { success: false, error: "Unable to process report." },
      { status: 500 }
    );
  }
}
