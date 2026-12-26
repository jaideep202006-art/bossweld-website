import Link from "next/link";
import Image from "next/image";
import {
  Flame,
  Cpu,
  Disc,
  Wind,
  ShieldCheck,
  AlertCircle,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata = buildPageMetadata({
  title: "Our Technologies",
  description:
    "Overview of BOSSWELD equipment categories, ARC and MMA welding series, angle grinders, air compressor solutions, and quality-check approach.",
  path: "/technologies",
  ogImage: "/images/tech-internals.jpg",
});

const EQUIPMENT_TECH = [
  {
    icon: Flame,
    title: "ARC Welding Technology",
    models: ["ARC-265T", "ARC-315T", "ARC-355T", "BW-265T"],
    summary:
      "Manual arc welding equipment designed to join ferrous metals across fabrication workshops, maintenance bays, and structural site work.",
    note: "Exact phase input, duty cycle, and open-circuit voltage ratings should be confirmed from each model's verified datasheet.",
    href: "/products?category=Welding+Machines",
  },
  {
    icon: Cpu,
    title: "MMA & Inverter Welding (Where Verified)",
    models: ["MMA-250i", "MMA-315i"],
    summary:
      "Manual Metal Arc (MMA) series models intended for stick electrode welding enquiries. Inverter / IGBT architecture should only be advertised where explicitly verified against the official model specification.",
    note: "Do not assume unverified efficiency percentages or IGBT claims without datasheet confirmation.",
    href: "/products?category=Welding+Machines",
  },
  {
    icon: Disc,
    title: "Power Tools — Angle Grinders",
    models: ["BW-G15", "BW-801"],
    summary:
      "Handheld angle grinders supporting grinding, deburring, weld-seam finishing, and cutting tasks when paired with compatible abrasive discs and guards.",
    note: "Confirm wattage, RPM, disc diameter, and spindle thread directly with our team before ordering.",
    href: "/products?category=Angle+Grinders",
  },
  {
    icon: Wind,
    title: "Air Compressor Equipment",
    models: ["BW-2550"],
    summary:
      "Compressed-air supply equipment serving workshop pneumatic operations, general maintenance tasks, and fabrication environments.",
    note: "Confirm tank volume, motor HP/kW, max pressure, and air delivery rate from the official specification sheet.",
    href: "/products?category=Air+Compressors",
  },
];

const QUALITY_APPROACH = [
  "Publish verified specifications strictly from official manufacturer or brand datasheets",
  "Provide transparent model-by-model enquiry channels prior to purchase confirmation",
  "Clearly distinguish product categories so buyers match the right tool class to their task",
  "[Add confirmed pre-dispatch inspection steps or test procedures once verified]",
  "[Add confirmed third-party quality certifications or standards if applicable]",
];

export default function TechnologiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Technologies"
        title="Equipment Categories & Engineering Approach"
        description="A transparent look at the welding, power tool, and compressed-air equipment categories in the BOSSWELD range — without unsupported technical claims."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Our Technologies" },
        ]}
        backgroundImage="/images/tech-internals.jpg"
        backgroundAlt="Close-up of industrial welding equipment internals and cooling fins"
      />

      {/* Introduction */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f26522]">
              Technology Overview
            </p>
            <h2 className="font-display text-3xl font-extrabold uppercase tracking-wide text-[#0b0c0e] sm:text-4xl">
              Practical Selection Starts With Accurate Information
            </h2>
            <p className="text-base leading-relaxed text-neutral-700">
              Industrial buyers depend on exact electrical ratings, duty cycles,
              and physical compatibility before deploying equipment on site. At
              BOSSWELD, we keep our technology documentation clear and grounded
              — outlining what each product category handles while inviting
              buyers to verify exact model datasheets directly.
            </p>
            <div className="flex items-start gap-2.5 border-l-4 border-amber-500 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <span>
                Note: No unverified inverter claims, energy-saving percentages,
                IP ratings, or factory claims are published here. Replace the
                editable placeholders with confirmed technical documentation as
                it becomes available.
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden border border-neutral-200 bg-[#0b0c0e]">
              <Image
                src="/images/tech-internals.jpg"
                alt="Industrial heatsink fins and cooling assembly"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Equipment Category Cards */}
      <section className="border-y border-neutral-200 bg-[#f4f5f7] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f26522]">
              Equipment Lines
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-wide text-[#0b0c0e] sm:text-4xl">
              Technology &amp; Product Categories
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {EQUIPMENT_TECH.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="flex flex-col border border-neutral-200 bg-white p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center bg-[#0b0c0e] text-[#f26522]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex flex-wrap justify-end gap-1.5">
                      {item.models.map((m) => (
                        <span
                          key={m}
                          className="bg-[#f4f5f7] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-neutral-700"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold uppercase tracking-wide text-[#0b0c0e]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-neutral-600">
                    {item.summary}
                  </p>
                  <p className="mt-4 border-l-2 border-[#f26522]/60 bg-[#fff2eb]/60 px-3 py-2 text-xs text-neutral-700">
                    {item.note}
                  </p>
                  <div className="mt-5 pt-4 border-t border-neutral-100">
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#f26522] hover:text-[#d95314] transition-colors"
                    >
                      View Related Models
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Quality Approach */}
      <section className="bg-[#0b0c0e] py-16 text-white lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="inline-flex h-12 w-12 items-center justify-center bg-[#f26522] text-white">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-wide sm:text-4xl">
              Product Quality Approach
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
              Our quality communication focuses on accuracy, buyer clarity, and
              verifiable specs — expanding with formal QC documentation as you
              add confirmed details.
            </p>
          </div>
          <div className="lg:col-span-7">
            <ul className="space-y-3 border border-white/10 bg-[#14171c] p-6 sm:p-8 text-sm text-neutral-200">
              {QUALITY_APPROACH.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#f26522]" />
                  <span className={item.startsWith("[") ? "italic text-neutral-400" : ""}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Technical Enquiry Section */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f26522]">
              Technical Enquiry
            </p>
            <h2 className="font-display text-3xl font-extrabold uppercase tracking-wide text-[#0b0c0e] sm:text-4xl">
              Need Verified Datasheets or Model Guidance?
            </h2>
            <p className="text-sm leading-relaxed text-neutral-600 sm:text-base">
              Share your power supply conditions, intended material thickness,
              or workshop air requirements. Our team can reply with the right
              datasheet once backend enquiry delivery is connected.
            </p>
          </div>
          <div className="lg:col-span-7">
            <EnquiryForm
              defaultType="technical"
              submitLabel="Send Technical Enquiry"
              heading="Request Technical Details"
              subheading="Specify the model or application you would like to verify."
            />
          </div>
        </div>
      </section>
    </>
  );
}
