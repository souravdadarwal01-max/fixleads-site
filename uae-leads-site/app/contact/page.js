import { MarketingCta, PageMetadataJsonLd } from "../components/MarketingShell";
import { SITE, wa } from "../../lib/site";
import EnquiryForm from "../components/EnquiryForm";

export const metadata = {
  title: "Contact FixLeads Studio | Global Digital Growth Agency",
  description: "Contact FixLeads Studio about website development, SEO, digital marketing, branding, social media or business automation in India and worldwide.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact FixLeads Studio", description: "Discuss a digital growth project for your business.", url: "/contact", type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "FixLeads Studio — global digital growth agency" }] },
};

export default function ContactPage() {
  return <>
    <PageMetadataJsonLd title="Contact FixLeads Studio" description="Discuss your digital growth project." path="/contact" />
    <section className="marketing-hero"><div className="wrap marketing-hero-grid">
      <div><p className="eyebrow">CONTACT · INDIA & WORLDWIDE</p><h1>Tell us what you want your business to achieve.</h1><p className="marketing-lead">Share your business, target country, audience and goals. We will use the details to discuss a practical scope and suitable next steps.</p><ul className="contact-points"><li>Website design and development</li><li>SEO and digital marketing</li><li>Social media, branding and creative</li><li>AI and business automation</li></ul></div>
      <div className="contact-direct"><h2>Prefer to message us?</h2><p>Reach our team directly by email or WhatsApp.</p><a className="btn" href={wa("Hi FixLeads Studio, I'd like to discuss a project for my business.")} target="_blank" rel="noopener noreferrer">Message on WhatsApp ↗</a><p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p><small>Based operationally in India · Remote delivery worldwide</small></div>
    </div></section>
    <section className="sec alt"><div className="wrap"><EnquiryForm /></div></section>
    <MarketingCta title="Not sure which service you need?" text="Describe the business challenge. We can help you identify a sensible starting point." whatsappMessage="Hi FixLeads Studio, I'd like some guidance on the best digital service for my business. My challenge is:" />
  </>;
}
