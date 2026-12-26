import { Suspense } from "react";
import { MapPin, Phone, Mail, MessageSquare, Clock } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { ContactFormWrapper } from "@/components/ContactFormWrapper";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: "Contact Us",
  description:
    "Contact BOSSWELD for welding machine, angle grinder, and air compressor enquiries, datasheets, dealer terms, and customer support.",
  path: "/contact",
});

export default function ContactPage() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hello BOSSWELD, I would like to enquire about your products."
  );

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Get in Touch With BOSSWELD"
        description="Call, WhatsApp, or visit us on Ambala Road, Saharanpur for welding machines, angle grinders, air compressors, pricing, and dealership enquiries."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
          {/* Contact Information Placeholders */}
          <div className="space-y-5 lg:col-span-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f26522]">
                Contact Details
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-wide text-[#0b0c0e]">
                Business Information
              </h2>
              <p className="mt-2 text-sm text-neutral-600">
                Reach our sales desk or service center directly via phone,
                WhatsApp, or email.
              </p>
            </div>

            <div className="divide-y divide-neutral-200 border border-neutral-200 bg-[#f9fafb]">
              <div className="flex items-start gap-3.5 p-5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#f26522]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0b0c0e]">
                    Sales &amp; General Enquiries
                  </p>
                  <div className="mt-1.5 space-y-1 text-sm">
                    <a
                      href={SITE_CONFIG.contact.phoneHref}
                      className="block font-medium text-neutral-800 hover:text-[#f26522]"
                    >
                      {SITE_CONFIG.contact.phoneDisplay}
                    </a>
                    <a
                      href={SITE_CONFIG.contact.secondaryPhoneHref}
                      className="block font-medium text-neutral-800 hover:text-[#f26522]"
                    >
                      {SITE_CONFIG.contact.secondaryPhoneDisplay}
                    </a>
                  </div>
                  <p className="mt-3 text-xs font-bold uppercase tracking-wider text-[#0b0c0e]">
                    Service Center
                  </p>
                  <div className="mt-1.5 space-y-1 text-sm">
                    {SITE_CONFIG.contact.servicePhones.map((sp) => (
                      <a
                        key={sp.href}
                        href={sp.href}
                        className="block text-neutral-700 hover:text-[#f26522]"
                      >
                        {sp.display}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-5">
                <MessageSquare className="mt-0.5 h-5 w-5 shrink-0 text-[#f26522]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0b0c0e]">
                    WhatsApp
                  </p>
                  {whatsappUrl ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-sm font-semibold text-[#f26522] hover:underline"
                    >
                      Chat on WhatsApp ({SITE_CONFIG.contact.whatsappDisplay})
                    </a>
                  ) : (
                    <p className="mt-1 text-sm italic text-neutral-600">
                      {SITE_CONFIG.contact.whatsappDisplay} — set{" "}
                      <code className="not-italic text-neutral-700">
                        whatsappDigits
                      </code>{" "}
                      to enable direct chat link
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-5">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#f26522]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0b0c0e]">
                    Business Email
                  </p>
                  {SITE_CONFIG.contact.emailHref ? (
                    <a
                      href={SITE_CONFIG.contact.emailHref}
                      className="mt-1 block break-all text-sm text-neutral-700 hover:text-[#f26522]"
                    >
                      {SITE_CONFIG.contact.emailDisplay}
                    </a>
                  ) : (
                    <p className="mt-1 break-all text-sm italic text-neutral-600">
                      {SITE_CONFIG.contact.emailDisplay}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#f26522]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0b0c0e]">
                    Business Address
                  </p>
                  <address className="mt-1 not-italic text-sm text-neutral-700 space-y-0.5">
                    {SITE_CONFIG.contact.addressLines.map((line, i) => (
                      <span key={i} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#f26522]" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0b0c0e]">
                    Business Hours
                  </p>
                  <p className="mt-1 text-sm text-neutral-700">
                    {SITE_CONFIG.contact.businessHours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="h-[520px] animate-pulse border border-neutral-200 bg-neutral-100" />
              }
            >
              <ContactFormWrapper />
            </Suspense>
          </div>
        </div>
      </section>

      {/* Google Maps Section */}
      <section className="border-t border-neutral-200 bg-[#f4f5f7] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f26522]">
                Location Map
              </p>
              <h2 className="mt-1 font-display text-3xl font-extrabold uppercase tracking-wide text-[#0b0c0e]">
                Find Us on Google Maps
              </h2>
            </div>
            {SITE_CONFIG.contact.googleMapsDirectionsUrl && (
              <a
                href={SITE_CONFIG.contact.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold uppercase tracking-wider text-[#f26522] hover:underline"
              >
                Open in Google Maps &rarr;
              </a>
            )}
          </div>

          {SITE_CONFIG.contact.googleMapsEmbedUrl ? (
            <div className="aspect-[16/7] w-full overflow-hidden border border-neutral-200 bg-white">
              <iframe
                src={SITE_CONFIG.contact.googleMapsEmbedUrl}
                title="BOSSWELD Location Map"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="flex min-h-[260px] flex-col items-center justify-center border border-dashed border-neutral-300 bg-white px-6 py-12 text-center">
              <MapPin className="h-10 w-10 text-[#f26522]" />
              <h3 className="mt-3 font-display text-2xl font-bold uppercase tracking-wide text-[#0b0c0e]">
                Google Maps Embed Placeholder
              </h3>
              <p className="mt-2 max-w-lg text-sm text-neutral-600">
                Paste your verified Google Maps embed URL into{" "}
                <code className="font-semibold text-neutral-800">
                  SITE_CONFIG.contact.googleMapsEmbedUrl
                </code>{" "}
                inside{" "}
                <code className="font-semibold text-neutral-800">
                  src/lib/site-config.ts
                </code>{" "}
                to display your interactive location map here.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
