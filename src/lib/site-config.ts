/**
 * Centralized BOSSWELD site configuration.
 * Contact details updated from skarc.in per user request (owner's sister brand).
 * Replace domain-specific email or details anytime here if BOSSWELD gets separate contacts.
 */

export const SITE_CONFIG = {
  brandName: "BOSSWELD",
  tagline: "Industrial Welding Machines, Angle Grinders & Air Compressors",
  domain: process.env.NEXT_PUBLIC_SITE_URL || "https://bossweld.in",
  locale: "en_IN",
  language: "en",
  description:
    "BOSSWELD supplies industrial welding machines (ARC & MMA series), angle grinders, and air compressors in Saharanpur, Uttar Pradesh and across India.",

  contact: {
    // Primary Sales Phone
    phoneDisplay: "+91-9719008072",
    phoneHref: "tel:+919719008072",

    // Secondary Sales Phone
    secondaryPhoneDisplay: "+91-9719093009",
    secondaryPhoneHref: "tel:+919719093009",

    // Service Center Phones
    servicePhones: [
      { display: "+91-7009367272", href: "tel:+917009367272" },
      { display: "+91-7466007272", href: "tel:+917466007272" },
    ],

    // WhatsApp
    whatsappDisplay: "+91-7009367272",
    whatsappDigits: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "917009367272",

    // Email
    emailDisplay: "info@skengg.co.in",
    emailHref: "mailto:info@skengg.co.in",
    serviceEmailDisplay: "info@skengg.co.in",
    serviceEmailHref: "mailto:info@skengg.co.in",

    // Physical Address
    addressLines: [
      "14/47/3, State Bank of India Building",
      "Ambala Road, Opposite Famous Hospital",
      "Saharanpur, Uttar Pradesh – 247001, India",
    ],
    streetAddress:
      "14/47/3, State Bank of India Building, Ambala Road, Opposite Famous Hospital",
    city: "Saharanpur",
    state: "Uttar Pradesh",
    postalCode: "247001",
    country: "IN",

    businessHours: "Monday – Sunday: 9:00 AM – 9:00 PM IST",

    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=14%2F47%2F3+State+Bank+of+India+Building+Ambala+Road+Saharanpur+Uttar+Pradesh+247001&t=&z=15&ie=UTF8&iwloc=&output=embed",
    googleMapsDirectionsUrl:
      "https://www.google.com/maps/search/?api=1&query=14%2F47%2F3+State+Bank+of+India+Building+Ambala+Road+Saharanpur+Uttar+Pradesh+247001",
  },

  /**
   * Set cataloguePdfUrl to "/catalogue/bossweld-catalogue.pdf" (and place the
   * file in public/catalogue/) when the official PDF catalogue is ready.
   */
  cataloguePdfUrl: "",

  formsNotice:
    "Connect an email service or webhook via ENQUIRY_WEBHOOK_URL in .env.local to deliver form messages automatically. In the meantime, customers can call or WhatsApp directly.",

  socialLinks: [
    // Add verified official social profiles only:
    // { label: "Instagram", href: "https://instagram.com/..." },
  ] as { label: string; href: string }[],
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Our Technologies", href: "/technologies" },
  { label: "Gallery", href: "/gallery" },
  { label: "Dealers & Distributors", href: "/dealers" },
  { label: "Service & Support", href: "/support" },
  { label: "Contact Us", href: "/contact" },
];

export function buildWhatsAppUrl(message: string): string | null {
  const digits = SITE_CONFIG.contact.whatsappDigits.replace(/\D/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
