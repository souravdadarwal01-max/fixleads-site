// Central business details and WhatsApp link used throughout the website.
export const SITE = {
  name: "FixLeads Studio",
  url: "https://fixleadsstudio.com",
  whatsapp: "917023829009",
  email: "hellofixleadsstudio@gmail.com",
  faq: [
    ["Which countries do you work with?", "FixLeads Studio is based operationally in India and works remotely with businesses in India and internationally. We welcome enquiries from businesses worldwide; project availability, language, payment and delivery arrangements are confirmed before an engagement."],
    ["What services can you help with?", "Our services span website design and development, SEO, digital marketing and lead generation, social media management, branding and creative design, and AI-enabled business automation. The exact deliverables are tailored to your goals."],
    ["Do you publish fixed prices on the website?", "No. We currently work on a quotation basis. After understanding your goals, scope, requirements and timeline, we provide a proposal for review. Website pricing may be introduced publicly in the future."],
    ["Do you guarantee Google rankings or a specific number of leads?", "No. Search rankings, advertising performance and enquiries depend on competition, demand, budget, offer, reputation and other factors. We agree on measurable work and report what can be verified."],
    ["Can you work with an existing website?", "Yes. Depending on the site and access available, we can review and improve an existing website or discuss a rebuild when that is the more practical option."],
    ["How do we get started?", "Tell us about your business, target market and goals through the contact form or WhatsApp. We will review the information and discuss suitable next steps."],
  ],
};
export const wa = (t) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t)}`;
