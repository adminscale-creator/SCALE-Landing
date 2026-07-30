import { NextRequest, NextResponse } from "next/server";

type ContactPayload = {
  fullName?: string;
  businessName?: string;
  phone?: string;
  email?: string;
  businessType?: string;
  preferredContact?: string;
  helpWith?: string;
  message?: string;
  consent?: string;
  website?: string;
};

function clean(value: unknown, max = 2000) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(request: NextRequest) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Invalid form submission." }, { status: 400 });
  }

  if (clean(body.website)) {
    return NextResponse.json({ ok: true });
  }

  const fullName = clean(body.fullName, 120);
  const businessName = clean(body.businessName, 160);
  const phone = clean(body.phone, 60);
  const email = clean(body.email, 180);
  const businessType = clean(body.businessType, 120);
  const preferredContact = clean(body.preferredContact, 80);
  const helpWith = clean(body.helpWith, 200);
  const message = clean(body.message, 3000);
  const consent = clean(body.consent, 10);

  if (!fullName || !businessName || !phone || !email || !helpWith || consent !== "yes") {
    return NextResponse.json(
      { error: "Please complete all required fields." },
      { status: 400 },
    );
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  const resendKey = process.env.RESEND_API_KEY;
  const contactEmail = process.env.SCALE_CONTACT_EMAIL;
  const fromEmail =
    process.env.SCALE_FROM_EMAIL || "SCALE Website <onboarding@resend.dev>";

  if (!resendKey || !contactEmail) {
    return NextResponse.json(
      {
        error:
          "Online messages are not active yet. Please use the phone number shown on this page.",
      },
      { status: 503 },
    );
  }

  const rows = [
    ["Full name", fullName],
    ["Business", businessName],
    ["Phone", phone],
    ["Email", email],
    ["Business type", businessType || "Not provided"],
    ["Preferred contact", preferredContact || "Not provided"],
    ["Help requested", helpWith],
    ["Message", message || "Not provided"],
  ];

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [contactEmail],
      reply_to: email,
      subject: `New SCALE inquiry — ${businessName}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:640px;margin:auto;color:#102A43">
          <h1 style="font-size:24px">New SCALE website inquiry</h1>
          <p>A potential client submitted the contact form at workwithscale.com.</p>
          <table style="width:100%;border-collapse:collapse">
            ${rows
              .map(
                ([label, value]) =>
                  `<tr><td style="padding:10px;border:1px solid #e7e1d6;font-weight:700;vertical-align:top">${escapeHtml(label)}</td><td style="padding:10px;border:1px solid #e7e1d6">${escapeHtml(value)}</td></tr>`,
              )
              .join("")}
          </table>
        </div>
      `,
    }),
  });

  if (!response.ok) {
    return NextResponse.json(
      { error: "We could not send your message. Please try again or call SCALE." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
