export type Locale = "en" | "sv";

export type Messages = {
  nav: {
    getQuote: string;
    about: string;
    services: string;
    gallery: string;
    terminal: string;
    career: string;
    contact: string;
    notAvailable: string;
  };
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
    primaryCta: string;
    secondaryCta: string;
  };
  page: {
    aboutSection: {
      label: string;
      heading: string;
      storyHeading: string;
      paragraph1: string;
      paragraph2: string;
      features: [string, string, string];
      developmentBadge: string;
      imageAlt: string;
    };
    contactSection: {
      label: string;
      heading: string;
      body: string;
      bookingTitle: string;
      bookingEmail: string;
    };
    contactInfo: {
      whatsapp: string;
      phone: string;
      email: string;
      address: string;
    };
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
    shipmentDetails: string;
    pickupLocation: string;
    deliveryLocation: string;
    pickupDate: string;
    deliveryDate: string;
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
    phPickupLocation: string;
    phDeliveryLocation: string;
    phPickupDate: string;
    phDeliveryDate: string;
    validation: {
      nameRequired: string;
      emailRequired: string;
      emailInvalid: string;
      inquiryRequired: string;
      messageRequired: string;
      messageMin: string;
    };
  };
  footer: {
    copyright: string;
    privacy: string;
    terms: string;
    services: string;
    contact: string;
    location: string;
    serviceItems: [string, string, string, string];
  };
  a11y: { closeDialog: string; close: string };
  images: {
    logoAlt: string;
    gallery: [string, string, string, string];
  };
};

export const en: Messages = {
  nav: {
    getQuote: "Get a Quote",
    about: "About",
    services: "Services",
    gallery: "Gallery",
    terminal: "Terminal",
    career: "Career",
    contact: "Contact",
    notAvailable: "Not available yet",
  },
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
    primaryCta: "Get a Free Quote",
    secondaryCta: "Explore Services",
  },
  page: {
    aboutSection: {
      label: "Who We Are",
      heading: "About",
      storyHeading: "Our Story",
      paragraph1:
        "PAK Transport was founded with a clear vision — to deliver trust and reliability on every road. Starting with a small fleet, we have grown into a professional transport and logistics company serving clients across Sweden and beyond.",
      paragraph2:
        "Our mission is to provide seamless, dependable transport services, ensuring your cargo reaches its destination safely and on time. We combine modern fleet management with a personal touch to meet and exceed your expectations.",
      features: [
        "Years of Trusted Service",
        "Strong Client Relationships",
        "Modern Fleet Management",
      ],
      developmentBadge: "Website Under Development",
      imageAlt: "PAK Transport Office",
    },
    contactSection: {
      label: "Get Started",
      heading: "Book a Transport",
      body: "Reach out for a transport quote — we'll respond as soon as we can.",
      bookingTitle: "Booking Email",
      bookingEmail: "booking@paktrasportab.com",
    },
    contactInfo: {
      whatsapp: "WhatsApp",
      phone: "Phone",
      email: "Email",
      address: "Address",
    },
  },
  form: {
    title: "Inquiries & Quotes",
    subtitle: "",
    fullName: "Full name",
    email: "Email",
    company: "Company",
    companyOptional: "optional",
    inquiry: "Subject / inquiry type",
    details: "Details",
    shipmentDetails: "Shipment Details",
    pickupLocation: "Pickup Location",
    deliveryLocation: "Delivery Location",
    pickupDate: "Pickup Date",
    deliveryDate: "Delivery Date (Est.)",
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
    phPickupLocation: "e.g. Stockholm, Sweden",
    phDeliveryLocation: "e.g. Gothenburg, Sweden",
    phPickupDate: "Select pickup date",
    phDeliveryDate: "Estimated delivery date",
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
    services: "Services",
    contact: "Contact",
    location: "Location",
    serviceItems: ["Curtain", "Container", "Frigo", "Express"],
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
  nav: {
    getQuote: "Få en offert",
    about: "Om oss",
    services: "Tjänster",
    gallery: "Galleri",
    terminal: "Terminal",
    career: "Karriär",
    contact: "Kontakt",
    notAvailable: "Inte tillgängligt ännu",
  },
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
    primaryCta: "Få en offert",
    secondaryCta: "Upptäck våra tjänster",
  },
  page: {
    aboutSection: {
      label: "Vem vi är",
      heading: "Om oss",
      storyHeading: "Vår historia",
      paragraph1:
        "PAK Transport grundades med en tydlig vision — att leverera förtroende och trygghet på varje väg. Med en liten flotta har vi vuxit till ett professionellt transport- och logistikbolag som hjälper kunder i hela Sverige.",
      paragraph2:
        "Vårt uppdrag är att erbjuda sömlösa och pålitliga transporttjänster där din last når fram säkert och i tid. Vi kombinerar modern fordonsstyrning med personlig service för att överträffa dina förväntningar.",
      features: [
        "År av pålitlig service",
        "Starka kundrelationer",
        "Modern fordonsstyrning",
      ],
      developmentBadge: "Webbplats under utveckling",
      imageAlt: "PAK Transport kontor",
    },
    contactSection: {
      label: "Kom igång",
      heading: "Boka en transport",
      body: "Hör av dig för en transportoffert — vi svarar så snart vi kan.",
      bookingTitle: "Bokningsmejl",
      bookingEmail: "booking@paktrasportab.com",
    },
    contactInfo: {
      whatsapp: "WhatsApp",
      phone: "Telefon",
      email: "E-post",
      address: "Adress",
    },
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
    shipmentDetails: "Fraktuppgifter",
    pickupLocation: "Upphämtningsplats",
    deliveryLocation: "Leveransplats",
    pickupDate: "Upphämtningsdatum",
    deliveryDate: "Leveransdatum (Est.)",
    submit: "Skicka förfrågan",
    sending: "Skickar...",
    successMessage:
      "Tack. Vi har tag emot din förfrågan och återkommer snart.",
    submitError: "Något gick fel. Försök igen.",
    smtpNotConfigured:
      "Servern kan inte skicka e-post ännu. Lägg SMTP-inställningar i .env.local i projektets rot, stoppa och starta npm run dev igen.",
    smtpAuthDisabled:
      "Microsoft 365 har SMTP-inloggning avstängd för er organisation. En administratör måste slå på Authenticated SMTP för den här brevlådan (eller hela organisationen). Se https://aka.ms/smtp_auth_disabled",
    rateLimitError: "För många försök. Vänta en stund och försök igen.",
    phName: "Anna Andersson",
    phEmail: "du@foretag.se",
    phCompany: "Företagsnamn",
    phInquiry: "t.ex. partilast, magasinflytt",
    phMessage: "Rutt, gods, datum, särskilda krav…",
    phPickupLocation: "t.ex. Stockholm, Sverige",
    phDeliveryLocation: "t.ex. Göteborg, Sverige",
    phPickupDate: "Välj upphämtningsdatum",
    phDeliveryDate: "Beräknat leveransdatum",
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
    services: "Tjänster",
    contact: "Kontakt",
    location: "Plats",
    serviceItems: ["Curtain", "Container", "Frigo", "Express"],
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
