import Link from "next/link";
import {
  Headphones,
  Wrench,
  PackageSearch,
  ShieldAlert,
  ArrowRight,
  HelpCircle,
} from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { FaqAccordion, FaqItem } from "@/components/FaqAccordion";
import { EnquiryForm } from "@/components/EnquiryForm";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: "Service & Support",
  description:
    "BOSSWELD customer support, product assistance, service enquiries, spare parts requests, warranty placeholders, and frequently asked questions.",
  path: "/support",
});

const SUPPORT_CHANNELS = [
  {
    icon: Headphones,
    title: "Customer Support",
    description:
      "General assistance regarding product models, documentation, and buying enquiries.",
    meta: `${SITE_CONFIG.contact.phoneDisplay} / ${SITE_CONFIG.contact.secondaryPhoneDisplay}`,
  },
  {
    icon: Wrench,
    title: "Service Center",
    description:
      "Submit model details and issue descriptions or call our service center directly for repair support.",
    meta: SITE_CONFIG.contact.servicePhones.map((s) => s.display).join(" / "),
  },
  {
    icon: PackageSearch,
    title: "Spare Parts Enquiries",
    description:
      "Request spare parts compatibility and availability for your BOSSWELD model.",
    meta: `Email: ${SITE_CONFIG.contact.serviceEmailDisplay}`,
  },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How can I request verified technical specifications for a model?",
    answer:
      "Open the specific product page (such as /products/arc-315t or /products/bw-g15) and click 'Product Enquiry', or use the form on this page with the model number selected. Verified datasheets are shared directly through our sales team.",
  },
  {
    question: "What is the warranty policy for BOSSWELD products?",
    answer:
      "[Editable Placeholder — Insert your official warranty duration, covered components, exclusions, and claim procedure here. Do not publish unverified warranty promises.]",
  },
  {
    question: "Where are BOSSWELD service centers located?",
    answer:
      "[Editable Placeholder — List authorized service locations, pickup/drop process, or regional support coverage once confirmed.]",
  },
  {
    question: "How do I enquire about spare parts?",
    answer:
      "Choose 'Spare Parts Enquiry' in the support form below and share your product model number, part description (or photo reference when replying via email/WhatsApp), and delivery city.",
  },
  {
    question: "Can workshops or dealers request bulk quotations?",
    answer:
      "Yes. Use the Dealers & Distributors page or select 'Become a Dealer' / 'Product Quote & Specs' in the enquiry form with your required quantities and city.",
  },
];

export default function SupportPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.filter((item) => !item.answer.startsWith("[")).map(
      (item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })
    ),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <PageHero
        eyebrow="Service & Support"
        title="Customer Assistance & Service Enquiries"
        description="Reach BOSSWELD for product guidance, service enquiries, spare parts availability, and warranty information updates."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Service & Support" },
        ]}
      />

      {/* Support Channel Cards */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {SUPPORT_CHANNELS.map((channel) => {
              const Icon = channel.icon;
              return (
                <div
                  key={channel.title}
                  className="border border-neutral-200 bg-[#f9fafb] p-7"
                >
                  <div className="flex h-12 w-12 items-center justify-center bg-[#0b0c0e] text-[#f26522]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-5 font-display text-2xl font-bold uppercase tracking-wide text-[#0b0c0e]">
                    {channel.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {channel.description}
                  </p>
                  <p className="mt-4 border-t border-neutral-200 pt-3 text-xs font-semibold text-neutral-700 break-all">
                    {channel.meta}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Warranty Placeholder Callout */}
          <div className="mt-10 border-l-4 border-amber-500 bg-amber-50 p-6 text-amber-950">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-amber-600" />
              <div className="space-y-2">
                <h2 className="font-display text-2xl font-bold uppercase tracking-wide">
                  Warranty Information (Editable Placeholder)
                </h2>
                <p className="text-sm leading-relaxed text-amber-900">
                  [Add your official BOSSWELD warranty terms here — e.g.,
                  duration by product category, proof-of-purchase requirement,
                  covered vs. consumable items, and claim submission steps. No
                  warranty durations or coverage guarantees are invented on this
                  site.]
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs & Support Form */}
      <section className="border-t border-neutral-200 bg-[#f4f5f7] py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#f26522]">
              <HelpCircle className="h-4 w-4" />
              <span>FAQs</span>
            </div>
            <h2 className="font-display text-3xl font-extrabold uppercase tracking-wide text-[#0b0c0e] sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <FaqAccordion items={FAQ_ITEMS} />
            <p className="text-xs text-neutral-600">
              Need to check model names first?{" "}
              <Link
                href="/products"
                className="inline-flex items-center gap-1 font-semibold text-[#f26522] hover:underline"
              >
                Browse Products <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </p>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm
              defaultType="service"
              submitLabel="Submit Support Request"
              heading="Service / Spare Parts Enquiry"
              subheading="Include your product model number so we can route your request accurately."
            />
          </div>
        </div>
      </section>
    </>
  );
}
