import Image from "next/image";
import Link from "next/link";
import LeadForm from "./components/lead-form";

const PHONE_DISPLAY = "470-756-2689";
const PHONE_HREF = "tel:4707562689";
const EMAIL = "admin.scalegrowth@gmail.com";

const challenges = [
  "Inconsistent social media",
  "Outdated photos, videos, or branding",
  "Not knowing what to post",
  "Limited time for marketing",
  "Difficulty reaching new customers",
  "Disorganized customer follow-up",
  "No reliable CRM or lead process",
  "Outdated websites or digital tools",
  "Unclear systems and workflows",
  "An inconsistent online image",
];

const serviceCategories = [
  {
    number: "01",
    title: "Social Media and Brand Presence",
    summary:
      "A clear, consistent presence that makes it easier for customers to recognize and understand your business.",
    items: [
      "Social media strategy",
      "Profile optimization",
      "Content planning and calendars",
      "Platform coordination",
      "Captions, messaging, and posting guidance",
      "English and Spanish content support",
      "Customer engagement support",
      "Consistent online visibility",
    ],
  },
  {
    number: "02",
    title: "Content and Creative Production",
    summary:
      "Professional visuals and practical creative support built to feel authentic to your brand.",
    items: [
      "Professional photography",
      "Short-form video, Reels, and TikToks",
      "UGC-style content concepts",
      "Video and photo editing",
      "Adobe Premiere Pro and CapCut workflows",
      "Graphics, flyers, and promotional creative",
      "Basic logo and visual-branding support",
    ],
  },
  {
    number: "03",
    title: "Marketing and Customer Outreach",
    summary:
      "Straightforward messaging and outreach systems that help your business stay visible and responsive.",
    items: [
      "Customer-focused messaging",
      "Lead follow-up systems",
      "Customer outreach workflows",
      "Local business visibility",
      "Promotional campaign support",
      "Social engagement systems",
      "Review and reputation-support guidance",
    ],
  },
  {
    number: "04",
    title: "Websites and Digital Presence",
    summary:
      "Conversion-focused digital foundations that make your business easier to find and contact.",
    items: [
      "Landing-page creation",
      "Website planning and setup",
      "Website content organization",
      "Conversion-focused contact pages",
      "Business email setup",
      "Domain and hosting guidance",
      "Basic SEO and digital brand consistency",
    ],
  },
  {
    number: "05",
    title: "CRM, Lead Management, and Business Systems",
    summary:
      "Organized tools for tracking inquiries, customer information, follow-up, and day-to-day work.",
    items: [
      "Airtable CRM setup",
      "Website form-to-CRM planning",
      "Lead tracking and contact-status organization",
      "Follow-up notes and reminders",
      "Workflow and file-storage systems",
      "Scheduling and client communication tools",
      "Internal dashboards and trackers",
    ],
  },
  {
    number: "06",
    title: "AI, Automation, and Analytics",
    summary:
      "Practical technology that saves time, supports better decisions, and stays understandable to the owner.",
    items: [
      "AI tool integration",
      "AI-assisted content workflows",
      "Reusable prompt systems",
      "Content-production automation",
      "Business workflow automation",
      "Marketing analytics and reporting",
      "Lead, outreach, and process tracking",
    ],
  },
  {
    number: "07",
    title: "Business Organization and Operations",
    summary:
      "Clear documentation and practical systems that make the business easier to run and improve.",
    items: [
      "Standard operating procedures",
      "Business process documentation",
      "Project, task, and team organization",
      "Budgeting-tool guidance",
      "Administrative workflows",
      "Operational checklists",
      "Business setup and LLC preparation support",
    ],
  },
];

const steps = [
  {
    number: "01",
    title: "Understand",
    copy: "We learn about your business, goals, customers, current systems, and challenges.",
  },
  {
    number: "02",
    title: "Create",
    copy: "We develop content, systems, messaging, and tools that represent your business.",
  },
  {
    number: "03",
    title: "Grow",
    copy: "We help improve consistency, visibility, organization, and customer-outreach opportunities.",
  },
];

