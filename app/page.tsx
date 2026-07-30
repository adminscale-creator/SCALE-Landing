"use client";

import { FormEvent, useState } from "react";

const PHONE_DISPLAY = "[INSERT PHONE NUMBER]";
const PHONE_HREF = "";
const EMAIL_DISPLAY = "[INSERT SCALE EMAIL]";

const challenges = [
  "Inconsistent social media",
  "Outdated photos and videos",
  "Not knowing what to post",
  "Limited time for marketing",
  "Difficulty reaching new customers",
  "An unclear online image",
];

const services = [
  {
    number: "01",
    title: "Social content",
    copy: "Platform-ready posts designed around what makes your business worth choosing.",
  },
  {
    number: "02",
    title: "Short-form video",
    copy: "Natural, attention-holding videos that help customers see the people behind the business.",
  },
  {
    number: "03",
    title: "Photo + visual branding",
    copy: "Professional imagery that makes every profile, post, and promotion feel consistent.",
  },
  {
    number: "04",
    title: "Editing + creative",
    copy: "Polished edits, captions, graphics, and practical creative support without the agency runaround.",
  },
  {
    number: "05",
    title: "Content planning",
    copy: "A clear plan for what to say, when to share it, and how each piece supports your goals.",
  },
  {
    number: "06",
    title: "Customer messaging",
    copy: "Straightforward words that make your value easier to understand and easier to act on.",
  },
  {
    number: "07",
    title: "Consistent visibility",
    copy: "Hands-on support that keeps your business showing up with purpose.",
  },
];

const steps = [
  {
    number: "01",
    title: "Understand",
    copy: "We learn about your business, goals, customers, and current challenges.",
  },
  {
    number: "02",
    title: "Create",
    copy: "We develop useful, professional content that represents your business.",
  },
  {
    number: "03",
    title: "Grow",
    copy: "We help you build consistency, improve visibility, and create more opportunities for customer outreach.",
  },
];

const trustPoints = [
  "Personal communication",
  "Strategy built around your business",
  "Professional content",
  "Clear next steps",
  "Focused support for local businesses",
];

