"use client";

import { useRef } from "react";
import { Navbar } from "@/components/navbar/Navbar";
import { InquiryForm } from "@/components/contact/InquiryForm";
import { FaWhatsapp } from "react-icons/fa";
import Image from "next/image";
import { CheckCircle2, Phone, Mail, MapPin } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

const HERO_IMAGE = "/assets/images/hero-bg.png";
const OFFICE_IMAGE = "/assets/images/pak-transport-office.png";

const GREEN = "#6ab04c";
const BLUE = "#4a7fa8";

export function AboutPage() {
  const { messages } = useLanguage();
  const { hero, page } = messages;
  const { aboutSection, contactSection, contactInfo } = page;

  const contacts = [
    {
      icon: FaWhatsapp,
      title: contactInfo.whatsapp,
      value: "+46 76 190 07 86",
      href: "https://wa.me/46761900786",
      openNew: true,
      clickable: true,
    },
    {
      icon: Phone,
      title: contactInfo.phone,
      value: "+46 76 190 07 86",
      href: "tel:+46761900786",
      openNew: false,
      clickable: true,
    },
    {
      icon: Mail,
      title: contactInfo.email,
      value: "info@paktrasportab.com",
      href: "mailto:info@paktrasportab.com",
      openNew: false,
      clickable: true,
    },
    {
      icon: MapPin,
      title: contactInfo.address,
      value: "Sliperigatan 3, 261 35 Landskrona, Sweden",
      href: "https://www.google.com/maps/search/?api=1&query=Sliperigatan+3,+261+35+Landskrona,+Sweden",
      openNew: true,
      clickable: true,
    },
  ];
  const contactRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const scrollToContact = () => contactRef.current?.scrollIntoView({ behavior: "smooth" });
  const scrollToServices = () => servicesRef.current?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="min-h-screen bg-surface font-body">
      <Navbar logoAlt="Pak Transport logo" />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden pt-20">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${HERO_IMAGE})`,
            backgroundAttachment: "fixed",
          }}
        >
          <div className="absolute inset-0 bg-gray-900/60" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <svg viewBox="0 0 1440 80" className="w-full" preserveAspectRatio="none" style={{ height: "80px" }}>
            <polygon points="0,80 1440,80 1440,0" fill="#f9fbea" />
          </svg>
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm mb-6">
            <span className="text-white text-sm font-semibold tracking-widest uppercase">
              DRIVEN BY PRECISION • BUILT FOR RELIABILITY • FOCUSED ON YOU
            </span>
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight text-white mb-4">
            Reliable &amp; Efficient<br />
            <span className="text-primary-container">Transport Excellence</span>
          </h1>
          <p className="text-gray-200 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            {hero.body}
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={scrollToContact}
              className="touch-manipulation rounded-md bg-primary-container px-8 py-3.5 font-label-bold text-on-primary-container shadow-lg shadow-primary/20 transition-transform active:scale-95"
            >
              {hero.primaryCta}
            </button>
            <button
              onClick={scrollToServices}
              className="px-8 py-3.5 rounded-md border-2 border-white text-white font-bold text-base bg-white/20 hover:bg-white hover:text-gray-900 transition-all"
            >
              {hero.secondaryCta}
            </button>
          </div>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────────────────────── */}
      <section id="about" className="-mt-8 bg-transparent pb-10 pt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
          <p className="font-extrabold text-base uppercase tracking-widest mb-1 text-center" style={{ color: GREEN }}>
            Who We Are
          </p>
          <h2 className="font-display text-display leading-tight text-secondary text-center mb-12">
            <span className="inline-flex items-center justify-center gap-3">
              About
              <img src="/logo.png" alt="PAK Transport logo" className="inline-block h-20 w-auto" />
            </span>
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div className="animate-in fade-in-50 duration-700">
              <h3 className="text-xl font-bold text-secondary mb-4">Our Story</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                PAK Transport was founded with a clear vision — to deliver trust and reliability on every road. Starting with a small fleet, we have grown into a professional transport and logistics company serving clients across Sweden and beyond.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Our mission is to provide seamless, dependable transport services, ensuring your cargo reaches its destination safely and on time. We combine modern fleet management with a personal touch to meet and exceed your expectations.
              </p>
              <ul className="space-y-3 mb-8">
                {["10+ Years of Trusted Service", "Strong Client Relationships", "Modern Fleet Management"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-700">
                    <CheckCircle2 className="w-5 h-5 shrink-0" style={{ color: GREEN }} />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-sm font-semibold">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                Website Under Development
              </div>
            </div>
            <div className="relative animate-in fade-in-50 duration-700 delay-100">
              <img src={OFFICE_IMAGE} alt="PAK Transport Office" className="w-full h-80 object-cover rounded-2xl shadow-lg" />
              <div className="absolute -bottom-4 -left-4 w-24 h-24 rounded-2xl -z-10" style={{ backgroundColor: GREEN }} />
              <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full -z-10" style={{ backgroundColor: `${BLUE}33` }} />
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ──────────────────────────────────────────────────────── */}
      <div ref={contactRef}>
        <section id="contact" className="py-10 bg-transparent border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
            <div className="text-center mb-14">
              <p className="font-extrabold text-base uppercase tracking-widest mb-1" style={{ color: GREEN }}>
                {contactSection.label}
              </p>
              <h2 className="font-display text-display leading-tight text-secondary text-center mb-0">
                {contactSection.heading}
              </h2>
              <p className="text-gray-500 mt-1 max-w-xl mx-auto">{contactSection.body}</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
              <div className="lg:col-span-2 flex flex-col gap-4">

                <div className="bg-white/40 backdrop-blur-lg border-2 border-white/30 p-8 rounded-2xl shadow-2xl shadow-black/20">
                  <div className="relative w-full max-w-sm h-40 mb-3">
                    <Image
                      src="/logo.png"
                      alt="PAK Transport"
                      fill
                      className="object-contain"
                    />
                  </div>

                  {/* Elegant Separator */}
                  <div className="flex items-center justify-center mb-4 px-8">
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#9acd32]/30 to-transparent" />
                    <div className="mx-4">
                      <div className="w-2 h-2 rounded-full bg-[#9acd32]/50 animate-pulse" />
                    </div>
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#9acd32]/30 to-transparent" />
                  </div>

                  <p className="text-gray-600 text-center italic text-lg max-w-md">
                    Reliable & Efficient Transport Excellence
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {contacts.map((item) => {
                    const content = (
                      <div className="flex flex-col items-center text-center p-6 h-full">
                        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#9acd32] to-[#7ab02a] flex items-center justify-center mb-4">
                          <item.icon className="w-6 h-6 text-white" />
                        </div>
                        <h4 className="font-semibold text-secondary mb-2">{item.title}</h4>
                        <p className="text-gray-600 text-sm">{item.value}</p>
                      </div>
                    );

                    return item.clickable ? (
                      <a
                        key={item.title}
                        href={item.href}
                        target={item.title === 'WhatsApp' || item.title === 'Address' ? '_blank' : undefined}
                        rel={item.title === 'WhatsApp' || item.title === 'Address' ? 'noopener noreferrer' : undefined}
                        className="bg-white/20 backdrop-blur-lg rounded-none border border-[#9acd32]/40 shadow-sm hover:border-[#9acd32] hover:bg-white/25 hover:shadow-md transition-all duration-300 cursor-pointer"
                      >
                        {content}
                      </a>
                    ) : (
                      <div
                        key={item.title}
                        className="bg-white/20 backdrop-blur-lg rounded-none border border-[#9acd32]/40 shadow-sm hover:border-[#9acd32] hover:bg-white/25 hover:shadow-md transition-all duration-300"
                      >
                        {content}
                      </div>
                    );
                  })}
                </div>
                <div className="flex justify-center mt-6">
                  <a
                    href="mailto:booking@paktrasportab.com"
                    className="bg-white/20 backdrop-blur-lg rounded-none border border-[#9acd32]/40 shadow-sm hover:border-[#9acd32] hover:bg-white/25 hover:shadow-md transition-all duration-300 cursor-pointer px-6 py-4 flex flex-col items-center text-center"
                  >
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#9acd32] to-[#7ab02a] flex items-center justify-center mb-4">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="font-semibold text-secondary mb-2">{contactSection.bookingTitle}</h4>
                    <p className="text-gray-600 text-sm">{contactSection.bookingEmail}</p>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-3">
                <div className="bg-white/40 backdrop-blur-lg border-2 border-white/30 rounded-2xl p-8 md:p-10 shadow-2xl shadow-black/20">
                  <InquiryForm idPrefix="about" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

