"use client";

import { useState } from "react";
import { SITE, wa } from "../../lib/site";

export default function EnquiryForm() {
  const [sent, setSent] = useState(false);
  const [values, setValues] = useState({ name:"", business:"", email:"", phone:"", service:"Website design & development", country:"", website:"", message:"" });
  const update = (event) => setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  const submit = (event) => {
    event.preventDefault();
    const body = [
      "New project enquiry for FixLeads Studio",
      `Name: ${values.name}`, `Business: ${values.business || "Not provided"}`,
      `Email: ${values.email}`, `Phone / WhatsApp: ${values.phone || "Not provided"}`,
      `Service: ${values.service}`, `Country / target market: ${values.country || "Not provided"}`,
      `Current website: ${values.website || "Not provided"}`, `Project goals: ${values.message || "Not provided"}`
    ].join("\n");
    const text = `Hi FixLeads Studio, I'd like to enquire about your services.\n\n${body}`;
    window.open(wa(text), "_blank", "noopener,noreferrer");
    if (typeof window.gtag === "function") window.gtag("event", "whatsapp_enquiry_opened", { event_category:"lead_generation", service:values.service });
    setSent(true);
  };
  return <form className="enquiry-form" onSubmit={submit}>
    <div className="enquiry-form-heading"><p className="eyebrow">TELL US ABOUT YOUR BUSINESS</p><h2>Discuss your project</h2><p>Share a few details so we can understand your goals, target market and the support you need.</p></div>
    <div className="enquiry-fields">
      <label>Your name *<input name="name" value={values.name} onChange={update} required autoComplete="name" /></label>
      <label>Business name<input name="business" value={values.business} onChange={update} autoComplete="organization" /></label>
      <label>Email address *<input name="email" type="email" value={values.email} onChange={update} required autoComplete="email" /></label>
      <label>Phone / WhatsApp<input name="phone" value={values.phone} onChange={update} autoComplete="tel" /></label>
      <label>What do you need? *<select name="service" value={values.service} onChange={update} required><option>Website design & development</option><option>SEO</option><option>Digital marketing & lead generation</option><option>Social media management</option><option>Branding & creative design</option><option>AI & business automation</option><option>Multiple services</option><option>Not sure yet</option></select></label>
      <label>Country / target market<input name="country" value={values.country} onChange={update} placeholder="e.g. India, United States, UAE" /></label>
      <label className="enquiry-full">Current website (if any)<input name="website" type="url" value={values.website} onChange={update} placeholder="https://" /></label>
      <label className="enquiry-full">What would you like to achieve?<textarea name="message" value={values.message} onChange={update} rows="4" placeholder="Your business, audience, goals, requirements and preferred timing…" /></label>
    </div>
    <label className="enquiry-consent"><input type="checkbox" required /> I agree that FixLeads Studio may use these details to respond to my enquiry. See the <a href="/privacy-policy" target="_blank" rel="noreferrer">Privacy Policy</a>.</label>
    <button className="btn" type="submit">Continue to WhatsApp ↗</button>
    <p className="enquiry-small">This form prepares a WhatsApp message with your details. It does not save your information on this website. Review the message and press Send in WhatsApp to complete your enquiry.</p>
    {sent && <p className="enquiry-success" role="status">WhatsApp should have opened with your enquiry prepared. Review the details and press Send in WhatsApp. If it did not open, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>}
  </form>;
}
