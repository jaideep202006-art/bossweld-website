"use client";

import { MessageSquare, Phone } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";

export function FloatingContact() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hello BOSSWELD, I would like pricing and product details for your welding machines / power tools."
  );

  return (
    <div
      aria-label="Quick contact actions"
      className="fixed bottom-4 right-4 z-40 flex flex-col gap-2.5 sm:bottom-6 sm:right-6"
    >
      <a
        href={SITE_CONFIG.contact.phoneHref}
        aria-label={`Call BOSSWELD sales at ${SITE_CONFIG.contact.phoneDisplay}`}
        title={`Call ${SITE_CONFIG.contact.phoneDisplay}`}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#0b0c0e] text-white shadow-xl transition-transform hover:scale-105 hover:bg-[#f26522]"
      >
        <Phone className="h-5 w-5" />
      </a>
      {whatsappUrl && (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with BOSSWELD on WhatsApp"
          title={`WhatsApp ${SITE_CONFIG.contact.whatsappDisplay}`}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-transform hover:scale-105 hover:bg-[#1fb857]"
        >
          <MessageSquare className="h-5 w-5" />
        </a>
      )}
    </div>
  );
}
