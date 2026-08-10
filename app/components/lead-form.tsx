"use client";

import { FormEvent, useState } from "react";

const serviceOptions = [
  "Social media and brand presence",
  "Content and creative production",
  "Marketing and customer outreach",
  "Websites and digital presence",
  "CRM, lead management, and systems",
  "AI, automation, and analytics",
  "Business organization and operations",
  "Not sure yet",
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}

export default function LeadForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const selectedServices = formData.getAll("servicesNeeded").map(String);

    if (selectedServices.length === 0) {
      setStatus("error");
      setErrorMessage("Please select at least one area where you would like support.");
      return;
    }

    const payload = {
      fullName: String(formData.get("fullName") || ""),
      businessName: String(formData.get("businessName") || ""),
      phone: String(formData.get("phone") || ""),
      email: String(formData.get("email") || ""),
      businessType: String(formData.get("businessType") || ""),
      preferredContact: String(formData.get("preferredContact") || ""),
      preferredLanguage: String(formData.get("preferredLanguage") || ""),
      servicesNeeded: selectedServices.join(", "),
      message: String(formData.get("message") || ""),
      consent: formData.get("consent") === "yes",
      companyWebsite: String(formData.get("companyWebsite") || ""),
      source: "workwithscale.com",
    };

    try {
      const response = await fetch("/api/leads", {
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
        error instanceof Error ? error.message : "Something went wrong. Please try again.",
      );
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate={false}>
      <div className="form-heading">
        <span>Tell us about your business</span>
        <span>Fields marked * are required</span>
      </div>
      <div className="form-grid">
        <label>
          Full name *
          <input name="fullName" type="text" autoComplete="name" maxLength={120} required />
        </label>
        <label>
          Business name *
          <input name="businessName" type="text" autoComplete="organization" maxLength={160} required />
        </label>
        <label>
          Phone number *
          <input name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={60} required />
        </label>
        <label>
          Email address *
          <input name="email" type="email" autoComplete="email" maxLength={180} required />
        </label>
        <label>
          Business type
          <input name="businessType" type="text" maxLength={120} placeholder="Barbershop, restaurant, home service..." />
        </label>
        <label>
          Preferred contact method
          <select name="preferredContact" defaultValue="Phone call">
            <option>Phone call</option>
            <option>Text message</option>
            <option>Email</option>
          </select>
        </label>
        <label className="language-field">
          Preferred language / Idioma preferido
          <select name="preferredLanguage" defaultValue="No preference">
            <option value="English">English</option>
            <option value="Spanish">Español</option>
            <option value="No preference">No preference / Sin preferencia</option>
          </select>
        </label>
      </div>

      <fieldset className="service-options">
        <legend>Services or support needed *</legend>
        <div>
          {serviceOptions.map((service) => (
            <label key={service}>
              <input name="servicesNeeded" type="checkbox" value={service} />
              <span>{service}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="message-field">
        Additional message
        <textarea
          name="message"
          rows={5}
          maxLength={3000}
          placeholder="What would you like to improve, organize, or build?"
        />
      </label>

      <label className="consent">
        <input name="consent" type="checkbox" value="yes" required />
        <span>I agree that SCALE may contact me about this inquiry. *</span>
      </label>

      <label className="honey" aria-hidden="true">
        Leave this field empty
        <input name="companyWebsite" type="text" tabIndex={-1} autoComplete="off" />
      </label>

      <button className="button button--copper submit-button" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Start the Conversation"}
        <ArrowIcon />
      </button>

      <div className="form-status" aria-live="polite" role="status">
        {status === "success" ? (
          <p className="status-success">
            Thank you. Your message has been received, and SCALE will be in touch soon.
          </p>
        ) : null}
        {status === "error" ? <p className="status-error">{errorMessage}</p> : null}
      </div>
    </form>
  );
}
