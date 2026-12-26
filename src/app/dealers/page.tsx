import Link from "next/link";
import {
  Store,
  Building2,
  CheckCircle2,
  ArrowRight,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { EnquiryForm } from "@/components/EnquiryForm";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: "Dealers & Distributors",
  description:
    "Partner with BOSSWELD as an authorized dealer or regional distributor for welding machines, angle grinders, and air compressors.",
  path: "/dealers",
});

const DEALER_POINTS = [
  "Retail hardware stores, welding supply shops, and tool showrooms",
  "Direct enquiry channel for model mix, pricing tiers, and stock availability",
  "Clear product catalogue covering 3 core workshop categories",
  "[Add confirmed dealer terms, MOQ, or territory policy once finalized]",
];

const DISTRIBUTOR_POINTS = [
  "Regional wholesale partners and industrial equipment distributors",
  "Structured discussions for bulk orders across welding machines, grinders, and compressors",
  "Direct coordination for launch support and product literature",
  "[Add confirmed distributor onboarding requirements once finalized]",
];

export default function DealersPage() {
  return (
    <>
      <PageHero
        eyebrow="Trade Partnerships"
        title="Dealers & Distributors"
        description="Grow your industrial equipment lineup with BOSSWELD welding machines, angle grinders, and air compressors."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Dealers & Distributors" },
        ]}
      />

      {/* Become a Dealer / Distributor Cards */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="border-t-4 border-[#f26522] border border-neutral-200 bg-[#f9fafb] p-8">
              <div className="flex h-12 w-12 items-center justify-center bg-[#0b0c0e] text-[#f26522]">
                <Store className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-display text-3xl font-extrabold uppercase tracking-wide text-[#0b0c0e]">
                Become a Dealer
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                Ideal for local hardware counters, power tool outlets, and
                welding supply dealers looking to add BOSSWELD models to their
                counter range.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-neutral-700">
                {DEALER_POINTS.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#f26522]" />
                    <span className={point.startsWith("[") ? "italic text-neutral-500" : ""}>
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href="#partnership-form"
                className="mt-7 inline-flex items-center gap-2 bg-[#f26522] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#d95314] transition-colors"
              >
                Apply as a Dealer
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="border-t-4 border-[#0b0c0e] border border-neutral-200 bg-[#f9fafb] p-8">
              <div className="flex h-12 w-12 items-center justify-center bg-[#f26522] text-white">
                <Building2 className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-display text-3xl font-extrabold uppercase tracking-wide text-[#0b0c0e]">
                Become a Distributor
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                Suited for district- or state-level wholesalers and B2B
                industrial suppliers equipped to serve multiple retail dealers
                and fabrication accounts.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-neutral-700">
                {DISTRIBUTOR_POINTS.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#f26522]" />
                    <span className={point.startsWith("[") ? "italic text-neutral-500" : ""}>
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href="#partnership-form"
                className="mt-7 inline-flex items-center gap-2 bg-[#0b0c0e] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#f26522] transition-colors"
              >
                Apply as a Distributor
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Business Enquiry Form & Placeholders */}
      <section
        id="partnership-form"
        className="border-t border-neutral-200 bg-[#f4f5f7] py-16 lg:py-20"
      >
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f26522]">
                Partnership Enquiry
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-wide text-[#0b0c0e] sm:text-4xl">
                Start a Trade Conversation
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                Share your business name, city/territory, product categories of
                interest, and expected order profile. Commercial terms will be
                confirmed directly by the BOSSWELD team.
              </p>
            </div>

            <div className="border border-neutral-200 bg-white p-6 space-y-4 text-sm text-neutral-700">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#0b0c0e]">
                Trade Desk Contact
              </h3>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#f26522]" />
                <div>
                  {SITE_CONFIG.contact.addressLines.map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#f26522]" />
                <div className="space-y-1">
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="block font-medium hover:text-[#f26522]"
                  >
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                  <a
                    href={SITE_CONFIG.contact.secondaryPhoneHref}
                    className="block font-medium hover:text-[#f26522]"
                  >
                    {SITE_CONFIG.contact.secondaryPhoneDisplay}
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#f26522]" />
                <a
                  href={SITE_CONFIG.contact.emailHref}
                  className="break-all hover:text-[#f26522]"
                >
                  {SITE_CONFIG.contact.emailDisplay}
                </a>
              </div>
              <p className="border-t border-neutral-100 pt-3 text-xs text-neutral-500">
                Looking to browse all models before reaching out?{" "}
                <Link href="/products" className="text-[#f26522] hover:underline">
                  View the product catalogue
                </Link>
                .
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm
              defaultType="dealer"
              submitLabel="Submit Partnership Enquiry"
              heading="Dealer / Distributor Form"
              subheading="Tell us about your territory and business profile."
            />
          </div>
        </div>
      </section>
    </>
  );
}
