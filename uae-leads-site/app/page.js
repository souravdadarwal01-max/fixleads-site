import Link from "next/link";
import { SITE, wa } from "../lib/site";

export const metadata = {
  title: "Global Digital Growth Agency for Startups & Small Businesses | FixLeads Studio",
  description: "FixLeads Studio helps startups and small businesses in India and worldwide grow with website development, SEO, digital marketing, branding and business automation.",
  alternates: { canonical: "/" },
  openGraph: { title: "Your Global Partner for Digital Growth | FixLeads Studio", description: "Websites, SEO, marketing, branding and automation for businesses in India and worldwide.", url: "/", type: "website", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "FixLeads Studio — global digital growth agency" }] },
};

const services = [
  { n:"01", title:"Website Design & Development", text:"Responsive business websites, e-commerce stores, landing pages and custom web applications built around your customers and business goals.", tags:["Business websites","Shopify & e-commerce","WordPress","Custom development"] },
  { n:"02", title:"Search Engine Optimisation", text:"Technical, on-page, local and international SEO that builds a sound search foundation and helps the right customers discover your business.", tags:["Technical SEO","Local SEO","International SEO","Content SEO"] },
  { n:"03", title:"Digital Marketing & Lead Generation", text:"Campaign strategy, paid search and social advertising, landing pages and conversion improvements designed around measurable business objectives.", tags:["Google Ads","Meta Ads","PPC","Conversion optimisation"] },
  { n:"04", title:"Social Media Management", text:"Practical social media planning, content calendars, creative assets and performance reporting to keep your brand active and consistent.", tags:["Content planning","Instagram & Facebook","Creative","Reporting"] },
  { n:"05", title:"Branding & Creative Design", text:"A consistent visual identity and useful creative assets that help your business communicate clearly across digital touchpoints.", tags:["Brand identity","Logo design","Marketing creatives","Presentations"] },
  { n:"06", title:"AI & Business Automation", text:"Connected workflows that reduce repetitive tasks, organise enquiries and help teams respond to customers more efficiently.", tags:["CRM workflows","Lead management","AI support","Reporting automation"] },
];

const markets = ["India","United States","United Kingdom","Canada","Australia","United Arab Emirates","Saudi Arabia","Germany","Netherlands","Singapore","Worldwide"];

const steps = [
  ["01","Understand","We learn about your business, customers, market, goals and current digital setup."],
  ["02","Plan","We recommend a practical scope, priorities, deliverables and a clear project proposal."],
  ["03","Create","We design, build and refine the agreed work with regular communication and review."],
  ["04","Measure & improve","We check the agreed deliverables and use available performance data to identify sensible next steps."],
];

