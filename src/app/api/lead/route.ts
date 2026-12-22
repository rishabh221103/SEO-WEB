import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { apiLeadSchema } from "@/lib/schemas";

const DEFAULT_RECIPIENT = "pathakrishabh49@gmail.com";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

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

    const smtpUser =
      process.env.SMTP_USER || process.env.GMAIL_USER || DEFAULT_RECIPIENT;
    const smtpPass =
      process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD || "";
    const toEmail = process.env.LEAD_TO_EMAIL || DEFAULT_RECIPIENT;

    if (!smtpPass) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Email delivery is not configured yet. Please set GMAIL_APP_PASSWORD (or SMTP_PASS) in .env.local.",
        },
        { status: 500 }
      );
    }

    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = Number(process.env.SMTP_PORT || "465");

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const { formType, name, email, phone, website, service, message } =
      parsed.data;

    const subjectParts = ["New Website Quote Request", name];
    if (service) subjectParts.push(`(${service})`);
    const subject = subjectParts.join(" — ");

    const textLines = [
      `Form Type: ${formType}`,
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      website ? `Website: ${website}` : null,
      service ? `Service Required: ${service}` : null,
      message ? `\nMessage:\n${message}` : null,
    ].filter(Boolean);

    const htmlRows = [
      ["Form Type", formType],
      ["Name", name],
      ["Email", email],
      phone ? ["Phone", phone] : null,
      website ? ["Website", website] : null,
      service ? ["Service Required", service] : null,
      message ? ["Message", message.replace(/\n/g, "<br />")] : null,
    ]
      .filter((row): row is [string, string] => row !== null)
      .map(
        ([label, val]) =>
          `<tr><td style="padding:8px 12px;border:1px solid #e2e8f0;font-weight:600;background:#f8fafc;">${escapeHtml(
            label
          )}</td><td style="padding:8px 12px;border:1px solid #e2e8f0;">${
            label === "Message" ? escapeHtml(message || "").replace(/\n/g, "<br />") : escapeHtml(val)
          }</td></tr>`
      )
      .join("");

    await transporter.sendMail({
      from: `"Website Lead Form" <${smtpUser}>`,
      to: toEmail,
      replyTo: email,
      subject,
      text: textLines.join("\n"),
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;color:#101834;">
          <h2 style="margin-bottom:12px;">New Client Inquiry</h2>
          <table style="width:100%;border-collapse:collapse;font-size:14px;">
            ${htmlRows}
          </table>
        </div>
      `,
    });

    return NextResponse.json({
      ok: true,
      message: "Lead submission received successfully.",
    });
  } catch (error) {
    console.error("Failed to send lead email:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to send your request. Please try again." },
      { status: 500 }
    );
  }
}
