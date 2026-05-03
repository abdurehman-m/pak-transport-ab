"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { PaperAirplaneIcon } from "@heroicons/react/24/outline";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useLanguage } from "@/components/LanguageProvider";
import {
  createContactFormSchema,
  type ContactFormValues,
} from "@/lib/contact-schema";
import {
  submitContactRequest,
  SubmitContactError,
} from "@/lib/contact-submit";

const defaultFormValues: ContactFormValues = {
  name: "",
  email: "",
  company: "",
  inquiry: "",
  message: "",
  fax_number: "",
  pickupLocation: "",
  deliveryLocation: "",
  pickupDate: "",
  deliveryDate: "",
};

type SubmitBanner =
  | "idle"
  | "success"
  | "error"
  | "rateLimit"
  | "smtpNotConfigured"
  | "smtpAuthDisabled";

type InquiryFormProps = {
  idPrefix: string;
  onSubmittedSuccess?: () => void;
};

export function InquiryForm({
  idPrefix,
  onSubmittedSuccess,
}: InquiryFormProps) {
  const { messages } = useLanguage();
  const f = messages.form;

  const schema = useMemo(
    () => createContactFormSchema(f.validation),
    [f.validation]
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(schema),
    defaultValues: defaultFormValues,
    mode: "onSubmit",
  });

  const [banner, setBanner] = useState<SubmitBanner>("idle");
  const [smtpDebug, setSmtpDebug] = useState<string | null>(null);

  const onValid = async (data: ContactFormValues) => {
    setBanner("idle");
    setSmtpDebug(null);
    try {
      await submitContactRequest(data);
      reset(defaultFormValues);
      setBanner("success");
      if (onSubmittedSuccess) {
        window.setTimeout(onSubmittedSuccess, 1600);
      }
    } catch (e) {
      if (e instanceof SubmitContactError && e.code === "RATE_LIMIT") {
        setBanner("rateLimit");
      } else if (
        e instanceof SubmitContactError &&
        e.code === "NOT_CONFIGURED"
      ) {
        setBanner("smtpNotConfigured");
      } else if (
        e instanceof SubmitContactError &&
        e.code === "SMTP_AUTH_DISABLED"
      ) {
        setBanner("smtpAuthDisabled");
      } else {
        setBanner("error");
        if (e instanceof SubmitContactError && e.debug) {
          setSmtpDebug(e.debug);
        }
      }
    }
  };

  const bannerText =
    banner === "success"
      ? f.successMessage
      : banner === "rateLimit"
        ? f.rateLimitError
        : banner === "smtpNotConfigured"
          ? f.smtpNotConfigured
          : banner === "smtpAuthDisabled"
            ? f.smtpAuthDisabled
            : banner === "error"
            ? f.submitError
            : null;

  return (
    <>
      <header className="border-b border-outline-variant/50 pb-4">
        <h2
          id={`${idPrefix}-heading`}
          className="text-4xl leading-snug text-secondary"
        >
          {f.title}
        </h2>
        {f.subtitle && (
          <p className="mt-1.5 max-w-2xl text-sm leading-snug text-on-surface-variant">
            {f.subtitle}
          </p>
        )}
      </header>
      <form
        className="relative mt-6 flex flex-col gap-6 [&_label]:text-xs [&_label]:font-semibold [&_label]:uppercase [&_label]:tracking-wide [&_label]:text-on-surface-variant"
        aria-labelledby={`${idPrefix}-heading`}
        onSubmit={handleSubmit(onValid)}
        noValidate
      >
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 h-0 w-0 overflow-hidden border-0 p-0 opacity-0"
          {...register("fax_number")}
        />

        <div className="grid grid-cols-2 gap-6">
          <div className="flex min-w-0 flex-col gap-3">
            <label htmlFor={`${idPrefix}-name`}>{f.fullName}</label>
            <input
              id={`${idPrefix}-name`}
              className="h-12 w-full rounded-lg border border-outline-variant bg-white px-4 text-sm outline-none transition-all placeholder:text-on-surface-variant/50 focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder={f.phName}
              type="text"
              autoComplete="name"
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={
                errors.name ? `${idPrefix}-name-error` : undefined
              }
              {...register("name")}
            />
            {errors.name ? (
              <p
                id={`${idPrefix}-name-error`}
                className="text-xs text-error"
                role="alert"
              >
                {errors.name.message}
              </p>
            ) : null}
          </div>
          <div className="flex min-w-0 flex-col gap-3">
            <label htmlFor={`${idPrefix}-email`}>{f.email}</label>
            <input
              id={`${idPrefix}-email`}
              className="h-12 w-full rounded-lg border border-outline-variant bg-white px-4 text-sm outline-none transition-all placeholder:text-on-surface-variant/50 focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder={f.phEmail}
              type="email"
              autoComplete="email"
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={
                errors.email ? `${idPrefix}-email-error` : undefined
              }
              {...register("email")}
            />
            {errors.email ? (
              <p
                id={`${idPrefix}-email-error`}
                className="text-xs text-error"
                role="alert"
              >
                {errors.email.message}
              </p>
            ) : null}
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <label htmlFor={`${idPrefix}-company`}>
            {f.company}{" "}
            <span className="font-medium normal-case tracking-normal text-on-surface-variant/70">
              {f.companyOptional}
            </span>
          </label>
          <input
            id={`${idPrefix}-company`}
            className="h-12 w-full rounded-lg border border-outline-variant bg-white px-4 text-sm outline-none transition-all placeholder:text-on-surface-variant/50 focus:border-primary focus:ring-1 focus:ring-primary"
            placeholder={f.phCompany}
            type="text"
            autoComplete="organization"
            {...register("company")}
          />
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="text-lg font-semibold text-secondary">{f.shipmentDetails}</h3>
          <div className="flex flex-col gap-3">
            <label htmlFor={`${idPrefix}-inquiry`}>{f.inquiry}</label>
            <input
              id={`${idPrefix}-inquiry`}
              type="text"
              className="h-12 w-full rounded-lg border border-outline-variant bg-white px-4 text-sm outline-none transition-all placeholder:text-on-surface-variant/50 focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder={f.phInquiry}
              maxLength={120}
              aria-invalid={errors.inquiry ? true : undefined}
              aria-describedby={
                errors.inquiry ? `${idPrefix}-inquiry-error` : undefined
              }
              {...register("inquiry")}
            />
            {errors.inquiry ? (
              <p
                id={`${idPrefix}-inquiry-error`}
                className="text-xs text-error"
                role="alert"
              >
                {errors.inquiry.message}
              </p>
            ) : null}
          </div>
          <div className="flex flex-col gap-3">
            <label htmlFor={`${idPrefix}-message`}>{f.details}</label>
            <textarea
              id={`${idPrefix}-message`}
              className="min-h-[7rem] w-full resize-y rounded-lg border border-outline-variant bg-white px-4 py-3 text-sm leading-snug outline-none transition-all placeholder:text-on-surface-variant/50 focus:border-primary focus:ring-1 focus:ring-primary"
              placeholder={f.phMessage}
              rows={4}
              aria-invalid={errors.message ? true : undefined}
              aria-describedby={
                errors.message ? `${idPrefix}-message-error` : undefined
              }
              {...register("message")}
            />
            {errors.message ? (
              <p
                id={`${idPrefix}-message-error`}
                className="text-xs text-error"
                role="alert"
              >
                {errors.message.message}
              </p>
            ) : null}
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="flex flex-col gap-3">
              <label htmlFor={`${idPrefix}-pickupLocation`}>{f.pickupLocation}</label>
              <input
                id={`${idPrefix}-pickupLocation`}
                className="h-12 w-full rounded-lg border border-outline-variant bg-white px-4 text-sm outline-none transition-all placeholder:text-on-surface-variant/50 focus:border-primary focus:ring-1 focus:ring-primary"
                placeholder={f.phPickupLocation}
                type="text"
                {...register("pickupLocation")}
              />
            </div>
            <div className="flex flex-col gap-3">
              <label htmlFor={`${idPrefix}-deliveryLocation`}>{f.deliveryLocation}</label>
              <input
                id={`${idPrefix}-deliveryLocation`}
                className="h-12 w-full rounded-lg border border-outline-variant bg-white px-4 text-sm outline-none transition-all placeholder:text-on-surface-variant/50 focus:border-primary focus:ring-1 focus:ring-primary"
                placeholder={f.phDeliveryLocation}
                type="text"
                {...register("deliveryLocation")}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="flex flex-col gap-3">
              <label htmlFor={`${idPrefix}-pickupDate`}>{f.pickupDate}</label>
              <input
                id={`${idPrefix}-pickupDate`}
                className="h-12 w-full rounded-lg border border-outline-variant bg-white px-4 text-sm outline-none transition-all placeholder:text-on-surface-variant/50 focus:border-primary focus:ring-1 focus:ring-primary"
                placeholder={f.phPickupDate}
                type="date"
                {...register("pickupDate")}
              />
            </div>
            <div className="flex flex-col gap-3">
              <label htmlFor={`${idPrefix}-deliveryDate`}>{f.deliveryDate}</label>
              <input
                id={`${idPrefix}-deliveryDate`}
                className="h-12 w-full rounded-lg border border-outline-variant bg-white px-4 text-sm outline-none transition-all placeholder:text-on-surface-variant/50 focus:border-primary focus:ring-1 focus:ring-primary"
                placeholder={f.phDeliveryDate}
                type="date"
                {...register("deliveryDate")}
              />
            </div>
          </div>
        </div>

        {bannerText ? (
          <div>
            <p
              role={banner === "success" ? "status" : "alert"}
              className={
                banner === "success"
                  ? "text-sm text-on-surface-variant"
                  : "text-sm text-error"
              }
            >
              {bannerText}
            </p>
            {smtpDebug && process.env.NODE_ENV === "development" ? (
              <p className="mt-2 break-all font-mono text-xs text-on-surface-variant">
                {smtpDebug}
              </p>
            ) : null}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className="mt-2 flex h-14 w-full items-center justify-center gap-2 rounded-full bg-primary-container px-6 text-sm font-semibold uppercase tracking-widest text-on-primary-container shadow-md shadow-primary/15 transition-transform active:scale-[0.99]"
        >
          <span>{isSubmitting ? f.sending : f.submit}</span>
          <PaperAirplaneIcon className="h-4 w-4 shrink-0" aria-hidden />
        </button>
      </form>
    </>
  );
}
