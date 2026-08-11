# SCALE Growth Partners Website

Conversion-focused Next.js landing page for [SCALE Growth Partners](https://workwithscale.com), supporting owner-operated businesses locally and through remote-ready services.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Lead form and Airtable

The lead form posts to `POST /api/leads`. The route validates the submission server-side and creates a record in the Airtable `LEADS` table after the production variables are configured in Vercel.

```text
AIRTABLE_ACCESS_TOKEN=
AIRTABLE_BASE_ID=
AIRTABLE_TABLE_ID=
SCALE_NOTIFICATION_EMAIL=admin.scalegrowth@gmail.com
```

Never add real credentials to this repository. Add them in Vercel Project Settings → Environment Variables. `SCALE_NOTIFICATION_EMAIL` is reserved for the future notification workflow.

The website fields are mapped to the current Airtable CRM columns:

- `Full Name`
- `Business Name`
- `Email Address`
- `Phone Number`
- `Preferred Contact Method`
- `Business Type`
- `Lead Source` (`Website Form`)
- `Services Interested In`
- `Lead Message or Business Needs`
- `Pipeline Status` (`New Lead`)
- `Notes & Follow-up` (preferred language, original business type, and consent record)

The production route is locked to Airtable base `appiI0loeNXMzVhjw` and table
`tblhz9v0OR0Ij4AG4`. Records are written using Airtable's immutable field IDs so
renaming a visible column does not silently break website submissions.

## Deployment

The repository is connected to Vercel. A push to the configured production branch triggers a deployment. DNS remains managed through Namecheap.

Before launch, verify:

1. All Airtable environment variables exist in Vercel.
2. The Airtable field names and select options match the mappings above.
3. A test lead creates a record successfully.
4. Any notification automation reaches `admin.scalegrowth@gmail.com`.
5. The draft privacy policy has received appropriate legal review.
