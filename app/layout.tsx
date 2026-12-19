import type { Metadata } from "next";
import localFont from "next/font/local";
import { header, hero, nav } from "@/data/resort";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";
import "./sections.css";
import "./forms.css";
import "./desktop.css";

const sans = localFont({
  src: "../public/fonts/dm-sans.woff2",
  weight: "100 1000",
  variable: "--sans",
});
const display = localFont({
  src: "../public/fonts/urbanist.woff2",
  weight: "100 900",
  variable: "--display",
});
const bodyFont = localFont({
  src: "../public/fonts/manrope.woff2",
  weight: "200 800",
  variable: "--body",
});
const serif = localFont({
  src: "../public/fonts/libre-caslon-text.woff2",
  weight: "700",
  variable: "--serif",
});
export const metadata: Metadata = {
  title: { default: header.logoAlt, template: "%s | " + header.logoAlt },
  description: [hero.headingLine1, hero.headingLine2, hero.subtitle].join(" "),
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={[sans.variable, display.variable, bodyFont.variable, serif.variable].join(" ")}
    >
      <body id="top">
        <a className="skip" href="#main">
          {nav.skip}
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