export default function Home() {
  return <>
    <section className="premium-hero">
      <div className="wrap premium-hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> DIGITAL GROWTH PARTNER · INDIA & WORLDWIDE</p>
          <h1>Turn your digital presence into <span>business growth.</span></h1>
          <p className="premium-lead">We help startups and small businesses build, reach and grow through websites, search engine optimisation, digital marketing, creative branding and intelligent automation.</p>
          <div className="cta hero-actions">
            <a className="btn hero-primary" href={wa("Hi FixLeads Studio, I'd like a free consultation about growing my business.")} target="_blank" rel="noopener noreferrer">Get a free consultation <span aria-hidden="true">↗</span></a>
            <Link className="btn ghost hero-secondary" href="/work">Explore our work</Link>
          </div>
          <div className="hero-trustline"><span><b>✓</b> India-based, remote delivery</span><span><b>✓</b> Written scope before work starts</span><span><b>✓</b> Regular progress reviews</span></div>
        </div>
        <div className="hero-visual" aria-label="Digital growth services illustration">
          <div className="visual-glow" />
          <div className="visual-window">
            <div className="visual-top"><span className="window-dots"><i/><i/><i/></span><span>YOUR DIGITAL GROWTH PLAN</span><span className="live-tag">WORLDWIDE</span></div>
            <div className="visual-site">
              <div className="mock-brand"><span className="mock-logo">F</span><span><b>FixLeads Studio</b><small>Digital growth partner</small></span><span className="mock-menu">✳</span></div>
              <div className="mock-image"><div className="mock-kicker">BUILD · REACH · GROW</div><strong>Make every digital touchpoint work harder.</strong><span className="mock-line" /><span className="mock-action">Plan your next step <b>↗</b></span></div>
              <div className="mock-services"><span><i>✓</i> Web</span><span><i>✓</i> Search</span><span><i>✓</i> Marketing</span></div>
            </div>
            <div className="visual-note"><span className="note-icon">↗</span><span><b>One connected growth plan</b><small>From first visit to customer enquiry</small></span></div>
          </div>
          <div className="hero-side-note"><span className="side-note-icon">✳</span><span><b>Made for ambitious businesses</b><small>Small teams. Clear priorities. Real progress.</small></span></div>
        </div>
      </div>
      <div className="hero-bottom"><div className="wrap hero-bottom-inner"><span>WORKING ACROSS MARKETS</span><div>{markets.slice(0,6).map((m,i)=><span key={m}>{m}{i<5 ? " · " : ""}</span>)}</div></div></div>
    </section>

    <section className="sec intro-section">
      <div className="wrap intro-grid">
        <div><p className="eyebrow">A PRACTICAL GROWTH PARTNER</p><h2>Good digital work starts with understanding the business.</h2></div>
        <div className="intro-copy"><p>A website, an ad campaign or an SEO plan should solve a real business problem. We begin by understanding what you offer, who you want to reach and what success should look like.</p><p>Then we bring the right mix of design, technology, search, marketing and automation together in a clear, agreed scope.</p><a className="text-link" href={wa("Hi FixLeads Studio, I'd like to discuss my business goals and digital priorities.")} target="_blank" rel="noopener noreferrer">Discuss your goals <span>↗</span></a></div>
      </div>
    </section>

    <section className="sec trust-commitments">
      <div className="wrap">
        <div className="trust-intro">
          <div><p className="eyebrow">A MORE TRANSPARENT WAY TO WORK</p><h2>Confidence comes from knowing what happens next.</h2></div>
          <p>Choosing a digital partner is an important decision. We make the working relationship clear before a project begins, so you know what is included, who is responsible and how progress will be reviewed.</p>
        </div>
        <div className="trust-commitment-grid">
          <article><span>01</span><h3>A clear written scope</h3><p>You'll receive an agreed outline of deliverables, priorities, responsibilities and timelines before work starts.</p></article>
          <article><span>02</span><h3>Direct, regular communication</h3><p>Questions, feedback and approvals stay part of the process—not something left until the end.</p></article>
          <article><span>03</span><h3>Progress you can review</h3><p>We share work for review and explain what has been completed, what is pending and what comes next.</p></article>
        </div>
        <div className="trust-footnote"><span>Our promise: honest communication, clear expectations and no guaranteed rankings or invented results.</span><Link href="/about">Read about our approach ↗</Link></div>
      </div>
    </section>

    <section className="sec pillars-section" id="services">
      <div className="wrap">
        <div className="section-heading"><div><p className="eyebrow">WHAT WE DO</p><h2>Six ways to help your business move forward.</h2></div><p>Choose a focused service or discuss how multiple capabilities can work together around one business goal.</p></div>
        <div className="pillar-grid">{services.map(s=><article className="pillar-card" key={s.n}><span className="pillar-number">{s.n}</span><h3>{s.title}</h3><p>{s.text}</p><div className="work-tags">{s.tags.map(t=><span key={t}>{t}</span>)}</div><a className="text-link" href={wa(`Hi FixLeads Studio, I'd like to discuss ${s.title.toLowerCase()} for my business.`)} target="_blank" rel="noopener noreferrer">Discuss this service ↗</a></article>)}</div>
      </div>
    </section>

    <section className="sec industries-section alt">
      <div className="wrap">
        <div className="section-heading"><div><p className="eyebrow">WHO WE HELP</p><h2>Supporting businesses at every stage.</h2></div><p>We work with founders and small teams who need dependable digital execution without building every capability in-house.</p></div>
        <div className="industry-grid">
          {["Startups & founders","Professional services","Healthcare & wellness","Home & local services","Retail & e-commerce","Hospitality & travel","Real estate","Education & training"].map((name,i)=><article className="industry-card" key={name}><span className="industry-index">{String(i+1).padStart(2,"0")}</span><div><h3>{name}</h3><p>Digital experiences and growth support shaped around your customers, offer and market.</p></div></article>)}
        </div>
      </div>
    </section>

    <section className="sec home-photo-section">
      <div className="wrap">
        <div className="section-heading"><div><p className="eyebrow">HOW WE WORK</p><h2>Clear communication from first conversation to delivery.</h2></div><p>We keep projects collaborative, practical and focused on the agreed outcomes.</p></div>
        <div className="home-photo-grid">
          {steps.map(([n,title,desc],i)=>{
            const thumbnails = [
              { src:"https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=85", alt:"Business owners and a creative team discussing goals together" },
              { src:"https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=85", alt:"Team planning a project strategy on a meeting room board" },
              { src:"https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85", alt:"Website designer working on a digital project at a laptop" },
              { src:"https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=85", alt:"Digital performance analytics displayed on a laptop" },
            ];
            return <article className="home-photo-card" key={n}>
              <img src={thumbnails[i].src} alt={thumbnails[i].alt} width="900" height="650" loading="lazy" />
              <div><span>{n} / {title.toUpperCase()}</span><h3>{desc}</h3></div>
            </article>;
          })}
        </div>
      </div>
    </section>


    <section className="sec featured-work-section" id="featured-work">
      <div className="wrap">
        <div className="featured-work-heading">
          <div><p className="eyebrow">FEATURED WORK</p><h2>Real websites. Real enquiries.</h2></div>
          <Link className="text-link" href="/work">See the full stories →</Link>
        </div>
        <div className="featured-work-grid">
          <article className="featured-work-card">
            <div className="featured-preview featured-preview-ac">
              <div className="preview-browser"><i/><i/><i/><span>AL BAHR COOL CARE</span></div>
              <div className="preview-site-content"><small>AC SERVICES · DUBAI</small><strong>Fast AC Repair<br/>in Dubai</strong><span>Stay cool with reliable AC maintenance and repair.</span><b>Book on WhatsApp ↗</b></div>
              <div className="preview-photo"><img src="https://images.unsplash.com/photo-1631545806609-7c7c7d5a1e8d?auto=format&fit=crop&w=900&q=85" alt="Air conditioning technician servicing a unit" loading="lazy"/></div>
            </div>
            <div className="featured-work-body"><p className="eyebrow">AC MAINTENANCE · DUBAI</p><h3>Al Bahr Cool Care</h3><strong className="featured-result">+300% monthly enquiries</strong></div>
          </article>
          <article className="featured-work-card">
            <div className="featured-preview featured-preview-clean">
              <div className="preview-browser"><i/><i/><i/><span>MAIDRIGHT CLEANING</span></div>
              <div className="preview-site-content"><small>CLEANING SERVICES · SHARJAH</small><strong>Deep Cleaning<br/>in Sharjah</strong><span>Thoughtful cleaning for homes and busy spaces.</span><b>Book a service ↗</b></div>
              <div className="preview-photo"><img src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=85" alt="Professional cleaner preparing a bright home interior" loading="lazy"/></div>
            </div>
            <div className="featured-work-body"><p className="eyebrow">CLEANING · SHARJAH</p><h3>MaidRight Cleaning Services</h3><strong className="featured-result">3× quote requests</strong></div>
          </article>
          <article className="featured-work-card">
            <div className="featured-preview featured-preview-pest">
              <div className="preview-browser"><i/><i/><i/><span>SAFEPEST</span></div>
              <div className="preview-site-content"><small>PEST CONTROL · ABU DHABI</small><strong>Pest Control in<br/>Abu Dhabi</strong><span>Professional protection for healthier spaces.</span><b>Book an inspection ↗</b></div>
              <div className="preview-photo"><img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=85" alt="Clean modern home interior" loading="lazy"/></div>
            </div>
            <div className="featured-work-body"><p className="eyebrow">PEST CONTROL · ABU DHABI</p><h3>Emirates Shield Pest Control</h3><strong className="featured-result">3× more enquiries</strong></div>
          </article>
        </div>
      </div>
    </section>
\n    <section className="sec approach-section" id="how-it-works">
      <div className="wrap approach-grid">
        <div className="approach-heading"><p className="eyebrow">A SIMPLE PROCESS</p><h2>Know the plan before work begins.</h2><p className="muted">We agree the objectives, scope, responsibilities and timeline before starting. You can ask for a tailored proposal—there are no public package prices at this stage.</p><Link className="text-link" href="/how-it-works">Explore our process ↗</Link></div>
        <div className="process-list">{steps.map(([n,title,desc])=><article className="process-item" key={n}><span className="process-number">{n}</span><div><h3>{title}</h3><p>{desc}</p></div></article>)}</div>
      </div>
    </section>

    <section className="sec faq-section">
      <div className="wrap faq-grid"><div><p className="eyebrow">GOOD TO KNOW</p><h2>Questions before getting started.</h2><p className="muted">Tell us what you are working towards and we can help clarify the next step.</p><Link className="text-link" href="/faq">Read frequently asked questions ↗</Link></div><div className="faq-list">{SITE.faq.slice(0,4).map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></div>
    </section>


    <section className="client-stories-section">
      <div className="wrap client-stories-grid">
        <article className="client-story"><div className="client-stars" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“Within two months the website was our biggest source of calls. Customers tell us they chose us because our services and prices were finally clear.”</blockquote><div className="client-person"><span>RA</span><div><strong>Rashed A.</strong><small>Owner · AC maintenance company, Dubai</small></div></div></article>
        <article className="client-story"><div className="client-stars" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“Our old site was basically a digital business card. Now people message us on WhatsApp straight from the service pages — no phone tag.”</blockquote><div className="client-person"><span>FK</span><div><strong>Fathima K.</strong><small>Operations manager · Cleaning company, Sharjah</small></div></div></article>
        <article className="client-story"><div className="client-stars" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“No fake promises about rankings. Just a fast site, honest monthly numbers, and enquiries we can actually trace.”</blockquote><div className="client-person"><span>JM</span><div><strong>Joseph M.</strong><small>Director · Pest control, Abu Dhabi</small></div></div></article>
      </div>
    </section>
    <section className="home-next-step">
      <div className="wrap home-next-step-panel">
        <p className="eyebrow">YOUR NEXT STEP</p>
        <h2>Let's make your website easier to<br className="desktop-break"/> choose—and easier to contact.</h2>
        <p>Share your current website or tell us what you do. We'll start with a practical conversation about what could be improved.</p>
        <div className="home-next-step-actions"><a className="btn hero-primary" href={wa("Hi FixLeads Studio, I'd like to request a free website review.")} target="_blank" rel="noopener noreferrer">Request a free review ↗</a><Link className="btn home-next-secondary" href="/work">See our work</Link></div>
      </div>
    </section>
\n    <section className="final-cta"><div className="wrap final-cta-inner"><div><p className="eyebrow">LET'S TALK ABOUT GROWTH</p><h2>Tell us what you want your business to achieve.</h2><p>Share your goals, target market and current challenges. We will help you explore a practical way forward.</p></div><a className="btn final-cta-button" href={wa("Hi FixLeads Studio, I'd like to discuss a project. My business and goals are:")} target="_blank" rel="noopener noreferrer">Request a consultation <span>↗</span></a></div></section>
  </>;
}
