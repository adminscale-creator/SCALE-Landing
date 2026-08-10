import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy Draft | SCALE Growth Partners",
  description: "Draft privacy policy for the SCALE Growth Partners website, pending legal review.",
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
};

function BrandMark() {
  return (
    <span className="brand-lockup brand-lockup--light">
      <svg className="brand-mark" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="23" fill="#4779A8" />
        <path d="M8 27c7-9 19-15 34-12" fill="none" stroke="#79C4C8" strokeOpacity=".42" strokeWidth="4" />
        <path
          d="M15 13v22M15 13h21M15 22h16M15 31h11"
          fill="none"
          stroke="#FFFFFF"
          strokeLinecap="round"
          strokeWidth="5"
        />
        <circle cx="36" cy="13" r="3.5" fill="#D8B66F" />
      </svg>
      <span className="brand-word">SCALE<small>Growth Partners</small></span>
    </span>
  );
}

export default function PrivacyPage() {
  return (
    <main className="legal-page">
      <header className="legal-header">
        <div className="shell legal-header__inner">
          <Link href="/" aria-label="Return to SCALE Growth Partners home"><BrandMark /></Link>
          <Link href="/">Return to website</Link>
        </div>
      </header>

      <article className="legal-content">
        <p className="legal-kicker">Draft • Updated August 10, 2026</p>
        <h1>Privacy Policy</h1>
        <p className="legal-status">
          This is a working draft pending legal review and approval. It is provided for transparency and
          organizational planning and should not be treated as legal advice or final compliance documentation.
        </p>

        <p>
          SCALE Growth Partners respects the privacy of visitors to workwithscale.com. This draft explains the
          information the website may collect, why it may be used, and how visitors can contact SCALE with
          questions.
        </p>

        <h2>Information collected</h2>
        <p>When you submit the website contact form, SCALE may collect:</p>
        <ul>
          <li>Your full name, business name, phone number, and email address</li>
          <li>Your business type, preferred contact method, and preferred language</li>
          <li>The services or support you are interested in</li>
          <li>Any additional information you choose to include in your message</li>
          <li>Basic submission details such as the source page and date received</li>
        </ul>

        <h2>How information may be used</h2>
        <p>
          Information submitted through the website may be used to respond to an inquiry, understand a
          business&apos;s needs, provide requested information, organize follow-up, and improve SCALE&apos;s inquiry
          process. SCALE does not intend to sell contact-form information.
        </p>

        <h2>Service providers and lead management</h2>
        <p>
          SCALE may use trusted service providers to host the website and organize inquiries. The website is
          hosted through Vercel, and future contact-form submissions are intended to be stored in an Airtable
          lead-management system. Those providers process information according to their own terms and privacy
          practices.
        </p>

        <h2>Data retention and security</h2>
        <p>
          SCALE intends to retain inquiry information only as reasonably needed for business communication,
          recordkeeping, and follow-up. Reasonable administrative and technical safeguards may be used, but no
          website or storage system can guarantee absolute security.
        </p>

        <h2>Your choices</h2>
        <p>
          You may ask SCALE to correct or delete contact information you submitted, or ask not to receive further
          outreach, by emailing <a href="mailto:admin.scalegrowth@gmail.com">admin.scalegrowth@gmail.com</a>.
        </p>

        <h2>External links</h2>
        <p>
          This website may link to social media platforms or third-party services. SCALE is not responsible for
          the privacy practices or content of those external websites.
        </p>

        <h2>Policy updates</h2>
        <p>
          This draft may be revised as SCALE&apos;s website, tools, and business practices develop. A future approved
          version should display its effective date and any material updates.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about this draft may be directed to SCALE Growth Partners at
          {" "}<a href="mailto:admin.scalegrowth@gmail.com">admin.scalegrowth@gmail.com</a> or
          {" "}<a href="tel:4707562689">470-756-2689</a>.
        </p>
      </article>
    </main>
  );
}
