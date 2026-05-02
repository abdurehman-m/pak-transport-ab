"use client";

import { XMarkIcon } from "@heroicons/react/24/outline";
import { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { InquiryForm } from "@/components/contact/InquiryForm";
import { useLanguage } from "@/components/LanguageProvider";

type QuoteModalProps = {
  onClose: () => void;
};

export function QuoteModal({ onClose }: QuoteModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const { messages } = useLanguage();
  const { a11y } = messages;

  const handleEscape = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleEscape);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = prevOverflow;
    };
  }, [handleEscape]);

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      role="presentation"
    >
      <button
        type="button"
        className="absolute inset-0 bg-on-surface/25 backdrop-blur-md"
        aria-label={a11y.closeDialog}
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-modal-heading"
        className="glass-panel scrollbar-hide relative z-10 max-h-[min(90vh,720px)] w-full max-w-lg overflow-y-auto rounded-2xl p-8 shadow-2xl shadow-secondary/10 md:p-10"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-on-surface"
          aria-label={a11y.close}
        >
          <XMarkIcon className="h-6 w-6" aria-hidden />
        </button>
        <div className="pr-8 pt-1">
          <InquiryForm idPrefix="quote-modal" onSubmittedSuccess={onClose} />
        </div>
      </div>
    </div>,
    document.body
  );
}
