export type Locale = "en" | "sv";

export type Messages = {
  nav: { getQuote: string };
  langToggle: {
    groupAria: string;
    en: string;
    sv: string;
    /** Mobile pill shows the *other* language; aria describes the tap action. */
    mobileSwitchToEn: string;
    mobileSwitchToSv: string;
  };
  hero: {
    kicker: string;
    lineBeforeHighlight: string;
    highlight: string;
    body: string;
  };
  form: {
    title: string;
    subtitle: string;
    fullName: string;
    email: string;
    company: string;
    companyOptional: string;
    inquiry: string;
    details: string;
    submit: string;
    sending: string;
    successMessage: string;
    submitError: string;
    smtpNotConfigured: string;
    smtpAuthDisabled: string;
    rateLimitError: string;
    phName: string;
    phEmail: string;
    phCompany: string;
    phInquiry: string;
    phMessage: string;
    validation: {
      nameRequired: string;
      emailRequired: string;
      emailInvalid: string;
      inquiryRequired: string;
      messageRequired: string;
      messageMin: string;
    };
  };
  footer: { copyright: string; privacy: string; terms: string };
  a11y: { closeDialog: string; close: string };
  images: {
    logoAlt: string;
    gallery: [string, string, string, string];
  };
};

export const en: Messages = {
  nav: { getQuote: "Get a Quote" },
  langToggle: {
    groupAria: "Site language",
    en: "EN",
    sv: "SV",
    mobileSwitchToEn: "Switch to English",
    mobileSwitchToSv: "Switch to Swedish",
  },
  hero: {
    kicker: "Coming Soon",
    lineBeforeHighlight: "Website Under",
    highlight: "Development",
    body: "We are fine-tuning our digital infrastructure to bring you a seamless experience. Feel free to contact us through contact form.",
  },
  form: {
    title: "Inquiries & Quotes",
    subtitle:
      "Reach out for a transport quote — we'll respond as soon as we can.",
    fullName: "Full name",
    email: "Email",
    company: "Company",
    companyOptional: "optional",
    inquiry: "Subject / inquiry type",
    details: "Details",
    submit: "Submit inquiry",
    sending: "Sending...",
    successMessage:
      "Thank you. We received your inquiry and will respond soon.",
    submitError: "Something went wrong. Please try again.",
    smtpNotConfigured:
      "The server cannot send email yet. Put SMTP settings in .env.local in the project root, then stop and restart npm run dev.",
    smtpAuthDisabled:
      "Microsoft 365 has SMTP sign-in turned off for your organization. An admin must turn on Authenticated SMTP for this mailbox (or the whole org). See https://aka.ms/smtp_auth_disabled",
    rateLimitError: "Too many attempts. Please wait and try again later.",
    phName: "John Doe",
    phEmail: "you@company.com",
    phCompany: "Company name",
    phInquiry: "e.g. FTL quote, warehouse move",
    phMessage: "Route, cargo, dates, special requirements…",
    validation: {
      nameRequired: "Please enter your full name.",
      emailRequired: "Please enter your email.",
      emailInvalid: "Please enter a valid email address.",
      inquiryRequired: "Please enter a subject or inquiry type.",
      messageRequired: "Please enter details for your inquiry.",
      messageMin: "Details must be at least 10 characters.",
    },
  },
  footer: {
    copyright: "© 2026 PAK Transport AB - Where trust drives the journey.",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
  },
  a11y: {
    closeDialog: "Close quote dialog",
    close: "Close",
  },
  images: {
    logoAlt:
      "[Placeholder] PAK Transport company logo — add logo.png in public/assets/images/",
    gallery: [
      "[Placeholder] Gallery image 1 — add image-1.png",
      "[Placeholder] Gallery image 2 — add image-2.png",
      "[Placeholder] Gallery image 3 — add image-3.png",
      "[Placeholder] Gallery image 4 — add image-4.png",
    ],
  },
};

export const sv: Messages = {
  nav: { getQuote: "Få en offert" },
  langToggle: {
    groupAria: "Språk på webbplatsen",
    en: "EN",
    sv: "SV",
    mobileSwitchToEn: "Byt till engelska",
    mobileSwitchToSv: "Byt till svenska",
  },
  hero: {
    kicker: "Kommer snart",
    lineBeforeHighlight: "Webbplats under",
    highlight: "utveckling",
    body: "Vi finjusterar vår digitala infrastruktur för att ge dig en smidig upplevelse. Kontakta oss gärna via kontaktformuläret.",
  },
  form: {
    title: "Förfrågningar & offerter",
    subtitle:
      "Hör av er för en transportoffert — vi återkommer så snart vi kan.",
    fullName: "Fullständigt namn",
    email: "E-post",
    company: "Företag",
    companyOptional: "valfritt",
    inquiry: "Ämne / typ av förfrågan",
    details: "Detaljer",
    submit: "Skicka förfrågan",
    sending: "Skickar...",
    successMessage:
      "Tack. Vi har tag emot din förfrågan och återkommer snart.",
    submitError: "Något gick fel. Försök igen.",
    smtpNotConfigured:
      "Servern kan inte skicka e-post ännu. Lägg SMTP-inställningar i .env.local i projektets rot, stoppa och starta sedan npm run dev igen.",
    smtpAuthDisabled:
      "Microsoft 365 har SMTP-inloggning avstängd för er organisation. En administratör måste slå på Authenticated SMTP för den här brevlådan (eller hela organisationen). Se https://aka.ms/smtp_auth_disabled",
    rateLimitError: "För många försök. Vänta en stund och försök igen.",
    phName: "Anna Andersson",
    phEmail: "du@foretag.se",
    phCompany: "Företagsnamn",
    phInquiry: "t.ex. partilast, magasinflytt",
    phMessage: "Rutt, gods, datum, särskilda krav…",
    validation: {
      nameRequired: "Ange ditt fullständiga namn.",
      emailRequired: "Ange din e-postadress.",
      emailInvalid: "Ange en giltig e-postadress.",
      inquiryRequired: "Ange ämne eller typ av förfrågan.",
      messageRequired: "Ange detaljer för din förfrågan.",
      messageMin: "Detaljerna måste vara minst 10 tecken.",
    },
  },
  footer: {
    copyright:
      "© 2026 PAK Transport AB — Där förtroende driver resan.",
    privacy: "Integritetspolicy",
    terms: "Användarvillkor",
  },
  a11y: {
    closeDialog: "Stäng offertdialogen",
    close: "Stäng",
  },
  images: {
    logoAlt:
      "[Platshållare] PAK Transports logotyp — lägg logo.png i public/assets/images/",
    gallery: [
      "[Platshållare] Galleribild 1 — lägg image-1.png",
      "[Platshållare] Galleribild 2 — lägg image-2.png",
      "[Platshållare] Galleribild 3 — lägg image-3.png",
      "[Platshållare] Galleribild 4 — lägg image-4.png",
    ],
  },
};

export const dictionaries: Record<Locale, Messages> = { en, sv };
