import { SITE, wa } from "../../lib/site";
import { MarketingHero, MarketingSection, MarketingCta, PageMetadataJsonLd } from "../components/MarketingShell";

export const metadata = {
  title: "Frequently Asked Questions | FixLeads Studio",
  description: "Answers about FixLeads Studio services, international projects, proposals, timelines, SEO, website ownership and remote delivery.",
  alternates: { canonical: "/faq" },
  openGraph: { title: "FAQs | FixLeads Studio", description: "Answers about our global digital growth services.", url: "https://fixleadsstudio.com/faq", type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "FixLeads Studio — global digital growth agency" }] },
};

export default function FaqPage() {
  const groups = [
    { title:"Services and projects", items:[
      ["What services do you offer?","Website design and development, SEO, digital marketing and lead generation, social media management, branding and creative design, and AI-enabled business automation."],
      ["Can you improve an existing website?","Yes. We can review an existing website and recommend focused improvements or discuss a rebuild if that is more appropriate."],
      ["Do you work with startups?","Yes. We work with startups and small businesses, tailoring the scope to their stage, audience and priorities."],
    ]},
    { title:"International work", items:[
      ["Do you serve clients in India?","Yes. India is one of our primary markets. We also welcome enquiries from the USA, UK, Canada, Australia, UAE and other countries worldwide."],
      ["Where is FixLeads Studio based?","Our operations are based in India. We work remotely with clients internationally; we do not imply a physical office in every country we serve."],
      ["Can you work across time zones?","We can discuss meeting windows and communication expectations during the enquiry stage. Availability and project fit are confirmed before engagement."],
    ]},
    { title:"Proposals, timing and results", items:[
      ["Do you display prices on the website?","No. We are not publishing prices or fixed packages for now. We prepare a tailored proposal after understanding the project."],
      ["How long does a project take?","Timing depends on the service, scope, complexity, access, content and approval process. We agree a realistic timeline in the proposal."],
      ["Do you guarantee rankings or leads?","No. Search and campaign outcomes depend on market conditions, competition, offer, budget and many other factors. We focus on agreed deliverables and transparent measurement."],
      ["Who owns my website and creative assets?","Ownership, licences, account access, source files and handover arrangements are set out in the written proposal before work starts."],
    ]},
  ];
  const all = groups.flatMap(g=>g.items);
  const schema = { "@context":"https://schema.org", "@type":"FAQPage", mainEntity:all.map(([q,a])=>({ "@type":"Question", name:q, acceptedAnswer:{ "@type":"Answer", text:a } })) };
  return <>
    <PageMetadataJsonLd title="Frequently Asked Questions" description="Answers about our digital growth services." path="/faq" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}} />
    <MarketingHero eyebrow="HELP BEFORE YOU DECIDE" title="Straight answers before your project begins." lead="Learn how we work, which markets we serve, what to expect from a proposal and how we approach search and marketing outcomes." image="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85" imageAlt="Business research on a laptop" bullets={["India and worldwide clients","Tailored project proposals","Practical expectations"]} whatsappMessage="Hi FixLeads Studio, I have a question about your services or process." />
    {groups.map((group,i)=><MarketingSection key={group.title} title={group.title} soft={i===1}><div className="marketing-faq-list">{group.items.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></MarketingSection>)}
    <MarketingCta title="Have a question about your business?" text="Send us the details and we will help clarify the next step." whatsappMessage="Hi FixLeads Studio, I have a question about a project for my business." />
  </>;
}
