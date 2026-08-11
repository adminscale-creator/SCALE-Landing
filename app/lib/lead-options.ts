export const SERVICE_OPTIONS = [
  {
    label: "Social media and brand presence",
    airtableValues: ["Social Media Strategy", "Branding"],
  },
  {
    label: "Content and creative production",
    airtableValues: ["Content Creation"],
  },
  {
    label: "Marketing and customer outreach",
    airtableValues: ["Customer Outreach"],
  },
  {
    label: "Websites and digital presence",
    airtableValues: ["Website or Landing Page"],
  },
  {
    label: "CRM, lead management, and systems",
    airtableValues: ["CRM Setup"],
  },
  {
    label: "AI, automation, and analytics",
    airtableValues: ["Business Automation"],
  },
  {
    label: "Business organization and operations",
    airtableValues: ["Business Setup Support"],
  },
  {
    label: "Not sure yet",
    airtableValues: ["Not Sure Yet"],
  },
] as const;

export const PREFERRED_CONTACT_OPTIONS = [
  { formValue: "Phone call", airtableValue: "Phone Call" },
  { formValue: "Text message", airtableValue: "Text Message" },
  { formValue: "Email", airtableValue: "Email" },
] as const;

const SERVICE_MAPPING = new Map<string, readonly string[]>(
  SERVICE_OPTIONS.map((option) => [option.label, option.airtableValues]),
);

const AIRTABLE_SERVICE_OPTIONS = new Set<string>(
  SERVICE_OPTIONS.flatMap((option) => option.airtableValues),
);

const CONTACT_MAPPING = new Map<string, string>(
  PREFERRED_CONTACT_OPTIONS.map((option) => [option.formValue.toLowerCase(), option.airtableValue]),
);

export function mapServices(services: string[]) {
  return [
    ...new Set(
      services.flatMap((service) => {
        const mapped = SERVICE_MAPPING.get(service);
        if (mapped) return mapped;

        return AIRTABLE_SERVICE_OPTIONS.has(service) ? [service] : [];
      }),
    ),
  ];
}

export function mapPreferredContact(value: string) {
  return CONTACT_MAPPING.get(value.toLowerCase()) || "Phone Call";
}

export function mapBusinessType(value: string) {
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
