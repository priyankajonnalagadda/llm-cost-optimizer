
import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "../../../../../lib/supabase-admin";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(
  _request: Request,
  context: RouteContext
) {
  try {
    const { id } = await context.params;

    // Validate the public report ID.
    if (!/^[a-f0-9]{32}$/i.test(id)) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid report ID.",
        },
        { status: 400 }
      );
    }

    const supabaseAdmin = getSupabaseAdmin();

    const { data, error } = await supabaseAdmin
      .from("lumen_reports")
      .select("public_id, report, created_at")
      .eq("public_id", id)
      .maybeSingle();

    if (error) {
      console.error(
        "Public report retrieval error:",
        JSON.stringify(error)
      );

      return NextResponse.json(
        {
          success: false,
          error: "Unable to retrieve report.",
        },
        { status: 500 }
      );
    }

    if (!data) {
      return NextResponse.json(
        {
          success: false,
          error: "Report not found.",
        },
        { status: 404 }
      );
    }

    if (!data.report) {
      return NextResponse.json(
        {
          success: false,
          error: "Report data is unavailable.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      publicId: data.public_id,
      report: data.report,
      createdAt: data.created_at,
    });
  } catch (error) {
    console.error("Public report API error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Unable to load public report.",
      },
      { status: 500 }
    );
  }
}