const trustPoints = [
  "Personal communication",
  "Strategy built around your business",
  "Professional content",
  "Practical systems",
  "Clear next steps",
  "Bilingual support available",
  "Hands-on support",
  "One connected growth partner",
];

function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <span className={`brand-lockup${light ? " brand-lockup--light" : ""}`}>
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
      <span className="brand-word">
        SCALE
        <small>Growth Partners</small>
      </span>
    </span>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8.5 3.5 11 8 8.6 10a15.4 15.4 0 0 0 5.4 5.4l2-2.4 4.5 2.5-.8 4a2 2 0 0 1-2 1.5C9.5 20.4 3.6 14.5 3 6.3a2 2 0 0 1 1.5-2Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3.5 6.5h17v11h-17zM4 7l8 6 8-6" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.8 12h16.4M12 3.5c2.3 2.4 3.5 5.2 3.5 8.5S14.3 18.1 12 20.5M12 3.5C9.7 5.9 8.5 8.7 8.5 12s1.2 6.1 3.5 8.5" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3v12M7.5 10.5 12 15l4.5-4.5M4 20h16" />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <div className="shell nav-wrap">
          <a className="logo-link" href="#top" aria-label="SCALE Growth Partners home">
            <BrandMark light />
          </a>
          <nav className="nav-links" aria-label="Primary navigation">
            <a href="#services">Services</a>
            <a href="#process">How It Works</a>
            <a href="#founder">Founder Offer</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="header-call" href={PHONE_HREF}>
            <PhoneIcon />
            <span>{PHONE_DISPLAY}</span>
          </a>
          <details className="mobile-nav">
            <summary aria-label="Open navigation"><span /><span /></summary>
            <nav aria-label="Mobile navigation">
              <a href="#services">Services</a>
              <a href="#process">How It Works</a>
              <a href="#founder">Founder Offer</a>
              <a href="#contact">Contact</a>
              <a href={PHONE_HREF}>Call {PHONE_DISPLAY}</a>
            </nav>
          </details>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-glow" aria-hidden="true" />
        <div className="shell hero-grid">
          <div className="hero-copy reveal">
            <p className="eyebrow eyebrow--light">Small-business support, locally and remotely</p>
            <h1>
              Turn Your Business Into a Brand <span>People Remember.</span>
            </h1>
            <p className="hero-lede">
              SCALE helps local businesses create better content, strengthen their online presence, and create
              more opportunities to connect with customers.
            </p>
            <div className="bilingual-pill">
              <GlobeIcon />
              <span>Bilingual support available</span>
              <strong>English / Español</strong>
            </div>
            <div className="hero-actions">
              <a className="button button--copper" href="#contact">
                Let&apos;s Talk About Your Business <ArrowIcon />
              </a>
              <a className="button button--ghost" href={PHONE_HREF}>
                <PhoneIcon /> Call SCALE Today
              </a>
            </div>
            <a className="hero-phone" href={PHONE_HREF} aria-label={`Call SCALE at ${PHONE_DISPLAY}`}>
              <span>Call or text</span>
              <strong>{PHONE_DISPLAY}</strong>
            </a>
          </div>

          <div className="hero-visual reveal reveal--delay">
            <div className="hero-image-wrap">
              <Image
                src="/scale-workspace-editorial-v2.webp"
                alt="A naturally lit creative workspace with a camera, laptop, phone, and planning notebook"
                width={1536}
                height={864}
                priority
                sizes="(max-width: 800px) 92vw, 46vw"
              />
            </div>
          </div>
        </div>
        <div className="hero-marquee" aria-label="Selected SCALE services">
          <div className="marquee-track">
            <span>Content creation</span><i />
            <span>Customer outreach</span><i />
            <span>Websites</span><i />
            <span>CRM systems</span><i />
            <span>AI workflows</span><i />
            <span>Business operations</span><i />
            <span>English &amp; Spanish support</span><i />
            <span>Content creation</span><i />
            <span>Customer outreach</span><i />
            <span>Websites</span><i />
            <span>CRM systems</span><i />
            <span>AI workflows</span><i />
            <span>Business operations</span><i />
            <span>English &amp; Spanish support</span><i />
          </div>
        </div>
      </section>

      <section className="problem section" aria-labelledby="problem-heading">
        <div className="shell">
          <div className="section-intro two-col-intro">
            <div>
              <p className="eyebrow">The gap customers can see</p>
              <h2 id="problem-heading">
                Your Business May Be Great. <span>Your Systems and Online Presence Should Show It.</span>
              </h2>
            </div>
            <p>
              Running a business already demands your attention. Marketing, follow-up, and internal systems
              can easily become disconnected—even when the work you deliver is excellent.
            </p>
          </div>
          <div className="challenge-grid">
            {challenges.map((challenge, index) => (
              <article className="challenge-card" key={challenge}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{challenge}</h3>
              </article>
            ))}
          </div>
          <p className="problem-note">
            The problem usually is not the quality of your business. It is making that quality visible,
            organized, and easier for customers to act on.
          </p>
        </div>
      </section>

      <section className="services section" id="services" aria-labelledby="services-heading">
        <div className="shell">
          <div className="section-intro services-intro">
            <div>
              <p className="eyebrow eyebrow--light">One practical growth partner</p>
              <h2 id="services-heading">Practical Growth Support Built Around Your Business.</h2>
            </div>
            <div>
              <p>
                SCALE creates professional, useful, authentic content that looks and feels like the client&apos;s
                actual business.
              </p>
              <a className="text-link text-link--light" href="#contact">
                Start with your priorities <ArrowIcon />
              </a>
            </div>
          </div>

          <div className="service-list">
            {serviceCategories.map((service) => (
              <details className="service-card" key={service.title}>
                <summary>
                  <span className="service-number">{service.number}</span>
                  <span className="service-title-wrap">
                    <strong>{service.title}</strong>
                    <small>{service.summary}</small>
                  </span>
                  <span className="service-toggle" aria-hidden="true">+</span>
                </summary>
                <div className="service-details">
                  <ul>
                    {service.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <a href="#contact">Talk with SCALE about this <ArrowIcon /></a>
                </div>
              </details>
            ))}
          </div>

          <div className="advisory-note">
            <span>Important note</span>
            <p>
              For business, legal, financial, or tax-related needs, SCALE provides organizational guidance and
              preparation support—not legal, tax, or financial advice.
            </p>
          </div>
        </div>
      </section>

      <section className="process section" id="process" aria-labelledby="process-heading">
        <div className="shell">
          <div className="process-heading">
            <div>
              <p className="eyebrow">Simple by design</p>
              <h2 id="process-heading">A clear path from scattered ideas to focused action.</h2>
            </div>
            <p>
              We begin with the business in front of us, prioritize what matters, and build support around the
              realities of running it.
            </p>
          </div>
          <div className="steps-grid">
            {steps.map((step, index) => (
              <article className="step-card" key={step.title}>
                <span className="step-number">{step.number}</span>
                <div className="step-line"><span />{index < steps.length - 1 ? <i /> : null}</div>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="founder section" id="founder" aria-labelledby="founder-heading">
        <div className="shell">
          <div className="founder-card">
            <div className="founder-badge">Limited founding partnerships</div>
            <div className="founder-copy">
              <p className="eyebrow eyebrow--light">A hands-on first chapter</p>
              <h2 id="founder-heading">Founding Client Opportunity</h2>
              <p>
                SCALE is currently accepting a limited number of founding businesses for hands-on marketing
                partnerships. Founding clients receive personalized attention, focused content support, and the
                opportunity to help shape how SCALE serves local businesses.
              </p>
              <a className="button button--ivory" href="#contact">
                Ask About the Founder Offer <ArrowIcon />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="trust section" aria-labelledby="trust-heading">
        <div className="shell trust-grid">
          <div className="trust-copy">
            <p className="eyebrow">Clear. Capable. Human.</p>
            <h2 id="trust-heading">A connected partner, not an agency maze.</h2>
            <p>
              SCALE is designed for small businesses that want a reliable creative and marketing partner—not
              complicated jargon or one-size-fits-all campaigns.
            </p>
            <a href="#contact" className="text-link">
              See what support could look like <ArrowIcon />
            </a>
            <div className="trust-language">
              <GlobeIcon />
              <span><strong>English / Español</strong>Bilingual support is available for client communication and content.</span>
            </div>
          </div>
          <div className="trust-list">
            {trustPoints.map((point, index) => (
              <div key={point}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{point}</strong>
                <i />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact section" id="contact" aria-labelledby="contact-heading">
        <div className="shell contact-grid">
          <div className="contact-copy">
            <p className="eyebrow eyebrow--light">Start the conversation</p>
            <h2 id="contact-heading">Let&apos;s See What SCALE Can Do for Your Business.</h2>
            <p>
              Tell us a little about your business and what you want to improve. We&apos;ll reach out to start the
              conversation.
            </p>
            <div className="contact-direct">
              <a href={PHONE_HREF}>
                <span className="contact-icon"><PhoneIcon /></span>
                <span><small>Call SCALE today</small><strong>{PHONE_DISPLAY}</strong></span>
              </a>
              <a href={`mailto:${EMAIL}`}>
                <span className="contact-icon"><MailIcon /></span>
                <span><small>Email SCALE</small><strong>{EMAIL}</strong></span>
              </a>
            </div>
            <p className="service-area">
              Supporting local businesses with strategy, creative, website, CRM, and systems services available remotely.
            </p>
            <p className="language-support">English / Español — choose the language you are most comfortable using.</p>
          </div>
          <LeadForm />
        </div>
      </section>

      <section className="brand-assets-teaser" aria-labelledby="brand-assets-heading">
        <div className="shell brand-assets-teaser__inner">
          <div>
            <p className="eyebrow">Official brand library</p>
            <h2 id="brand-assets-heading">Logos and Colors, Ready to Download.</h2>
            <p>
              Access the approved SCALE logo variations, social profile mark, expanded color palette, and
              reusable website color tokens.
            </p>
          </div>
          <Link className="button button--navy" href="/brand-assets">
            <DownloadIcon /> View Brand Assets
          </Link>
        </div>
      </section>

      <section className="final-cta" aria-labelledby="final-heading">
        <div className="shell final-cta__inner">
          <p className="eyebrow">Your next chapter can start here</p>
          <h2 id="final-heading">Your Business Has a Story. Let&apos;s Help More People See It.</h2>
          <div>
            <a className="button button--navy" href={PHONE_HREF}><PhoneIcon /> Call {PHONE_DISPLAY}</a>
            <a className="button button--outline" href="#contact">Send Us a Message <ArrowIcon /></a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="shell footer-top">
          <div className="footer-brand">
            <BrandMark light />
            <p>
              Practical growth, content, technology, and operations support for owner-operated businesses—locally
              and remotely.
            </p>
          </div>
          <div>
            <p className="footer-label">Explore</p>
            <a href="#services">Services</a>
            <a href="#process">How it works</a>
            <a href="#founder">Founder offer</a>
            <a href="#contact">Contact</a>
            <Link href="/brand-assets">Brand assets</Link>
          </div>
          <div>
            <p className="footer-label">Contact</p>
            <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <span>Local support • Remote services available</span>
          </div>
          <div>
            <p className="footer-label">Follow</p>
            <a href="https://www.instagram.com/workwithscale/" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.facebook.com/profile.php?id=61592872193348" target="_blank" rel="noreferrer">Facebook</a>
            <a href="https://www.tiktok.com/@workwithscale" target="_blank" rel="noreferrer">TikTok</a>
          </div>
        </div>
        <div className="shell footer-bottom">
          <p>© {new Date().getFullYear()} SCALE Growth Partners. All rights reserved.</p>
          <div>
            <Link href="/brand-assets">Brand Assets</Link>
            <Link href="/privacy">Privacy Policy</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
