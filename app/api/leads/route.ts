import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

type LeadPayload = {
  fullName?: unknown;
  businessName?: unknown;
  phone?: unknown;
  email?: unknown;
  businessType?: unknown;
  preferredContact?: unknown;
  preferredLanguage?: unknown;
  servicesNeeded?: unknown;
  message?: unknown;
  consent?: unknown;
  companyWebsite?: unknown;
  source?: unknown;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, maxLength = 2000) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(request: NextRequest) {
  let body: LeadPayload;

  try {
    body = (await request.json()) as LeadPayload;
  } catch {
    return NextResponse.json({ error: "Invalid form submission." }, { status: 400 });
  }

  // Silently accept automated submissions that fill the hidden honeypot field.
  if (clean(body.companyWebsite, 200)) {
    return NextResponse.json({ ok: true });
  }

  const fullName = clean(body.fullName, 120);
  const businessName = clean(body.businessName, 160);
  const phone = clean(body.phone, 60);
  const email = clean(body.email, 180).toLowerCase();
  const businessType = clean(body.businessType, 120);
  const preferredContact = clean(body.preferredContact, 80);
  const preferredLanguage = clean(body.preferredLanguage, 40) || "No preference";
  const servicesNeeded = clean(body.servicesNeeded, 1000);
  const message = clean(body.message, 3000);
  const source = clean(body.source, 120) || "workwithscale.com";
  const consent = body.consent === true;

  if (!fullName || !businessName || !phone || !email || !servicesNeeded || !consent) {
    return NextResponse.json(
      { error: "Please complete all required fields and provide contact consent." },
      { status: 400 },
    );
  }

  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const airtableApiKey = process.env.AIRTABLE_API_KEY;
  const airtableBaseId = process.env.AIRTABLE_BASE_ID;
  const airtableTableName = process.env.AIRTABLE_TABLE_NAME;

  if (!airtableApiKey || !airtableBaseId || !airtableTableName) {
    return NextResponse.json(
      {
        error:
          "Online form delivery is being connected. Please call 470-756-2689 or email admin.scalegrowth@gmail.com.",
      },
      { status: 503 },
    );
  }

  const submittedAt = new Date().toISOString();
  const endpoint = `https://api.airtable.com/v0/${encodeURIComponent(airtableBaseId)}/${encodeURIComponent(airtableTableName)}`;

  try {
    const airtableResponse = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${airtableApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        records: [
          {
            fields: {
              fullName,
              businessName,
              phone,
              email,
              businessType,
              preferredContact,
              preferredLanguage,
              servicesNeeded,
              message,
              consent,
              source,
              submittedAt,
              leadStatus: "New",
              internalNotes: "",
            },
          },
        ],
        typecast: true,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });

    if (!airtableResponse.ok) {
      console.error("Airtable lead submission failed", airtableResponse.status);
      return NextResponse.json(
        { error: "We could not send your message. Please call or email SCALE instead." },
        { status: 502 },
      );
    }
  } catch (error) {
    console.error("Airtable lead submission error", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json(
      { error: "We could not send your message. Please call or email SCALE instead." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
