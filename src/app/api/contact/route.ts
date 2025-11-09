import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Expected env vars (configure in deployment):
// SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS
// MAIL_TO (optional, defaults to nick@growpathdigital.com)
// MAIL_FROM (optional)

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      name,
      email,
      company,
      message,
      services,
      country,
      timezone,
      budget,
    } = body || {};

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields: name, email, and message are required." },
        { status: 400 }
      );
    }

    // Create transporter using SMTP. In dev, allow fallback to Ethereal if SMTP not set.
    const host = process.env.SMTP_HOST;
    const port = process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : undefined;
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;

    if (!host || !port || !user || !pass) {
      console.warn("SMTP environment variables are not fully configured. Email will not be sent.");
      // Return 202 Accepted to avoid blocking UX in local dev
      return NextResponse.json({ ok: true, dev: true });
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });

    const to = process.env.MAIL_TO || "nick@growpathdigital.com";
    const from = process.env.MAIL_FROM || `GrowPath Website <${user}>`;

    const html = `
      <div style="font-family:Inter,system-ui,Segoe UI,Roboto,Helvetica,Arial,sans-serif;line-height:1.6;color:#0b1b2b">
        <h2 style="margin:0 0 12px">New Contact Inquiry</h2>
        <p style="margin:0 0 16px">You received a new message from the website contact form.</p>
        <table style="border-collapse:collapse;width:100%">
          <tbody>
            <tr><td style="padding:6px 8px;background:#f5f8fb;width:140px">Name</td><td style="padding:6px 8px">${escapeHtml(
              name
            )}</td></tr>
            <tr><td style="padding:6px 8px;background:#f5f8fb">Email</td><td style="padding:6px 8px">${escapeHtml(
              email
            )}</td></tr>
            ${company ? `<tr><td style="padding:6px 8px;background:#f5f8fb">Company</td><td style="padding:6px 8px">${escapeHtml(
              company
            )}</td></tr>` : ""}
            ${country ? `<tr><td style="padding:6px 8px;background:#f5f8fb">Country / TZ</td><td style="padding:6px 8px">${escapeHtml(
              country
            )}${timezone ? ` — ${escapeHtml(timezone)}` : ""}</td></tr>` : ""}
            ${budget ? `<tr><td style=\"padding:6px 8px;background:#f5f8fb\">Budget</td><td style=\"padding:6px 8px\">${escapeHtml(
              budget
            )}</td></tr>` : ""}
            ${Array.isArray(services) && services.length
              ? `<tr><td style=\"padding:6px 8px;background:#f5f8fb\">Services</td><td style=\"padding:6px 8px\">${services
                  .map(escapeHtml)
                  .join(", ")}</td></tr>`
              : ""}
          </tbody>
        </table>
        <h3 style="margin:16px 0 8px">Message</h3>
        <pre style="white-space:pre-wrap;background:#0f2338;color:#e6f7f3;padding:12px;border-radius:8px">${escapeHtml(
          message
        )}</pre>
      </div>
    `;

    await transporter.sendMail({
      to,
      from,
      subject: `New Contact Inquiry — ${name}`,
      replyTo: email,
      html,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact API error", err);
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}

function escapeHtml(str: string) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
