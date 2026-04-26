import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "PAK Transport — Where trust drives the journey",
  description:
    "PAK Transport is expanding its fleet and operational capacity. Coming soon.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light scrollbar-hide">
      <body
        className={`${inter.variable} scrollbar-hide font-body-md bg-surface text-on-surface overflow-x-hidden selection:bg-primary-container selection:text-on-primary-container antialiased`}
      >
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
