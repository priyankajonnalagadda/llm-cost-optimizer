
import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "../../../../../lib/supabase-admin";


export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    if (!/^[a-f0-9]{32}$/.test(id)) {
      return NextResponse.json(
        { error: "Report not found." },
        { status: 404 }
      );
    }

    const { data, error } = await supabaseAdmin
      .from("lumen_reports")
      .select("report, created_at")
      .eq("public_id", id)
      .maybeSingle();

    if (error || !data) {
      return NextResponse.json(
        { error: "Report not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      report: data.report,
      createdAt: data.created_at,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to retrieve report." },
      { status: 500 }
    );
  }
}
