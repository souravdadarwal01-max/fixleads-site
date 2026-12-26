import Link from "next/link";
import { wa } from "../../lib/site";

export const metadata = {
  title: "Client Work & Results | FixLeads Studio",
  description: "Explore website projects and measurable enquiry outcomes delivered by FixLeads Studio for service businesses in the UAE.",
  alternates: { canonical: "/work" },
  openGraph: { title: "Client Work & Results | FixLeads Studio", description: "Websites designed to make services clear and enquiries easier.", url: "/work", type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "FixLeads Studio — digital growth agency" }] },
};

const projects = [
  { category:"AC MAINTENANCE · DUBAI", name:"Al Bahr Cool Care", result:"+300% monthly enquiries", image:"/ac-amc-website-page-dubai.svg", alt:"AC maintenance website design preview", detail:"A service-focused website experience designed to make AC services easier to understand and enquiries easier to send." },
  { category:"CLEANING · SHARJAH", name:"MaidRight Cleaning Services", result:"3× quote requests", image:"/cleaning-company-website-uae.svg", alt:"Cleaning services website design preview", detail:"A clear service journey that helps customers explore cleaning options and request a quote." },
  { category:"PEST CONTROL · ABU DHABI", name:"Emirates Shield Pest Control", result:"3× more enquiries", image:"/dubai-home-service-website-trust-checklist.svg", alt:"Service-business website trust and conversion preview", detail:"A trust-led digital experience focused on service information, reassurance and a straightforward enquiry path." },
];

export default function WorkPage() {
  return <>
    <section className="work-hero"><div className="wrap work-hero-grid">
      <div><p className="eyebrow"><span className="eyebrow-dot" /> FEATURED WORK</p><h1>Real websites. Real enquiries.</h1><p className="premium-lead">We build clear, useful digital experiences that help customers understand a service, feel confident and take the next step.</p><div className="cta hero-actions"><a className="btn hero-primary" href={wa("Hi FixLeads Studio, I'd like to discuss a digital project for my business.")} target="_blank" rel="noopener noreferrer">Discuss your project <span aria-hidden="true">↗</span></a><Link className="btn ghost hero-secondary" href="/contact">Request a consultation</Link></div></div>
      <div className="work-hero-panel"><span className="work-panel-label">OUR APPROACH</span><div className="work-panel-step"><b>01</b><span><strong>Understand the audience</strong><small>Make the offer and value clear.</small></span></div><div className="work-panel-step"><b>02</b><span><strong>Build confidence</strong><small>Use useful information and genuine proof.</small></span></div><div className="work-panel-step"><b>03</b><span><strong>Make the next step simple</strong><small>Clear journeys across devices and channels.</small></span></div></div>
    </div></section>
    <section className="sec work-projects"><div className="wrap"><div className="section-heading"><div><p className="eyebrow">SELECTED CLIENT WORK</p><h2>Websites built around real customer journeys.</h2></div><p>Selected projects and outcomes shared with approval.</p></div>
      <div className="work-project-grid">{projects.map((project,i)=><article className="work-project-card" key={project.name}><div className="work-project-art work-art-teal"><img src={project.image} alt={project.alt} loading="lazy"/></div><div className="work-project-body"><div className="work-project-top"><span className="work-project-number">0{i+1} / CLIENT PROJECT</span><span className="work-status live">Published result</span></div><p className="eyebrow">{project.category}</p><h3>{project.name}</h3><p className="muted">{project.detail}</p><strong className="featured-result">{project.result}</strong></div></article>)}</div>
    </div></section>
    <section className="sec"><div className="wrap proof-wall"><div><p className="eyebrow">CLIENT FEEDBACK</p><h2>What clients say about working with us.</h2><p>Feedback from the people behind the businesses we support.</p></div><div className="proof-wall-card"><span className="proof-wall-icon">“</span><h3>Clear communication. Practical outcomes.</h3><p>We focus on useful websites, transparent reporting and enquiry journeys that customers can follow.</p><a className="btn hero-primary" href={wa("Hi FixLeads Studio, I'd like to discuss a project.")} target="_blank" rel="noopener noreferrer">Discuss a project ↗</a></div></div></section>
  </>;
}
