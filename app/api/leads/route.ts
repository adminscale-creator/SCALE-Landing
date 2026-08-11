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
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SERVICE_MAPPING: Record<string, string[]> = {
  "Social media and brand presence": ["Social Media Strategy", "Branding"],
  "Content and creative production": ["Content Creation"],
  "Marketing and customer outreach": ["Customer Outreach"],
  "Websites and digital presence": ["Website or Landing Page"],
  "CRM, lead management, and systems": ["CRM Setup"],
  "AI, automation, and analytics": ["Business Automation"],
  "Business organization and operations": ["Business Setup Support"],
  "Not sure yet": ["Not Sure Yet"],
};

const AIRTABLE_SERVICE_OPTIONS = new Set(Object.values(SERVICE_MAPPING).flat());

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

function mapServices(services: string[]) {
  return [
    ...new Set(
      services.flatMap((service) => {
        if (SERVICE_MAPPING[service]) {
          return SERVICE_MAPPING[service];
        }

        return AIRTABLE_SERVICE_OPTIONS.has(service) ? [service] : [];
      }),
    ),
  ];
}

function mapPreferredContact(value: string) {
  const contactMethods: Record<string, string> = {
    "phone call": "Phone Call",
    "text message": "Text Message",
    email: "Email",
  };

  return contactMethods[value.toLowerCase()] || "Phone Call";
}

function mapBusinessType(value: string) {
  const normalized = value.toLowerCase();

  if (!normalized) return "";
  if (normalized.includes("barber")) return "Barbershop";
  if (normalized.includes("salon")) return "Salon";
  if (normalized.includes("restaurant") || normalized.includes("cafe") || normalized.includes("food")) {
    return "Restaurant";
  }
  if (normalized.includes("gym") || normalized.includes("fitness")) return "Gym/Fitness";
  if (normalized.includes("retail") || normalized.includes("store")) return "Retail";
  if (normalized.includes("home service") || normalized.includes("contractor")) return "Home Service";
  if (normalized.includes("professional service") || normalized.includes("consult")) {
    return "Professional Service";
  }
  if (normalized.includes("nonprofit") || normalized.includes("non-profit")) return "Nonprofit";

  return "Other";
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

  const airtableAccessToken = process.env.AIRTABLE_ACCESS_TOKEN;
  const airtableBaseId = process.env.AIRTABLE_BASE_ID;
  const airtableTableId = process.env.AIRTABLE_TABLE_ID;

  if (!airtableAccessToken || !airtableBaseId || !airtableTableId) {
    return NextResponse.json(
      {
        error:
          "Online form delivery is being connected. Please call 470-756-2689 or email admin.scalegrowth@gmail.com.",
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
            fields: {
              "Full Name": fullName,
              "Business Name": businessName,
              "Email Address": email,
              "Phone Number": phone,
              "Preferred Contact Method": mapPreferredContact(preferredContact),
              ...(airtableBusinessType ? { "Business Type": airtableBusinessType } : {}),
              "Lead Source": "Website Form",
              "Services Interested In": servicesNeeded,
              ...(message ? { "Lead Message or Business Needs": message } : {}),
              "Pipeline Status": "New Lead",
              "Notes & Follow-up": notes,
            },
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
      console.error(
        "Airtable lead submission failed",
        airtableResponse.status,
        airtableError?.error?.type || "Unknown Airtable error",
      );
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
