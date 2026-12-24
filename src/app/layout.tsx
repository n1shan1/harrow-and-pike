import type { Metadata, Viewport } from "next";
import { Besley, Libre_Franklin } from "next/font/google";
import Link from "next/link";
import { Nav } from "@/components/nav";
import { DESCRIPTION, MAKER, NAME, PAGES, PHONE, SITE_URL, TITLE } from "@/content/site";
import "./globals.css";

const head = Besley({ variable: "--font-besley", subsets: ["latin"] });
const body = Libre_Franklin({ variable: "--font-franklin", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: `%s | ${NAME}` },
  description: DESCRIPTION,
  openGraph: { siteName: NAME, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#e5e3dd" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={`${head.variable} ${body.variable}`}>
      <body>
        <a href="#content" className="skip">Skip to the content</a>
        <header className="site-head wrap">
          <Link href="/" className="wordmark" aria-label={`${NAME}, home`}>
            {/* The mark is a roof with an 8 in 12 slope, like every angle on this site. */}
            <svg viewBox="0 0 48 22" width="48" height="22" aria-hidden="true"><path d="M2 19 24 4.3 46 19" fill="none" stroke="currentColor" strokeWidth="5" /></svg>
            <span>Harrow &amp; Pike</span>
          </Link>
          <Nav />
          <a href={PHONE.href} className="head-call">{PHONE.text}</a>
        </header>
        <main id="content" tabIndex={-1}>{children}</main>
        <footer className="site-foot">
          <div className="wrap">
            <div>
              <p className="wordmark">Harrow &amp; Pike Roofing</p>
              <p>Columbus, Ohio, and ten towns around it</p>
              <p><a href={PHONE.href}>{PHONE.text}</a></p>
            </div>
            <nav aria-label="Footer"><ul>{[...PAGES, ["/inspection", "Request an inspection"], ["/privacy", "Privacy"]].map(([href, name]) => <li key={href}><Link href={href}>{name}</Link></li>)}</ul></nav>
            <p className="concept"><strong>Concept project.</strong> Harrow &amp; Pike is an invented company, the phone number is not real, and every picture was made on a computer. Website by <a href={MAKER.href}>{MAKER.name}</a>.</p>
          </div>
        </footer>
        <nav aria-label="Quick contact" className="call-bar">
          <a href={PHONE.href}>Call</a>
          <Link href="/inspection">Request an inspection</Link>
        </nav>
      </body>
    </html>
  );
}
