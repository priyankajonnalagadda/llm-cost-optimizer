
import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "../../../../../lib/supabase-admin";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(
  _request: NextRequest,
  context: RouteContext
) {
  try {
    // Get the public report ID from the URL.
    const { id } = await context.params;

    // Validate the report ID.
    if (!id || !/^[a-f0-9]{32}$/i.test(id)) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid report ID.",
        },
        { status: 400 }
      );
    }

    // Retrieve the report from Supabase.
    const { data, error } = await supabaseAdmin
      .from("lumen_reports")
      .select("public_id, report, created_at")
      .eq("public_id", id)
      .maybeSingle();

    // Handle database errors.
    if (error) {
      console.error("Report retrieval failed:", error.message);

      return NextResponse.json(
        {
          success: false,
          error: "Unable to retrieve report.",
        },
        { status: 500 }
      );
    }

    // Handle reports that do not exist.
    if (!data) {
      return NextResponse.json(
        {
          success: false,
          error: "Report not found.",
        },
        { status: 404 }
      );
    }

    // Return the public report.
    return NextResponse.json(
      {
        success: true,
        publicId: data.public_id,
        report: data.report,
        createdAt: data.created_at ?? null,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Report retrieval error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Unable to retrieve report.",
      },
      { status: 500 }
    );
  }
}
