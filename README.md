# SCALE Growth Partners Website

Conversion-focused Next.js landing page for [SCALE Growth Partners](https://workwithscale.com), supporting owner-operated businesses locally and through remote-ready services.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Lead form and Airtable

The lead form posts to `POST /api/leads`. The route validates the submission server-side and is ready to create an Airtable record after the production variables are configured in Vercel.

```text
AIRTABLE_API_KEY=
AIRTABLE_BASE_ID=
AIRTABLE_TABLE_NAME=
SCALE_NOTIFICATION_EMAIL=admin.scalegrowth@gmail.com
```

Never add real credentials to this repository. Add them in Vercel Project Settings → Environment Variables. `SCALE_NOTIFICATION_EMAIL` is reserved for the future notification workflow.

The Airtable table should include fields matching these API keys:

- `fullName`
- `businessName`
- `phone`
- `email`
- `businessType`
- `preferredContact`
- `preferredLanguage`
- `servicesNeeded`
- `message`
- `consent`
- `source`
- `submittedAt`
- `leadStatus`
- `internalNotes`
- `nextFollowUpDate` (managed in Airtable)

An `assignedTeamMember` field can also be added in Airtable for future internal ownership.

## Deployment

The repository is connected to Vercel. A push to the configured production branch triggers a deployment. DNS remains managed through Namecheap.

Before launch, verify:

1. All Airtable environment variables exist in Vercel.
2. The Airtable field names match the keys above.
3. A test lead creates a record successfully.
4. Any notification automation reaches `admin.scalegrowth@gmail.com`.
5. The draft privacy policy has received appropriate legal review.
