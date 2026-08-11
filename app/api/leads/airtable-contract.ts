export const AIRTABLE_LEADS_DESTINATION = {
  baseId: "appiI0loeNXMzVhjw",
  tableId: "tblhz9v0OR0Ij4AG4",
} as const;

export const AIRTABLE_LEADS_HEADERS = [
  "Full Name",
  "Lead ID",
  "Date Received",
  "Business Name",
  "Email Address",
  "Phone Number",
  "Preferred Contact Method",
  "Business Type",
  "City",
  "Website",
  "Social Media Handle",
  "Lead Source",
  "Services Interested In",
  "Lead Message or Business Needs",
  "Estimated Budget",
  "Desired Start Time",
  "Pipeline Status",
  "Lead Priority",
  "Notes & Follow-up",
  "Next Action Suggestion (AI)",
  "Business Type Tags (AI)",
  "Contact Research (AI)",
  "Meeting Transcript or Notes",
  "Deadlines and Time-Sensitive Tasks",
] as const;

// Airtable field IDs remain stable if a column is renamed in the CRM.
export const AIRTABLE_LEADS_FIELD_IDS = {
  fullName: "fldouAm8eJdBkD264",
  businessName: "fldEpycV58F53u1N3",
  emailAddress: "fldhrszDmH39NwAd7",
  phoneNumber: "fldmW0qVM2dNiWcM0",
  preferredContactMethod: "fld4dMewsaT3f6AWr",
  businessType: "fldXE3c5iLvUGF4Rt",
  leadSource: "fldiCvlGtk6mIarTu",
  servicesInterestedIn: "fldFlwpMmI80hHKvl",
  leadMessage: "fldN7I7OHz9Xj9OX7",
  pipelineStatus: "fld8tfYVpPGm0jTy1",
  notes: "fld2EyPHqMsJIiDx5",
} as const;

type WebsiteLead = {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  preferredContact: string;
  businessType: string;
  servicesNeeded: string[];
  message: string;
  notes: string;
};

export function buildAirtableFields(lead: WebsiteLead) {
  const fields: Record<string, string | string[]> = {
    [AIRTABLE_LEADS_FIELD_IDS.fullName]: lead.fullName,
    [AIRTABLE_LEADS_FIELD_IDS.businessName]: lead.businessName,
    [AIRTABLE_LEADS_FIELD_IDS.emailAddress]: lead.email,
    [AIRTABLE_LEADS_FIELD_IDS.phoneNumber]: lead.phone,
    [AIRTABLE_LEADS_FIELD_IDS.preferredContactMethod]: lead.preferredContact,
    [AIRTABLE_LEADS_FIELD_IDS.leadSource]: "Website Form",
    [AIRTABLE_LEADS_FIELD_IDS.servicesInterestedIn]: lead.servicesNeeded,
    [AIRTABLE_LEADS_FIELD_IDS.pipelineStatus]: "New Lead",
    [AIRTABLE_LEADS_FIELD_IDS.notes]: lead.notes,
  };

  if (lead.businessType) fields[AIRTABLE_LEADS_FIELD_IDS.businessType] = lead.businessType;
  if (lead.message) fields[AIRTABLE_LEADS_FIELD_IDS.leadMessage] = lead.message;

  return fields;
}

export function classifyAirtableFailure(status: number, errorType = "") {
  if (status === 401 || status === 403) return "FORM_AIRTABLE_AUTH";
  if (status === 404) return "FORM_AIRTABLE_DESTINATION";
  if (status === 422 || errorType.includes("FIELD") || errorType.includes("VALUE")) {
    return "FORM_AIRTABLE_SCHEMA";
  }

  return "FORM_AIRTABLE_UPSTREAM";
}
