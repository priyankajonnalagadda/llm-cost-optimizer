
import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "../../../../lib/supabase-admin";

const MAX_BODY_SIZE = 50_000;

export async function POST(request: NextRequest) {
  try {
    const rawBody = await request.text();

    if (new TextEncoder().encode(rawBody).length > MAX_BODY_SIZE) {
      return NextResponse.json(
        { success: false, error: "Request is too large." },
        { status: 413 }
      );
    }

    let body: Record<string, unknown>;

    try {
      body = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        { success: false, error: "Invalid JSON request." },
        { status: 400 }
      );
    }

    // Accept both { report: {...} } and the direct Results page payload.
    const reportData =
      body.report && typeof body.report === "object"
        ? (body.report as Record<string, unknown>)
        : body;

    const workloads = reportData.workloads;
    const totals = reportData.totals;

    if (
      !Array.isArray(workloads) ||
      workloads.length < 1 ||
      workloads.length > 50 ||
      !totals ||
      typeof totals !== "object" ||
      Array.isArray(totals)
    ) {
      return NextResponse.json(
        { success: false, error: "A valid report is required." },
        { status: 400 }
      );
    }

    const totalsObject = totals as Record<string, unknown>;

    // Ensure all supplied total values are finite, non-negative numbers.
    for (const [key, value] of Object.entries(totalsObject)) {
      if (
        typeof value !== "number" ||
        !Number.isFinite(value) ||
        value < 0
      ) {
        return NextResponse.json(
          { success: false, error: `Invalid report total: ${key}` },
          { status: 400 }
        );
      }
    }

    if (
      !workloads.every(
        (item) =>
          item !== null &&
          typeof item === "object" &&
          !Array.isArray(item)
      )
    ) {
      return NextResponse.json(
        { success: false, error: "Invalid workload data." },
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
      console.error("Report save error:", error);

      return NextResponse.json(
        { success: false, error: "Unable to save report." },
        { status: 500 }
      );
    }

    const publicId = data.public_id;

    return NextResponse.json({
      success: true,
      publicId,
      url: `/report/${publicId}`,
    });
  } catch (error) {
    console.error("Report API error:", error);

    return NextResponse.json(
      { success: false, error: "An unexpected error occurred." },
      { status: 500 }
    );
  }
}
