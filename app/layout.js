import "./globals.css";
import Link from "next/link";
import { Bricolage_Grotesque, Manrope } from "next/font/google";
import { SITE, wa } from "../lib/site";
const head = Bricolage_Grotesque({ subsets: ["latin"], variable: "--f-head" });
const body = Manrope({ subsets: ["latin"], variable: "--f-body" });
export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `Website design for UAE home-service companies | ${SITE.name}`, template: `%s | ${SITE.name}` },
  description: "Fast mobile websites with service pages, click-to-call, WhatsApp enquiries and local SEO for AC, plumbing, pest control and cleaning companies in the UAE.",
  alternates: { canonical: "/" },
  openGraph: { locale: "en_AE", type: "website", siteName: SITE.name },
};
const ld = { "@context": "https://schema.org", "@type": "ProfessionalService", name: SITE.name, url: SITE.url, email: SITE.email, areaServed: { "@type": "Country", name: "United Arab Emirates" }, description: "Remote web design and local SEO studio for UAE home-service companies." };
export default function Root({ children }) {
  return (
    <html lang="en-AE" className={`${head.variable} ${body.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <header className="bar"><div className="wrap row">
          <Link href="/" className="logo">{SITE.name}</Link>
          <nav><Link href="/#niches">Industries</Link><Link href="/#pricing">Pricing</Link><Link href="/#faq">FAQ</Link>
            <a className="btn sm" href={wa("Hi, I'd like a free website review.")}>Free review</a></nav>
        </div></header>
        <main>{children}</main>
        <footer><div className="wrap">
          <p>{SITE.name} is a remote web studio serving businesses across the UAE.</p>
          <p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
        </div></footer>
        <a
          href={wa("Hi FixLeads Studio, I'd like to discuss a website or SEO project.")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with FixLeads Studio on WhatsApp"
          title="Chat with us on WhatsApp"
          style={{ position: "fixed", right: 20, bottom: 20, zIndex: 60, width: 58, height: 58, borderRadius: "50%", background: "#25D366", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 5px 18px rgba(0,0,0,.22)" }}
        >
          <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.87.5 3.62 1.36 5.13L2 22l5.13-1.44a9.86 9.86 0 0 0 4.91 1.31h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm5.79 14.13c-.24.68-1.4 1.3-1.94 1.35-.5.05-1.02.24-3.43-.72-2.9-1.15-4.77-4.12-4.91-4.31-.14-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.02-2.41.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.83 2 .9 2.15.07.15.12.32.02.51-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.15.46.13.63-.08.17-.2.72-.84.91-1.13.19-.29.39-.24.65-.14.27.15 1.69.8 1.98.94.27.14.46.22.55.34.07.13.07.75-.17 1.43z" />
          </svg>
        </a>
      </body>
    </html>
  );
}
