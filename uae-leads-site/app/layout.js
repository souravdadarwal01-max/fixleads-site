import "./globals.css";
import Link from "next/link";
import Script from "next/script";
import { Bricolage_Grotesque, Manrope } from "next/font/google";
import { SITE, wa } from "../lib/site";
import { NICHES } from "../lib/niches";

const head = Bricolage_Grotesque({ subsets: ["latin"], variable: "--f-head" });
const body = Manrope({ subsets: ["latin"], variable: "--f-body" });

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `Global Digital Growth Agency | ${SITE.name}`, template: `%s | ${SITE.name}` },
  description: "FixLeads Studio helps startups and small businesses in India and worldwide grow through web development, SEO, digital marketing, branding and business automation.",
  alternates: { canonical: "/" },
  openGraph: { locale: "en_IN", type: "website", siteName: SITE.name, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "FixLeads Studio — global digital growth agency" }] },
  twitter: { card: "summary_large_image", title: "FixLeads Studio", description: "Digital growth services for businesses in India and worldwide.", images: ["/opengraph-image"] },
};

const ld = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE.name,
  url: SITE.url,
  email: SITE.email,
  areaServed: "Worldwide",
  description: "India-based remote digital growth agency serving startups and small businesses internationally.",
  availableLanguage: ["English"],
};

export default function Root({ children }) {
  return (
    <html lang="en-IN" className={`${head.variable} ${body.variable}`}>
      <body>
        {process.env.NEXT_PUBLIC_GA_ID ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`} strategy="afterInteractive" />
            <Script id="google-analytics" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');`}
            </Script>
          </>
        ) : null}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <div className="topline">
          <div className="wrap topline-inner">
            <span>Digital growth services for businesses worldwide</span>
            <a href={wa("Hi FixLeads Studio, I'd like to discuss a project for my business.")} target="_blank" rel="noopener noreferrer">Talk to our team <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <header className="bar">
          <div className="wrap header-inner">
            <Link href="/" className="brand" aria-label={`${SITE.name} home`}>
              <img className="brand-mark" src="/fixleads-mark.svg" alt="" aria-hidden="true" />
              <span className="brand-copy"><strong>{SITE.name}</strong><small>Digital growth, worldwide</small></span>
            </Link>
            <nav className="main-nav" aria-label="Main navigation">
              <Link href="/#services">Services</Link>
              <Link href="/industries">Industries</Link>
              <Link href="/work">Our work</Link>
              <Link href="/how-it-works">How it works</Link>
              <Link href="/blog">Insights</Link>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
              <a className="btn nav-cta" href={wa("Hi FixLeads Studio, I'd like a free consultation about growing my business.")} target="_blank" rel="noopener noreferrer">Free consultation <span aria-hidden="true">↗</span></a>
            </nav>
            <details className="mobile-menu">
              <summary aria-label="Open navigation menu"><span className="menu-icon" aria-hidden="true"><i></i><i></i><i></i></span><span className="menu-label">Menu</span></summary>
              <nav className="mobile-menu-panel" aria-label="Mobile navigation">
                <Link href="/#services">Services</Link><Link href="/industries">Industries</Link><Link href="/work">Our work</Link><Link href="/how-it-works">How it works</Link><Link href="/blog">Insights</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link>
                <a className="btn" href={wa("Hi FixLeads Studio, I'd like a free consultation about growing my business.")} target="_blank" rel="noopener noreferrer">Free consultation ↗</a>
              </nav>
            </details>
          </div>
        </header>
        <main>{children}</main>
        <a className="floating-whatsapp" href={wa("Hi FixLeads Studio, I'd like to discuss a project for my business.")} target="_blank" rel="noopener noreferrer" aria-label="Chat with FixLeads Studio on WhatsApp">
          <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16.04 3.2A12.7 12.7 0 0 0 5.1 22.34L3.3 28.9l6.72-1.76A12.72 12.72 0 1 0 16.04 3.2Zm0 23.1c-1.98 0-3.92-.53-5.62-1.55l-.4-.24-3.99 1.04 1.06-3.89-.26-.41a10.34 10.34 0 1 1 9.21 5.05Zm5.68-7.75c-.31-.16-1.85-.91-2.14-1.01-.29-.11-.5-.16-.71.16-.21.31-.81 1.01-.99 1.22-.18.21-.37.24-.68.08-.31-.16-1.31-.48-2.49-1.54-.92-.82-1.54-1.84-1.72-2.15-.18-.31-.02-.48.14-.64.14-.14.31-.37.47-.55.16-.18.21-.31.31-.52.11-.21.05-.39-.03-.55-.08-.16-.71-1.71-.97-2.34-.25-.61-.51-.53-.71-.54h-.6c-.21 0-.55.08-.84.39-.29.31-1.1 1.07-1.1 2.62s1.13 3.04 1.29 3.25c.16.21 2.22 3.39 5.38 4.75.75.32 1.34.51 1.8.65.76.24 1.45.21 2 .13.61-.09 1.85-.76 2.11-1.5.26-.73.26-1.36.18-1.5-.08-.13-.29-.21-.6-.37Z"/></svg>
        </a>
        <footer className="site-footer">
          <div className="wrap footer-grid">
            <div className="footer-brand">
              <Link href="/" className="brand footer-logo"><img className="brand-mark" src="/fixleads-mark-light.svg" alt="" aria-hidden="true" /><span className="brand-copy"><strong>{SITE.name}</strong><small>Digital growth, worldwide</small></span></Link>
              <p>We help startups and small businesses build a stronger digital presence through websites, search, marketing, creative and automation services.</p>
              <a className="footer-whatsapp" href={wa("Hi FixLeads Studio, I'd like to discuss a project.")} target="_blank" rel="noopener noreferrer">Start a WhatsApp conversation ↗</a>
            </div>
            <div><h2 className="footer-heading">Explore</h2><ul className="footer-links">
              <li><Link href="/">Home</Link></li><li><Link href="/#services">Services</Link></li><li><Link href="/industries">Industries</Link></li><li><Link href="/work">Portfolio & concepts</Link></li><li><Link href="/how-it-works">How it works</Link></li><li><Link href="/blog">Insights</Link></li><li><Link href="/faq">FAQs</Link></li><li><Link href="/about">About</Link></li><li><Link href="/contact">Contact</Link></li>
            </ul></div>
            <div><h2 className="footer-heading">Specialist industries</h2><ul className="footer-links">{NICHES.slice(0, 7).map((n) => <li key={n.slug}><Link href={`/niches/${n.slug}`}>{n.name}</Link></li>)}</ul></div>
            <div><h2 className="footer-heading">Contact</h2><p className="footer-muted">Based operationally in India · Working remotely worldwide.</p><a href={`mailto:${SITE.email}`}>{SITE.email}</a><p><a href={wa("Hi FixLeads Studio, I'd like to discuss a project.")} target="_blank" rel="noopener noreferrer">WhatsApp · Project enquiries</a></p><p className="footer-muted">India · International clients welcome</p><p><Link href="/privacy-policy">Privacy Policy</Link> · <Link href="/terms">Terms</Link></p></div>
          </div>
          <div className="wrap footer-bottom"><p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p><p>Web development · SEO · Marketing · Branding · Automation</p></div>
        </footer>
      </body>
    </html>
  );
}
