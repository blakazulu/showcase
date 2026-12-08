import Script from "next/script";
import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Hanken_Grotesk, IBM_Plex_Mono } from "next/font/google";
import { PROJECTS } from "@/lib/projects";
import "./globals.css";

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});
const body = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f8f7f4",
};

const COUNT = PROJECTS.length;

export const metadata: Metadata = {
  title: "Liraz Amir — Senior Front-End & Full-Stack Engineer",
  description: `Senior Front-End & Full-Stack Engineer with 7+ years in production web and .NET systems, plus ${COUNT} shipped products across native desktop, local AI, mobile, and web.`,
  metadataBase: new URL("https://showcase.esekpo.co.il"),
  openGraph: {
    title: "Liraz Amir — Senior Front-End & Full-Stack Engineer",
    description: `${COUNT} shipped products across native desktop, local AI, developer tooling, mobile, and web — designed, built, and deployed end to end.`,
    url: "https://showcase.esekpo.co.il",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Script src="/shayach-config.js" strategy="beforeInteractive" />
        <Script src="https://shayach.co.il/v1/widget.js" strategy="afterInteractive" />
        {children}
      </body>
    </html>
  );
}
