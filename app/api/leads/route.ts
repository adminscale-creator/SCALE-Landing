import { NextRequest, NextResponse } from "next/server";
import {
  AIRTABLE_LEADS_DESTINATION,
  buildAirtableFields,
  classifyAirtableFailure,
} from "./airtable-contract";
import { mapBusinessType, mapPreferredContact, mapServices } from "@/app/lib/lead-options";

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
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, maxLength = 2000) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function cleanStringArray(value: unknown, maxItems = 12) {
  if (!Array.isArray(value)) {
    const legacyValue = clean(value, 1000);
    return legacyValue ? [legacyValue] : [];
  }

  return value
    .slice(0, maxItems)
    .map((item) => clean(item, 160))
    .filter(Boolean);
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
  const submittedServices = cleanStringArray(body.servicesNeeded);
  const servicesNeeded = mapServices(submittedServices);
  const message = clean(body.message, 3000);
  const consent = body.consent === true;

  if (!fullName || !businessName || !phone || !email || servicesNeeded.length === 0 || !consent) {
    return NextResponse.json(
      { error: "Please complete all required fields and provide contact consent." },
      { status: 400 },
    );
  }

  if (!EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const airtableAccessToken = process.env.AIRTABLE_ACCESS_TOKEN?.trim();
  const airtableBaseId = process.env.AIRTABLE_BASE_ID?.trim();
  const airtableTableId = process.env.AIRTABLE_TABLE_ID?.trim();

  if (!airtableAccessToken || !airtableBaseId || !airtableTableId) {
    return NextResponse.json(
      {
        error:
          "Online form delivery is being connected. Please call 470-756-2689 or email admin.scalegrowth@gmail.com.",
        code: "FORM_CONFIGURATION_MISSING",
      },
      { status: 503 },
    );
  }

  if (
    airtableBaseId !== AIRTABLE_LEADS_DESTINATION.baseId ||
    airtableTableId !== AIRTABLE_LEADS_DESTINATION.tableId
  ) {
    console.error("Airtable lead destination mismatch", {
      baseIdMatches: airtableBaseId === AIRTABLE_LEADS_DESTINATION.baseId,
      tableIdMatches: airtableTableId === AIRTABLE_LEADS_DESTINATION.tableId,
    });
    return NextResponse.json(
      {
        error: "We could not send your message. Please call or email SCALE instead.",
        code: "FORM_DESTINATION_MISMATCH",
      },
      { status: 503 },
    );
  }

  const airtableBusinessType = mapBusinessType(businessType);
  const notes = [
    `Preferred language: ${preferredLanguage}`,
    businessType ? `Business type entered: ${businessType}` : "",
    "Contact consent received through workwithscale.com.",
  ]
    .filter(Boolean)
    .join("\n");
  const endpoint = `https://api.airtable.com/v0/${encodeURIComponent(airtableBaseId)}/${encodeURIComponent(airtableTableId)}`;

  try {
    const airtableResponse = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${airtableAccessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        records: [
          {
            fields: buildAirtableFields({
              fullName,
              businessName,
              email,
              phone,
              preferredContact: mapPreferredContact(preferredContact),
              businessType: airtableBusinessType,
              servicesNeeded,
              message,
              notes,
            }),
          },
        ],
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });

    if (!airtableResponse.ok) {
      const airtableError = (await airtableResponse.json().catch(() => null)) as
        | { error?: { type?: string } }
        | null;
      const errorType = airtableError?.error?.type || "Unknown Airtable error";
      const diagnosticCode = classifyAirtableFailure(airtableResponse.status, errorType);
      console.error("Airtable lead submission failed", {
        status: airtableResponse.status,
        errorType,
        diagnosticCode,
      });
      return NextResponse.json(
        {
          error: "We could not send your message. Please call or email SCALE instead.",
          code: diagnosticCode,
        },
        { status: 502 },
      );
    }
  } catch (error) {
    console.error("Airtable lead submission error", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json(
      {
        error: "We could not send your message. Please call or email SCALE instead.",
        code: "FORM_AIRTABLE_UNAVAILABLE",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