function ScaleMark({ light = false }: { light?: boolean }) {
  return (
    <span className={`brand-lockup${light ? " brand-lockup--light" : ""}`}>
      <svg
        className="brand-mark"
        viewBox="0 0 48 48"
        role="img"
        aria-label="SCALE"
      >
        <rect width="48" height="48" rx="12" fill="#1F6F5F" />
        <path
          d="M15 13v22M15 13h21M15 22h16M15 31h11"
          fill="none"
          stroke="#F5F1E8"
          strokeLinecap="round"
          strokeWidth="5"
        />
        <circle cx="36" cy="13" r="3.5" fill="#D9824D" />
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

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle",
  );
  const [errorMessage, setErrorMessage] = useState("");

  const callHref = PHONE_HREF ? `tel:${PHONE_HREF}` : "#contact";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(data.error || "We could not send your message.");
      }

      form.reset();
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    }
  }

  return (
    <main>
      <header className="site-header">
        <div className="shell nav-wrap">
          <a className="logo-link" href="#top" aria-label="SCALE home">
            <ScaleMark />
          </a>
          <nav
            className={`nav-links${menuOpen ? " nav-links--open" : ""}`}
            aria-label="Primary navigation"
          >
            <a href="#services" onClick={() => setMenuOpen(false)}>
              What we do
            </a>
            <a href="#process" onClick={() => setMenuOpen(false)}>
              How it works
            </a>
            <a href="#founder" onClick={() => setMenuOpen(false)}>
              Founder offer
            </a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>
              Contact
            </a>
          </nav>
          <a className="header-call" href={callHref}>
            <PhoneIcon />
            Call SCALE
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((current) => !current)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-glow" />
        <div className="shell hero-grid">
          <div className="hero-copy reveal">
            <p className="eyebrow eyebrow--light">
              Content that earns attention. Support that feels personal.
            </p>
            <h1>
              Turn Your Business Into a Brand{" "}
              <span>People Remember.</span>
            </h1>
            <p className="hero-lede">
              SCALE helps local businesses create better content, build a
              stronger online presence, and turn attention into real
              conversations with potential customers.
            </p>
            <div className="hero-actions">
              <a className="button button--copper" href="#contact">
                Let&apos;s Talk About Your Business
                <ArrowIcon />
              </a>
              <a className="button button--ghost" href={callHref}>
                <PhoneIcon />
                Call SCALE Today
              </a>
            </div>
            <div className="hero-proof">
              <div className="proof-line" />
              <p>
                Built for barbershops, salons, restaurants, gyms, and
                owner-operated local businesses.
              </p>
            </div>
          </div>

          <div className="hero-visual reveal reveal--delay">
            <div className="hero-image-wrap">
              <img
                src="/scale-local-business-hero.webp"
                alt="A local business owner collaborating with a content creator"
                width="1536"
                height="865"
                fetchPriority="high"
              />
              <div className="image-shade" />
              <div className="image-tag">
                <span>Hands-on partnership</span>
                <strong>Content that feels like your business.</strong>
              </div>
            </div>
            <div className="content-card">
              <div className="content-card__top">
                <span>Content plan</span>
                <span className="status-dot">In motion</span>
              </div>
              <div className="content-card__bars">
                <i />
                <i />
                <i />
              </div>
              <div className="content-card__footer">
                <span>Capture</span>
                <span>Edit</span>
                <span>Share</span>
              </div>
            </div>
            <div className="copper-orbit" aria-hidden="true" />
          </div>
        </div>
        <div className="hero-marquee" aria-label="SCALE services">
          <div className="marquee-track">
            <span>Social media strategy</span><i />
            <span>Short-form video</span><i />
            <span>Photography</span><i />
            <span>Content planning</span><i />
            <span>Customer outreach</span><i />
            <span>Social media strategy</span><i />
            <span>Short-form video</span><i />
            <span>Photography</span><i />
          </div>
        </div>
      </section>

      <section className="problem section">
        <div className="shell">
          <div className="section-intro two-col-intro">
            <div>
              <p className="eyebrow">The gap customers can see</p>
              <h2>
                Your Business May Be Great.{" "}
                <span className="text-evergreen">
                  Your Online Presence Should Show It.
                </span>
              </h2>
            </div>
            <p>
              Running a business already takes everything you have. Marketing
              often becomes the thing you know matters, but never quite have
              enough time, content, or clarity to do consistently.
            </p>
          </div>
          <div className="challenge-grid">
            {challenges.map((challenge, index) => (
              <article className="challenge-card" key={challenge}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{challenge}</h3>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14M14 7l5 5-5 5" />
                </svg>
              </article>
            ))}
          </div>
          <p className="problem-note">
            The issue usually isn&apos;t the quality of your business. It&apos;s
            making that quality visible to the people already looking for it.
          </p>
        </div>
      </section>

      <section className="services section" id="services">
        <div className="shell">
          <div className="section-intro services-intro">
            <div>
              <p className="eyebrow eyebrow--light">The SCALE solution</p>
              <h2>Practical Marketing Support Built Around Your Business.</h2>
            </div>
            <p>
              No one-size-fits-all content calendar. SCALE works beside you to
              make useful, professional content that still sounds, looks, and
              feels like your brand.
            </p>
          </div>
          <div className="services-grid">
            {services.map((service, index) => (
              <article
                className={`service-card${
                  index === 1 || index === 5 ? " service-card--accent" : ""
                }`}
                key={service.title}
              >
                <div className="service-card__top">
                  <span>{service.number}</span>
                  <span className="service-plus">+</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
              </article>
            ))}
            <article className="service-card service-card--cta">
              <p className="eyebrow">Not sure where to begin?</p>
              <h3>Start with a real conversation.</h3>
              <a href="#contact">
                Tell us what&apos;s not working <ArrowIcon />
              </a>
            </article>
          </div>
        </div>
      </section>

      <section className="process section" id="process">
        <div className="shell">
          <div className="process-heading">
            <div>
              <p className="eyebrow">Simple by design</p>
              <h2>From first conversation to consistent presence.</h2>
            </div>
            <p>
              Clear next steps, focused execution, and a process built to fit
              the realities of a busy local business.
            </p>
          </div>
          <div className="steps-grid">
            {steps.map((step, index) => (
              <article className="step-card" key={step.title}>
                <div className="step-number">{step.number}</div>
                <div className="step-line">
                  <span />
                  {index < steps.length - 1 && <i />}
                </div>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="founder section" id="founder">
        <div className="shell">
          <div className="founder-card">
            <div className="founder-badge">Limited founding partnerships</div>
            <div className="founder-copy">
              <p className="eyebrow eyebrow--light">A hands-on first chapter</p>
              <h2>Founding Client Opportunity</h2>
              <p>
                SCALE is currently working with a limited number of founding
                businesses to develop hands-on marketing partnerships.
                Founding clients receive personalized attention, focused
                content support, and the opportunity to help shape how SCALE
                serves local businesses.
              </p>
              <a className="button button--ivory" href="#contact">
                Ask About the Founder Offer
                <ArrowIcon />
              </a>
            </div>
            <div className="founder-graphic" aria-hidden="true">
              <span className="growth-bar growth-bar--one" />
              <span className="growth-bar growth-bar--two" />
              <span className="growth-bar growth-bar--three" />
              <i />
            </div>
          </div>
        </div>
      </section>

      <section className="trust section">
        <div className="shell trust-grid">
          <div className="trust-copy">
            <p className="eyebrow">A creative partner, not a black box</p>
            <h2>Personal by design. Strategic where it counts.</h2>
            <p>
              SCALE is built for business owners who want a reliable creative
              and marketing partner—not complicated jargon, handoffs between
              departments, or campaigns copied from someone else.
            </p>
            <a href="#contact" className="text-link">
              See what support could look like
              <ArrowIcon />
            </a>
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

      <section className="contact section" id="contact">
        <div className="shell contact-grid">
          <div className="contact-copy">
            <p className="eyebrow eyebrow--light">Start the conversation</p>
            <h2>Let&apos;s See What SCALE Can Do for Your Business.</h2>
            <p>
              Tell us a little about your business and what you want to
              improve. We&apos;ll reach out to start the conversation.
            </p>
            <div className="contact-direct">
              <p>Prefer to talk?</p>
              <a href={callHref}>
                <span className="contact-icon"><PhoneIcon /></span>
                <span>
                  <small>Call SCALE today</small>
                  <strong>{PHONE_DISPLAY}</strong>
                </span>
              </a>
            </div>
            <div className="contact-principles">
              <span>No pressure.</span>
              <span>No hard sell.</span>
              <span>Just a useful first conversation.</span>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-heading">
              <span>Tell us about your business</span>
              <span>All fields marked * are required</span>
            </div>
            <div className="form-grid">
              <label>
                Full name *
                <input name="fullName" type="text" autoComplete="name" required />
              </label>
              <label>
                Business name *
                <input name="businessName" type="text" required />
              </label>
              <label>
                Phone number *
                <input
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                />
              </label>
              <label>
                Email address *
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                />
              </label>
              <label>
                Business type
                <select name="businessType" defaultValue="">
                  <option value="" disabled>
                    Select your business type
                  </option>
                  <option>Barbershop</option>
                  <option>Salon or beauty</option>
                  <option>Restaurant or food service</option>
                  <option>Gym or fitness</option>
                  <option>Home or local service</option>
                  <option>Other owner-operated business</option>
                </select>
              </label>
              <label>
                Preferred contact method
                <select name="preferredContact" defaultValue="Phone call">
                  <option>Phone call</option>
                  <option>Text message</option>
                  <option>Email</option>
                </select>
              </label>
              <label className="form-full">
                What would you like help with? *
                <select name="helpWith" defaultValue="" required>
                  <option value="" disabled>
                    Choose the closest fit
                  </option>
                  <option>Social media content</option>
                  <option>Short-form video</option>
                  <option>Photography and visual branding</option>
                  <option>Video editing</option>
                  <option>Content planning</option>
                  <option>Customer messaging and outreach</option>
                  <option>I&apos;m not sure yet</option>
                </select>
              </label>
              <label className="form-full">
                Additional message
                <textarea
                  name="message"
                  rows={4}
                  placeholder="What would you like your online presence to do better?"
                />
              </label>
            </div>
            <label className="consent">
              <input name="consent" type="checkbox" value="yes" required />
              <span>
                I agree that SCALE may contact me about this inquiry. *
              </span>
            </label>
            <input
              aria-hidden="true"
              className="honey"
              name="website"
              tabIndex={-1}
              autoComplete="off"
            />
            <button
              className="button button--copper submit-button"
              type="submit"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Sending..." : "Start the Conversation"}
              <ArrowIcon />
            </button>
            <div className="form-status" aria-live="polite">
              {status === "success" && (
                <p className="status-success">
                  Thank you. Your message has been received, and SCALE will be
                  in touch soon.
                </p>
              )}
              {status === "error" && (
                <p className="status-error">{errorMessage}</p>
              )}
            </div>
          </form>
        </div>
      </section>

      <section className="final-cta">
        <div className="shell final-cta__inner">
          <p className="eyebrow">Your next chapter can start here</p>
          <h2>Your Business Has a Story. Let&apos;s Help More People See It.</h2>
          <div>
            <a className="button button--navy" href={callHref}>
              <PhoneIcon />
              Call {PHONE_DISPLAY}
            </a>
            <a className="button button--outline" href="#contact">
              Send Us a Message
              <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="shell footer-top">
          <div className="footer-brand">
            <ScaleMark light />
            <p>
              Hands-on content and marketing support for local businesses ready
              to show up with more clarity and consistency.
            </p>
          </div>
          <div>
            <p className="footer-label">Explore</p>
            <a href="#services">What we do</a>
            <a href="#process">How it works</a>
            <a href="#founder">Founder offer</a>
            <a href="#contact">Contact</a>
          </div>
          <div>
            <p className="footer-label">Contact</p>
            <a href={callHref}>{PHONE_DISPLAY}</a>
            <a href="#contact">{EMAIL_DISPLAY}</a>
            <span className="social-note">Social links will be added here.</span>
          </div>
        </div>
        <div className="shell footer-bottom" id="privacy">
          <p>© {new Date().getFullYear()} SCALE Growth Partners.</p>
          <p>
            Privacy note: Information submitted through this site is used only
            to respond to your inquiry.
          </p>
          <a href="#privacy">Privacy Policy</a>
        </div>
      </footer>
    </main>
  );
}
