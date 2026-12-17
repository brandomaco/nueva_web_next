import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import MotionProvider from "@/components/MotionProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import MobileCta from "@/components/MobileCta";
import Analytics from "@/components/Analytics";
import { SITE } from "@/lib/site";
import "./globals.css";

const display = localFont({
  src: "./fonts/Sora-latin.woff2",
  weight: "400 700",
  variable: "--font-display",
  display: "swap",
});

const sans = localFont({
  src: "./fonts/Inter-latin.woff2",
  weight: "300 700",
  variable: "--font-sans",
  display: "swap",
});

const description = "El laboratorio donde los líderes practican el cambio: entrenamiento y consultoría en agilidad, liderazgo e IA para empresas y profesionales.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Next Idea Lab | Practica el cambio: agilidad, liderazgo e IA", template: "%s | Next Idea Lab" },
  description,
  openGraph: { type: "website", locale: "es_PE", siteName: SITE.name, description },
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  url: SITE.url,
  email: SITE.email,
  slogan: "Practica el cambio",
  logo: `${SITE.url}/images/logo.svg`,
  sameAs: [SITE.instagram, SITE.linkedin],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" data-scroll-behavior="smooth">
      <body className={`${display.variable} ${sans.variable} font-sans antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
        <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-ink">
          Saltar al contenido
        </a>
        <MotionProvider>
          <Navbar />
          <main id="contenido" className="overflow-x-clip">{children}</main>
          <Footer />
          <WhatsAppButton />
          <MobileCta />
        </MotionProvider>
        <Analytics />
        {/* Cloudflare Web Analytics: cuenta visitas sin cookies, por eso no pide consentimiento. El token es público. */}
        {process.env.NODE_ENV === "production" && (
          <Script
            type="module"
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon='{"token": "4cedd2e51aa94c6392b5ef8dd16257a1"}'
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
