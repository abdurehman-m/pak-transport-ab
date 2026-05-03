"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { logoAsset } from "@/lib/image-assets";

export function Footer() {
  const { messages } = useLanguage();
  const { footer, images } = messages;

  return (
    <footer className="bg-surface-dim border-t border-outline/20 py-10 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Section 1: Logo */}
          <div className="flex flex-col items-start">
            <Link href="/" className="mb-4">
              <Image
                src={logoAsset.src}
                alt={images.logoAlt}
                width={320}
                height={96}
                className="h-24 w-auto object-contain"
              />
            </Link>
          </div>

          {/* Section 2: Services */}
          <div>
            <h3 className="text-lg font-semibold text-secondary mb-4">{footer.services}</h3>
            <ul className="space-y-2 text-on-surface-variant">
              {footer.serviceItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Section 3: Contact */}
          <div>
            <h3 className="text-lg font-semibold text-secondary mb-4">{footer.contact}</h3>
            <ul className="space-y-3 text-on-surface-variant">
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">phone</span>
                <a
                  href="tel:+46761900786"
                  className="hover:text-primary transition-colors"
                  aria-label="Call us"
                >
                  +46 76 190 07 86
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">chat</span>
                <a
                  href="https://wa.me/46761900786"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                  aria-label="Chat on WhatsApp"
                >
                  WhatsApp
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">location_on</span>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Sliperigatan+3,+261+35+Landskrona,+Sweden"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                  aria-label="View on Google Maps"
                >
                  Sliperigatan 3, 261 35 Landskrona, Sweden
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">mail</span>
                <a
                  href="mailto:info@paktrasportab.com"
                  className="hover:text-primary transition-colors"
                  aria-label="Email info"
                >
                  info@paktrasportab.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">mail</span>
                <a
                  href="mailto:booking@paktrasportab.com"
                  className="hover:text-primary transition-colors"
                  aria-label="Email booking"
                >
                  booking@paktrasportab.com
                </a>
              </li>
            </ul>
          </div>

          {/* Section 4: Location Map */}
          <div>
            <h3 className="text-lg font-semibold text-secondary mb-4">{footer.location}</h3>
            <div className="aspect-video w-full overflow-hidden rounded-2xl border border-outline-variant/50">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2269.123456789!2d12.840115!3d55.8633299!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4653b5dec946681b:0xa3324b108efba4ed!2zU2xpcGVyaWdhdGFuIDMsIDI2MSAzNSBMYW5kc2tyb25hLCBTd2VkZW4!5e0!3m2!1sen!2sus!4v1234567890!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Location Map"
              ></iframe>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-8 pt-8 border-t border-outline/20 text-center text-on-surface-variant">
          <p>{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}