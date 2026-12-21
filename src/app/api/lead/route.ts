import { NextResponse } from "next/server";
import { apiLeadSchema } from "@/lib/schemas";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = apiLeadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Validation failed",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    // Honeypot check: silently accept to confuse bots without sending mail
    if (parsed.data.companyFax && parsed.data.companyFax.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    // Ready for Resend / Nodemailer integration via process.env.RESEND_API_KEY
    return NextResponse.json({
      ok: true,
      message: "Lead submission received successfully.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload" },
      { status: 400 }
    );
  }
}
