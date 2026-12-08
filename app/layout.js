import { Manrope, Syne } from "next/font/google";
import "./globals.css";
import "./modern.css";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import ProActOnly from "../components/ProActOnly";
import StructuredData from "../components/StructuredData";
import { organizationSchema, siteUrl, websiteSchema } from "../lib/seo";

const headingFont = Syne({
  subsets: ["latin"],
  variable: "--font-heading",
});

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

const siteName = "ProAct";
const description =
  "Strategic holistic activations for brands that need sharper positioning, stronger customer connection, and measurable growth.";
const keywords = [
  "branding agency Oman",
  "brand strategy Oman",
  "brand development Oman",
  "brand activation Oman",
  "brand consultancy Muscat",
  "corporate branding Oman",
  "brand positioning Oman",
];

export const metadata = {
  title: {
    default: `${siteName} | Strategic Holistic Activations`,
    template: `%s | ${siteName}`,
  },
  description,
  keywords,
  verification: {
    google: "-2ObHjOWfgPqxFbrsvGKZCORNHfh3l6BpfdQq_4Z3N8",
  },
  icons: {
    icon: "/assets/images/favicon/favicon.png",
  },
  metadataBase: new URL(siteUrl),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${headingFont.variable} ${bodyFont.variable}`}>
        <StructuredData data={{ "@context": "https://schema.org", "@graph": [organizationSchema, websiteSchema] }} />
        <div className="site-shell">
          <div className="site-shell__glow site-shell__glow--one" />
          <div className="site-shell__glow site-shell__glow--two" />
          <ProActOnly><SiteHeader /></ProActOnly>
          <main>{children}</main>
          <ProActOnly><SiteFooter /></ProActOnly>
        </div>
      </body>
    </html>
  );
}
