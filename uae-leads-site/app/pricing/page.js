import { SITE, wa } from "../../lib/site";
import { MarketingHero, MarketingSection, MarketingCta, PageMetadataJsonLd } from "../components/MarketingShell";

export const metadata = {
  title: "Request a Tailored Project Proposal | FixLeads Studio",
  description: "Tell FixLeads Studio about your business goals and receive a tailored project proposal for web development, SEO, digital marketing, branding or automation.",
  alternates: { canonical: "/pricing" },
  openGraph: { title: "Discuss Your Project | FixLeads Studio", description: "Get a tailored proposal for your business goals.", url: "https://fixleadsstudio.com/pricing", type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "FixLeads Studio — digital growth services" }] },
};

export default function ProposalPage() {
  return <>
    <PageMetadataJsonLd title="Request a Tailored Project Proposal" description="Discuss your project scope and receive a tailored proposal." path="/pricing" />
    <MarketingHero eyebrow="TAILORED TO YOUR GOALS" title="A practical proposal starts with understanding your business." lead="We do not publish prices or fixed packages at this stage. Tell us what you want to achieve, and we will discuss the right scope, deliverables and timeline before preparing a proposal." image="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85" imageAlt="Business analytics and project planning on a laptop" bullets={["Scope based on your goals","Clear deliverables and timeline","Proposal before work begins"]} cta="Request a proposal" whatsappMessage="Hi FixLeads Studio, I'd like to discuss a tailored proposal for my business." />
    <MarketingSection eyebrow="HOW WE PREPARE A PROPOSAL" title="No one-size-fits-all package." intro="We consider the business problem, audience, market, required work and available resources before recommending a plan.">
      <div className="marketing-cards">
        <article className="marketing-card"><span className="card-number">01</span><h3>Understand the goal</h3><p>What should improve—visibility, enquiries, sales, customer experience, brand consistency or operational efficiency?</p></article>
        <article className="marketing-card"><span className="card-number">02</span><h3>Define the scope</h3><p>We identify the relevant services, deliverables, access, content, integrations and responsibilities.</p></article>
        <article className="marketing-card"><span className="card-number">03</span><h3>Agree next steps</h3><p>You receive a proposal covering the agreed work, timeline, assumptions and commercial terms for review.</p></article>
      </div>
    </MarketingSection>
    <MarketingCta title="Tell us what you are planning." text="Share your business, target market and the challenge you want to solve. We will follow up to discuss a suitable scope." whatsappMessage="Hi FixLeads Studio, please help me discuss a project proposal. My business and goals are:" />
  </>;
}
