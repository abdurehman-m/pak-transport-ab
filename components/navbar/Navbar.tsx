"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";
import { usePathname } from "next/navigation";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useLanguage } from "@/components/LanguageProvider";
import { logoAsset } from "@/lib/image-assets";
import { QuoteModal } from "@/components/contact/QuoteModal";

type NavbarProps = {
  logoAlt: string;
};

export function Navbar({ logoAlt }: NavbarProps) {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const closeQuote = useCallback(() => setQuoteOpen(false), []);
  const { messages } = useLanguage();
  const pathname = usePathname();

  // Check if a route is active
  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href === '/about') return pathname === '/' || pathname.startsWith('/about');
    return pathname.startsWith(href);
  };

  return (
    <>
      <nav className="fixed top-0 z-50 w-full border-b border-white/20 bg-white/70 shadow-xl shadow-slate-900/5 backdrop-blur-lg dark:border-slate-800/30 dark:bg-slate-900/70">
        <div className="flex h-20 w-full min-w-0 max-w-full items-center justify-between gap-2 px-4 sm:gap-4 sm:px-8">
          <Link href="/" className="flex min-w-0 shrink-0 items-center">
            <Image
              src={logoAsset.src}
              alt={logoAlt}
              width={300}
              height={88}
              unoptimized
              className="h-16 w-auto max-w-[350px] object-contain object-left"
              priority
            />
          </Link>
          <ul className="hidden md:flex shrink-0 items-center gap-8 text-base font-medium">
            <li>
              <Link
                href="/about"
                className="group relative px-4 py-3 rounded-md transition-all duration-300"
              >
                About
                <span className={`absolute bottom-0 left-0 h-0.5 bg-primary transition-all duration-300 ${
                  isActive('/about') ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </Link>
            </li>
            <li>
              <Link
                href="/services"
                className="group relative px-4 py-3 rounded-md transition-all duration-300"
              >
                Services
                <span className={`absolute bottom-0 left-0 h-0.5 bg-primary transition-all duration-300 ${
                  isActive('/services') ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </Link>
            </li>
            <li>
              <Link
                href="/gallery"
                className="group relative px-4 py-3 rounded-md transition-all duration-300"
              >
                Gallery
                <span className={`absolute bottom-0 left-0 h-0.5 bg-primary transition-all duration-300 ${
                  isActive('/gallery') ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </Link>
            </li>
            <li>
              <Link
                href="/terminal"
                className="group relative px-4 py-3 rounded-md transition-all duration-300"
              >
                Terminal
                <span className={`absolute bottom-0 left-0 h-0.5 bg-primary transition-all duration-300 ${
                  isActive('/terminal') ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </Link>
            </li>
            <li>
              <Link
                href="/career"
                className="group relative px-4 py-3 rounded-md transition-all duration-300"
              >
                Career
                <span className={`absolute bottom-0 left-0 h-0.5 bg-primary transition-all duration-300 ${
                  isActive('/career') ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="group relative px-4 py-3 rounded-md transition-all duration-300"
              >
                Contact
                <span className={`absolute bottom-0 left-0 h-0.5 bg-primary transition-all duration-300 ${
                  isActive('/contact') ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </Link>
            </li>
          </ul>
          <div className="flex shrink-0 items-center gap-3">
            <LanguageToggle />
            <button
              type="button"
              onClick={() => setQuoteOpen(true)}
              className="touch-manipulation rounded-full bg-primary-container px-5 py-2.5 font-label-bold text-on-primary-container shadow-lg shadow-primary/20 transition-transform active:scale-95 sm:px-6"
            >
              {messages.nav.getQuote}
            </button>
          </div>
        </div>
      </nav>
      {quoteOpen ? <QuoteModal onClose={closeQuote} /> : null}
    </>
  );
}
