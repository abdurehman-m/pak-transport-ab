import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Footer } from "@/components/ui/Footer";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "PAK Transport AB — Transport services across Sweden",
    template: "%s | PAK Transport AB",
  },
  description:
    "PAK Transport AB is based in Landskrona, Sweden and provides transport services across Sweden. Request a quote and get reliable, professional transport.",
  icons: {
    icon: "/favicon.png",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "PAK Transport AB",
    title: "PAK Transport AB — Transport services across Sweden",
    description:
      "Based in Landskrona, Sweden. Providing transport services all over Sweden. Request a quote today.",
    images: [
      {
        url: "/logo.png",
        width: 300,
        height: 88,
        alt: "PAK Transport AB logo",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "PAK Transport AB — Transport services across Sweden",
    description:
      "Based in Landskrona, Sweden. Providing transport services all over Sweden. Request a quote today.",
    images: ["/logo.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0b3b5a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteUrl = getSiteUrl();

  const localBusinessLd = {
    "@context": "https://schema.org",
    "@type": "TransportationService",
    name: "PAK Transport AB",
    url: siteUrl,
    logo: `${siteUrl}/logo.png`,
    image: [`${siteUrl}/logo.png`],
    areaServed: [{ "@type": "Country", name: "Sweden" }],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Landskrona",
      addressCountry: "SE",
    },
  };

  return (
    <html lang="en" className="light scrollbar-hide">
      <body
        className={`${inter.variable} scrollbar-hide font-body-md bg-surface text-on-surface overflow-x-hidden selection:bg-primary-container selection:text-on-primary-container antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessLd),
          }}
        />
        <LanguageProvider>
          {children}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
