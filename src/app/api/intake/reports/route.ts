
import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "../../../../lib/supabase-admin";

const MAX_BODY_SIZE = 50_000;
const MAX_WORKLOADS = 50;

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
    // 1. Read and validate request size.
    const rawBody = await request.text();

    if (new TextEncoder().encode(rawBody).length > MAX_BODY_SIZE) {
      return NextResponse.json(
        { success: false, error: "Request body is too large." },
        { status: 413 }
      );
    }

    // 2. Parse JSON.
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

    // 3. Support both accepted payload formats.
    const reportData = (
      isObject(body.report) ? body.report : body
    ) as ReportData;

    if (
      !isObject(reportData.totals) ||
      !Array.isArray(reportData.workloads) ||
      reportData.workloads.length < 1 ||
      reportData.workloads.length > MAX_WORKLOADS
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "A valid report with totals and 1–50 workloads is required.",
        },
        { status: 400 }
      );
    }

    // 4. Validate totals.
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

    // 5. Validate workloads.
    if (!reportData.workloads.every(isObject)) {
      return NextResponse.json(
        {
          success: false,
          error: "One or more workloads are invalid.",
        },
        { status: 400 }
      );
    }

    // 6. Save report to Supabase.
    const supabaseAdmin = getSupabaseAdmin();

    const { data, error } = await supabaseAdmin
      .from("lumen_reports")
      .insert({
        report: reportData,
      })
      .select("public_id")
      .single();

    if (error) {
      const dbError = error as unknown as Record<string, unknown>;

      const errorMessage =
        typeof dbError.message === "string"
          ? dbError.message
          : JSON.stringify(error);

      console.error("SUPABASE_REPORT_INSERT_FAILED", {
        message: errorMessage,
        code: dbError.code,
        details: dbError.details,
        hint: dbError.hint,
        status: dbError.status,
        rawError: errorMessage,
      });

      return NextResponse.json(
        {
          success: false,
          error: "Could not save the report.",
          details: errorMessage,
          code: dbError.code ?? null,
        },
        { status: 500 }
      );
    }

    // 7. Verify generated public ID.
    if (!data?.public_id) {
      console.error("Report insert returned no public_id.");

      return NextResponse.json(
        {
          success: false,
          error: "Report was saved without a public ID.",
        },
        { status: 500 }
      );
    }

    // 8. Generate shareable URL.
    const baseUrl =
      process.env.NEXT_PUBLIC_APP_URL || request.nextUrl.origin;

    const reportUrl = `${baseUrl.replace(/\/+$/, "")}/report/${data.public_id}`;

    return NextResponse.json({
      success: true,
      publicId: data.public_id,
      url: reportUrl,
    });
  } catch (error) {
    console.error("REPORT_API_UNEXPECTED_ERROR", error);

    return NextResponse.json(
      {
        success: false,
        error: "An unexpected error occurred while saving the report.",
      },
      { status: 500 }
    );
  }
}
