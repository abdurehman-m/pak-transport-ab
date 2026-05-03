"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useLanguage } from "@/components/LanguageProvider";
import { logoAsset } from "@/lib/image-assets";

type NavbarProps = {
  logoAlt: string;
};

export function Navbar({ logoAlt }: NavbarProps) {
  const router = useRouter();
  const { messages } = useLanguage();
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const scrollToContact = () => {
    if (pathname === "/") {
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
        setActiveSection("contact");
        return;
      }
    }
    router.push("/#contact");
  };

  const scrollToAbout = () => {
    if (pathname === "/") {
      const aboutSection = document.getElementById("about");
      if (aboutSection) {
        aboutSection.scrollIntoView({ behavior: "smooth" });
        setActiveSection("about");
        return;
      }
    }
    router.push("/#about");
  };

  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection(null);
      return;
    }

    const sectionIds = ["about", "contact"];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    if (!sections.length) {
      setActiveSection(null);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        } else {
          setActiveSection(null);
        }
      },
      {
        rootMargin: "-40% 0px -55% 0px",
        threshold: 0.1,
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  const navItems = [
    {
      key: "about",
      label: messages.nav.about,
      activeHref: "/about",
      onClick: scrollToAbout,
      enabled: true,
    },
    {
      key: "services",
      label: messages.nav.services,
      activeHref: "/services",
      enabled: false,
    },
    {
      key: "gallery",
      label: messages.nav.gallery,
      activeHref: "/gallery",
      enabled: false,
    },
    {
      key: "terminal",
      label: messages.nav.terminal,
      activeHref: "/terminal",
      enabled: false,
    },
    {
      key: "career",
      label: messages.nav.career,
      activeHref: "/career",
      enabled: false,
    },
    {
      key: "contact",
      label: messages.nav.contact,
      activeHref: "/contact",
      onClick: scrollToContact,
      enabled: true,
    },
  ];

  const isActive = (href: string) => {
    if (pathname === "/" && href === "/about") return activeSection === "about";
    if (pathname === "/" && href === "/contact") return activeSection === "contact";
    if (href === "/") return pathname === "/";
    if (href === "/about") return pathname === "/about" || pathname.startsWith("/about");
    return pathname.startsWith(href);
  };

  return (
    <>
      <nav className="fixed top-0 z-50 w-full border-b border-white/20 bg-white/80 shadow-xl shadow-slate-900/5 backdrop-blur-lg dark:border-slate-800/30 dark:bg-slate-900/70">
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
            {navItems.map((item) => (
              <li key={item.key}>
                <button
                  type="button"
                  disabled={!item.enabled}
                  onClick={item.enabled ? item.onClick : undefined}
                  aria-disabled={!item.enabled}
                  aria-label={
                    item.enabled
                      ? item.label
                      : `${item.label}, ${messages.nav.notAvailable}`
                  }
                  className={`group relative px-4 py-3 rounded-md transition-all duration-300 ${
                    item.enabled ? "" : "cursor-not-allowed opacity-60"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 bg-primary transition-all duration-300 ${
                      item.enabled && isActive(item.activeHref)
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                  ></span>
                </button>
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-3">
            <LanguageToggle />
            <button
              type="button"
              onClick={scrollToContact}
              className="touch-manipulation rounded-full bg-primary-container px-5 py-2.5 font-label-bold text-on-primary-container shadow-lg shadow-primary/20 transition-transform active:scale-95 sm:px-6"
            >
              {messages.nav.getQuote}
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}