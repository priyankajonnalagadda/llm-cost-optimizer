
import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "../../../../lib/supabase-admin";
import { Resend } from "resend";


const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const body: unknown = await request.json();

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid request." },
        { status: 400 }
      );
    }

    const input = body as Record<string, unknown>;

    const email =
      typeof input.email === "string" ? input.email.trim().toLowerCase() : "";

    const publicId =
      typeof input.publicId === "string" ? input.publicId.trim() : "";

    const company =
      typeof input.company === "string" ? input.company.trim().slice(0, 120) : null;

    const role =
      typeof input.role === "string" ? input.role.trim().slice(0, 120) : null;

    const spendBand =
      typeof input.spendBand === "string" ? input.spendBand.trim().slice(0, 60) : null;

    if (!emailPattern.test(email) || email.length > 254) {
      return NextResponse.json(
        { error: "Enter a valid email address." },
        { status: 400 }
      );
    }

    if (!/^[a-f0-9]{32}$/.test(publicId)) {
      return NextResponse.json(
        { error: "A valid report ID is required." },
        { status: 400 }
      );
    }

    const { data: report, error: reportError } = await supabaseAdmin
      .from("lumen_reports")
      .select("id")
      .eq("public_id", publicId)
      .maybeSingle();

    if (reportError || !report) {
      return NextResponse.json(
        { error: "Report not found." },
        { status: 404 }
      );
    }

    const { error: insertError } = await supabaseAdmin
      .from("lumen_leads")
      .insert({
        report_id: report.id,
        email,
        company,
        role,
        spend_band: spendBand,
      });

    if (insertError) {
      console.error("Lead save failed:", insertError.message);
      return NextResponse.json(
        { error: "Unable to save your details." },
        { status: 500 }
      );
    }

    // Send a confirmation email when Resend is configured.
    const resendKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.RESEND_FROM_EMAIL;

    if (resendKey && fromEmail) {
      try {
        const resend = new Resend(resendKey);

        await resend.emails.send({
          from: fromEmail,
          to: email,
          subject: "Your Lumen cost analysis",
          text: `Thank you for using Lumen. Your report is available at ${process.env.NEXT_PUBLIC_APP_URL ?? "your Lumen website"}/report/${publicId}`,
        });
      } catch (emailError) {
        // The lead is already safely stored; email delivery can be retried.
        console.error("Confirmation email failed:", emailError);
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Lead API error:", error);

    return NextResponse.json(
      { error: "Unable to process your request." },
      { status: 400 }
    );
  }
}
