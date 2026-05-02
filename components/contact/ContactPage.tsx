"use client";

import Image from "next/image";
import { InquiryForm } from "@/components/contact/InquiryForm";
import { Navbar } from "@/components/navbar/Navbar";
import { galleryAssets } from "@/lib/image-assets";
import { useLanguage } from "@/components/LanguageProvider";

export function ContactPage() {
  const { messages } = useLanguage();
  const { hero, footer, images } = messages;

  const galleryWithAlt = galleryAssets.map((asset, i) => ({
    ...asset,
    alt: images.gallery[i] ?? asset.alt,
  }));

  return (
    <>
      <Navbar logoAlt={images.logoAlt} />
      <main className="mx-auto max-w-7xl px-margin pb-xl pt-32">
        <div className="grid grid-cols-1 items-start gap-gutter lg:grid-cols-12 lg:gap-lg">
          <div className="flex flex-col gap-lg lg:col-span-7">
            <div className="flex flex-col gap-sm">
              <span className="font-label-bold uppercase tracking-widest text-primary">
                {hero.kicker}
              </span>
              <h1 className="font-display text-display leading-tight text-secondary">
                {hero.lineBeforeHighlight}{" "}
                <span className="rounded-lg bg-on-primary-container px-2 text-primary-container">
                  {hero.highlight}
                </span>
              </h1>
              <p className="max-w-xl font-body-lg text-on-surface-variant">
                {hero.body}
              </p>
            </div>
            <div className="grid h-[500px] grid-cols-12 gap-0 divide-x divide-outline-variant/70 shadow-lg">
              <div className="group relative col-span-7 min-h-0 overflow-hidden bg-surface">
                <Image
                  src={galleryWithAlt[3].src}
                  alt={galleryWithAlt[3].alt}
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  priority
                />
              </div>
              <div className="col-span-5 grid min-h-0 grid-rows-3 gap-0 divide-y divide-outline-variant/70">
                {[galleryWithAlt[0], galleryWithAlt[1], galleryWithAlt[2]].map(
                  (asset) => (
                    <div
                      key={asset.src}
                      className="group relative min-h-0 overflow-hidden bg-surface"
                    >
                      <Image
                        src={asset.src}
                        alt={asset.alt}
                        fill
                        unoptimized
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 1024px) 100vw, 40vw"
                      />
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
          <div
            id="quote"
            className="scroll-mt-28 lg:sticky lg:top-28 lg:col-span-5"
          >
            <div className="glass-panel rounded-2xl p-8 md:p-12 shadow-2xl shadow-secondary/10">
              <InquiryForm idPrefix="quote" />
            </div>
          </div>
        </div>
      </main>
      <footer className="w-full border-t border-white/10 bg-slate-50/50 backdrop-blur-md dark:border-slate-800/50 dark:bg-slate-950/50">
        <div className="flex flex-col items-center justify-between gap-4 px-8 py-12 md:flex-row">
          <p className="font-inter text-xs text-slate-500 dark:text-slate-400">
            {footer.copyright}
          </p>
          <div className="flex gap-6">
            <a
              className="font-inter text-xs text-slate-400 transition-colors hover:text-slate-900 dark:hover:text-white"
              href="#"
            >
              {footer.privacy}
            </a>
            <a
              className="font-inter text-xs text-slate-400 transition-colors hover:text-slate-900 dark:hover:text-white"
              href="#"
            >
              {footer.terms}
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
