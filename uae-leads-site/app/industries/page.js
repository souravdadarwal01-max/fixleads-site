import { MarketingHero, MarketingSection, MarketingCta, PageMetadataJsonLd } from "../components/MarketingShell";

export const metadata = {
  title: "Industries We Support | FixLeads Studio",
  description: "Digital growth services for startups and small businesses across professional services, healthcare, e-commerce, hospitality, real estate, education and local services.",
  alternates: { canonical: "/industries" },
  openGraph: { title: "Industries We Support | FixLeads Studio", description: "Digital growth services for businesses across industries.", url: "https://fixleadsstudio.com/industries", type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "FixLeads Studio — digital growth agency" }] },
};

const industries = [
  ["Startups & founders","Build a credible digital presence, explain a new offer and create a clear path from discovery to enquiry."],
  ["Professional services","Help prospective clients understand your expertise, services, process and reasons to get in touch."],
  ["Healthcare & wellness","Present services and patient information clearly, with careful attention to trust, accuracy and applicable requirements."],
  ["Retail & e-commerce","Improve product discovery, shopping journeys, store experience and customer communication."],
  ["Hospitality & travel","Showcase experiences, answer visitor questions and make enquiries or bookings easier."],
  ["Real estate","Present properties, services and local expertise through clear digital experiences and lead journeys."],
  ["Education & training","Explain programmes, courses and outcomes while making registration and enquiries straightforward."],
  ["Home & local services","Make service coverage, capabilities, proof and contact options easy for customers to find."],
  ["B2B & technology","Communicate complex products and services in a way that supports evaluation and sales conversations."],
];

export default function IndustriesPage() {
  return <>
    <PageMetadataJsonLd title="Industries We Support" description="Digital growth services for startups and small businesses across industries." path="/industries" />
    <MarketingHero eyebrow="INDUSTRIES · INDIA & WORLDWIDE" title="Digital support shaped around your industry and customers." lead="Different businesses need different digital experiences. We start with your audience, offer, market and goals, then recommend the right combination of website, search, marketing, creative and automation work." image="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85" imageAlt="Business team planning a project" bullets={["Startup and small-business focus","Industry-aware planning","Scope tailored to your goals"]} whatsappMessage="Hi FixLeads Studio, I'd like to discuss digital growth support for my industry. My business type is:" />
    <MarketingSection eyebrow="WHO WE HELP" title="Support for different business models" intro="These are areas we can explore together. Specific deliverables depend on your business, market and project requirements.">
      <div className="marketing-cards">{industries.map(([title,text],i)=><article className="marketing-card" key={title}><span className="card-number">{String(i+1).padStart(2,"0")}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
    </MarketingSection>
    <MarketingSection eyebrow="A CONNECTED APPROACH" title="Bring the right capabilities together." soft>
      <div className="marketing-split"><img src="https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=85" alt="Team reviewing a business strategy" width="900" height="650" loading="lazy" /><div><h2>Start with the customer journey.</h2><ul className="marketing-checklist"><li>What does your audience need to understand?</li><li>Where do customers discover and compare providers?</li><li>What proof helps them make a confident decision?</li><li>Which action should they take next?</li><li>What can be measured and improved over time?</li></ul><p className="marketing-note">We recommend only the services that fit the business objective and available resources.</p></div></div>
    </MarketingSection>
    <MarketingCta title="Tell us about your industry and growth goals." text="Share what your business does, who you serve and what you want to improve. We will help you identify a sensible starting point." whatsappMessage="Hi FixLeads Studio, I'd like to discuss a project for my industry and business goals:" />
  </>;
}
