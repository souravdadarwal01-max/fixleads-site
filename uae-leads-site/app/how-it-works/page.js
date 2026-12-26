import { MarketingHero, MarketingSection, MarketingFaq, MarketingCta, PageMetadataJsonLd } from "../components/MarketingShell";

export const metadata = {
  title: "How We Work | FixLeads Studio",
  description: "Learn how FixLeads Studio scopes, plans, delivers and reviews digital growth projects for businesses in India and worldwide.",
  alternates: { canonical: "/how-it-works" },
  openGraph: { title: "How It Works | FixLeads Studio", description: "A clear process for digital growth projects.", url: "https://fixleadsstudio.com/how-it-works", type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "FixLeads Studio — digital growth agency" }] },
};

const steps = [
  ["01","Understand your business","We learn about your offer, audience, target market, goals, current digital setup and the challenge you want to solve."],
  ["02","Recommend the right scope","We identify the services and deliverables that fit your priorities, budget expectations, timeline and available resources."],
  ["03","Share a tailored proposal","You receive a written proposal outlining scope, assumptions, responsibilities, milestones and commercial terms for review."],
  ["04","Create and collaborate","We deliver the agreed work with clear communication, review points and approvals."],
  ["05","Test and hand over","We check agreed deliverables, contact paths, responsive layouts, access and documentation before handover."],
  ["06","Measure and improve","Where measurement access is available, we review agreed performance data and identify useful next steps."],
];

const processFaqs = [
  ["Do you work with clients outside India?","Yes. We work remotely and welcome suitable projects from businesses worldwide. Time zones, communication, payment arrangements and project requirements are agreed before starting."],
  ["Will you share prices on the website?","We are not publishing prices or fixed packages at this stage. A tailored proposal is provided after we understand the project."],
  ["What do you need from me?","A description of your business, target customers and market, the outcome you want, any existing website or platform details, and a point of contact for approvals."],
  ["What happens after delivery?","Handover and any ongoing support are agreed in the proposal. Maintenance, reporting and continued optimisation can be scoped where relevant."],
];

export default function HowItWorksPage() {
  return <>
    <PageMetadataJsonLd title="How We Work" description="Our process for digital growth projects." path="/how-it-works" />
    <MarketingHero eyebrow="A CLEAR, COLLABORATIVE PROCESS" title="From business challenge to a practical digital plan." lead="We define the objective, agree the scope, deliver the work and review what can be measured. You know what is included and what happens next before a project begins." image="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85" imageAlt="Business team collaborating around a table" bullets={["Clear scope and responsibilities","Milestones and approvals","Remote collaboration"]} whatsappMessage="Hi FixLeads Studio, I'd like to understand your process for a digital project." />
    <MarketingSection eyebrow="HOW WE WORK" title="Six steps, with clear decisions" intro="The process is collaborative and adapted to the size and type of work.">
      <div className="marketing-cards">{steps.map(([num,title,text])=><article className="marketing-card" key={num}><span className="card-number">{num}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
    </MarketingSection>
    <MarketingSection eyebrow="BEFORE WORK BEGINS" title="Clarity protects both sides." soft>
      <div className="marketing-split"><img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85" alt="Team planning project requirements" width="900" height="650" loading="lazy" /><div><h2>Every proposal should make clear</h2><ul className="marketing-checklist"><li>Objectives and intended outcomes</li><li>Deliverables, exclusions and assumptions</li><li>Timeline, milestones and approval responsibilities</li><li>Required access, content and third-party services</li><li>Payment milestones and applicable taxes</li><li>Ownership, handover and ongoing support</li></ul></div></div>
    </MarketingSection>
    <MarketingFaq items={processFaqs} title="Project process FAQs" />
    <MarketingCta title="Ready to discuss your project?" text="Tell us about your business, market and goals. We will help clarify the right next step." whatsappMessage="Hi FixLeads Studio, I'd like to discuss a digital growth project for my business." />
  </>;
}
