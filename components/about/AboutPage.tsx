"use client";

import { useRef } from "react";
import { Navbar } from "@/components/navbar/Navbar";
import { InquiryForm } from "@/components/contact/InquiryForm";
import {
  CheckCircle2, Truck, Package, Zap,
  Thermometer, Shield, Clock, Phone, Mail, MapPin
} from "lucide-react";

const HERO_IMAGE = "/assets/images/hero-bg.png";
const OFFICE_IMAGE = "/assets/images/pak-transport-office.png";
const FLEET_IMAGE_1 = "/assets/images/fleet-placeholder.png";
const FLEET_IMAGE_2 = "/assets/images/services-placeholder.png";
const FLEET_IMAGE_3 = "/assets/images/contact-placeholder.png";

const GREEN = "#6ab04c";
const BLUE = "#4a7fa8";

const stats = [
  { value: "10+", label: "Modern Vehicles" },
  { value: "500+", label: "Tons Handled" },
  { value: "50+", label: "Dedicated Staff" },
  { value: "10+", label: "Years Experience" },
];

const services = [
  { icon: <Truck className="w-7 h-7" />, title: "Full & Part Loads", desc: "Whether you have a full truckload or a partial shipment, we provide cost-effective solutions across the country." },
  { icon: <Package className="w-7 h-7" />, title: "General Cargo", desc: "We handle a wide variety of general cargo with utmost care, ensuring safe and secure transport start to finish." },
  { icon: <Zap className="w-7 h-7" />, title: "Express Deliveries", desc: "For time-sensitive shipments, our express delivery service guarantees fast and punctual delivery to meet your deadlines." },
  { icon: <Thermometer className="w-7 h-7" />, title: "Temperature Controlled", desc: "Temperature-controlled transport solutions ensuring your perishable goods remain fresh and safe throughout transit." },
  { icon: <Shield className="w-7 h-7" />, title: "Secure Transport", desc: "Specialized transport for high-value goods adhering to strict safety and compliance standards at all times." },
  { icon: <Clock className="w-7 h-7" />, title: "24/7 Operations", desc: "Round-the-clock operations to ensure your cargo is always moving, no matter the time or day." },
];

const fleet = [
  { src: FLEET_IMAGE_1, name: "Our Fleet", desc: "Modern trucks maintained to the highest safety standards." },
  { src: FLEET_IMAGE_2, name: "Garage & Workshop", desc: "In-house servicing to keep every vehicle in peak condition." },
  { src: FLEET_IMAGE_3, name: "Depot & Terminal", desc: "Strategic locations enabling efficient route planning." },
];

const WhatsAppSVG = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const contacts = [
  { icon: <WhatsAppSVG />, label: "WhatsApp", value: "+92 300 1234567", href: "https://wa.me/923001234567", bg: "bg-green-50 border-green-100", iconColor: "text-green-600" },
  { icon: <Phone className="w-5 h-5" />, label: "Phone", value: "+92 300 1234567", href: "tel:+923001234567", bg: "bg-[#6ab04c]/10 border-[#6ab04c]/20", iconColor: "text-[#6ab04c]" },
  { icon: <Mail className="w-5 h-5" />, label: "Email", value: "info@paktransport.com", href: "mailto:info@paktransport.com", bg: "bg-[#4a7fa8]/10 border-[#4a7fa8]/20", iconColor: "text-[#4a7fa8]" },
  { icon: <MapPin className="w-5 h-5" />, label: "Address", value: "Karachi, Pakistan", href: null, bg: "bg-gray-50 border-gray-200", iconColor: "text-gray-500" },
];

export function AboutPage() {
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
            End-to-end transport solutions designed to optimize your supply chain
            and ensure every shipment arrives on schedule.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={scrollToContact}
              className="touch-manipulation rounded-md bg-primary-container px-8 py-3.5 font-label-bold text-on-primary-container shadow-lg shadow-primary/20 transition-transform active:scale-95"
            >
              Get a Free Quote
            </button>
            <button
              onClick={scrollToServices}
              className="px-8 py-3.5 rounded-md border-2 border-white text-white font-bold text-base bg-white/20 hover:bg-white hover:text-gray-900 transition-all"
            >
              Explore Services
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
                {["Years of Trusted Service", "Strong Client Relationships", "Modern Fleet Management"].map((item) => (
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
            <div className="text-center mb-14 animate-in fade-in-50 duration-700">
              <p className="font-extrabold text-base uppercase tracking-widest mb-1" style={{ color: GREEN }}>Get Started</p>
              <h2 className="font-display text-display leading-tight text-secondary text-center mb-0">
                Book a Transport
              </h2>
              <p className="text-gray-500 mt-1 max-w-xl mx-auto">Reach out for a transport quote — we'll respond as soon as we can.</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
              <div className="lg:col-span-2 space-y-4 animate-in fade-in-50 duration-700">
                {contacts.map((c) => {
                  const content = (
                    <>
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${c.iconColor} bg-white shadow-sm shrink-0`}>
                        {c.icon}
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">{c.label}</p>
                        <p className="text-sm font-semibold text-gray-800">{c.value}</p>
                      </div>
                      {c.href && <span className="ml-auto text-gray-300 text-lg">→</span>}
                    </>
                  );
                  
                  if (c.href) {
                    return (
                      <a
                        key={c.label}
                        href={c.href}
                        target={c.label === "WhatsApp" ? "_blank" : undefined}
                        rel={c.label === "WhatsApp" ? "noopener noreferrer" : undefined}
                        className={`flex items-center gap-4 px-5 py-4 rounded-2xl border ${c.bg} cursor-pointer hover:shadow-sm transition-shadow`}
                      >
                        {content}
                      </a>
                    );
                  }
                  
                  return (
                    <div
                      key={c.label}
                      className={`flex items-center gap-4 px-5 py-4 rounded-2xl border ${c.bg}`}
                    >
                      {content}
                    </div>
                  );
                })}
                <p className="text-xs text-gray-400 mt-4 pl-1">We&apos;ll respond within a few hours.</p>
              </div>

              <div className="lg:col-span-3 animate-in fade-in-50 duration-700 delay-100">
                <div className="glass-panel rounded-2xl p-8 md:p-10 shadow-2xl shadow-secondary/10">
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

