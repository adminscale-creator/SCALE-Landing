import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import {
  AIRTABLE_LEADS_DESTINATION,
  AIRTABLE_LEADS_FIELD_IDS,
  AIRTABLE_LEADS_HEADERS,
  buildAirtableFields,
  classifyAirtableFailure,
} from "../app/api/leads/airtable-contract.ts";
import {
  PREFERRED_CONTACT_OPTIONS,
  SERVICE_OPTIONS,
  mapBusinessType,
  mapPreferredContact,
  mapServices,
} from "../app/lib/lead-options.ts";

const CSV_HEADERS = readFileSync(new URL("./fixtures/leads-grid-headers.csv", import.meta.url), "utf8")
  .trim()
  .split(",");

test("the committed Airtable contract matches the uploaded 24-column CSV", () => {
  assert.deepEqual([...AIRTABLE_LEADS_HEADERS], CSV_HEADERS);
  assert.deepEqual(AIRTABLE_LEADS_DESTINATION, {
    baseId: "appiI0loeNXMzVhjw",
    tableId: "tblhz9v0OR0Ij4AG4",
  });
});

test("every website service and contact option maps to an allowed Airtable choice", () => {
  for (const option of SERVICE_OPTIONS) {
    assert.deepEqual(mapServices([option.label]), [...option.airtableValues]);
  }

  for (const option of PREFERRED_CONTACT_OPTIONS) {
    assert.equal(mapPreferredContact(option.formValue), option.airtableValue);
  }
});

test("the website payload is written with the exact Airtable field IDs", () => {
  const fields = buildAirtableFields({
    fullName: "SCALE Form Test",
    businessName: "SCALE",
    email: "form-test@workwithscale.com",
    phone: "470-756-2689",
    preferredContact: mapPreferredContact("Text message"),
    businessType: mapBusinessType("Barbershop"),
    servicesNeeded: mapServices(["Social media and brand presence"]),
    message: "Contract verification",
    notes: "Consent recorded",
  });

  assert.deepEqual(fields, {
    [AIRTABLE_LEADS_FIELD_IDS.fullName]: "SCALE Form Test",
    [AIRTABLE_LEADS_FIELD_IDS.businessName]: "SCALE",
    [AIRTABLE_LEADS_FIELD_IDS.emailAddress]: "form-test@workwithscale.com",
    [AIRTABLE_LEADS_FIELD_IDS.phoneNumber]: "470-756-2689",
    [AIRTABLE_LEADS_FIELD_IDS.preferredContactMethod]: "Text Message",
    [AIRTABLE_LEADS_FIELD_IDS.businessType]: "Barbershop",
    [AIRTABLE_LEADS_FIELD_IDS.leadSource]: "Website Form",
    [AIRTABLE_LEADS_FIELD_IDS.servicesInterestedIn]: ["Social Media Strategy", "Branding"],
    [AIRTABLE_LEADS_FIELD_IDS.leadMessage]: "Contract verification",
    [AIRTABLE_LEADS_FIELD_IDS.pipelineStatus]: "New Lead",
    [AIRTABLE_LEADS_FIELD_IDS.notes]: "Consent recorded",
  });
});

test("Airtable failures receive safe, actionable diagnostic codes", () => {
  assert.equal(classifyAirtableFailure(401), "FORM_AIRTABLE_AUTH");
  assert.equal(classifyAirtableFailure(403), "FORM_AIRTABLE_AUTH");
  assert.equal(classifyAirtableFailure(404), "FORM_AIRTABLE_DESTINATION");
  assert.equal(classifyAirtableFailure(422, "INVALID_MULTIPLE_CHOICE_OPTIONS"), "FORM_AIRTABLE_SCHEMA");
  assert.equal(classifyAirtableFailure(500), "FORM_AIRTABLE_UPSTREAM");
});
