# SCALE Website

Lead-generation landing page for SCALE Growth Partners, built with Next.js.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. Import the repository into Vercel.
3. Keep the detected framework as **Next.js**.
4. Add the environment variables below.
5. Deploy.

## Contact-form environment variables

```text
RESEND_API_KEY=
SCALE_CONTACT_EMAIL=
SCALE_FROM_EMAIL=SCALE Website <hello@workwithscale.com>
```

The form intentionally returns a setup message until `RESEND_API_KEY` and
`SCALE_CONTACT_EMAIL` are configured. Verify the sending domain in Resend
before using a `workwithscale.com` sender.

## Business placeholders

Before launch, replace these constants at the top of `app/page.tsx`:

```ts
const PHONE_DISPLAY = "[INSERT PHONE NUMBER]";
const PHONE_HREF = "";
const EMAIL_DISPLAY = "[INSERT SCALE EMAIL]";
```

Add real social links in the footer when they are available.
