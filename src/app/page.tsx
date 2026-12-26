import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ShieldCheck,
  Wrench,
  Layers,
  Headphones,
  Quote,
  Cpu,
  Flame,
  Wind,
  Disc,
  CheckCircle2,
  PhoneCall,
} from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  PLACEHOLDER_TESTIMONIALS,
  getProductImageSrc,
} from "@/lib/products";
import { SITE_CONFIG } from "@/lib/site-config";
import { ProductCard } from "@/components/ProductCard";

export const metadata = buildPageMetadata({
  title: "Industrial Welding Machines, Angle Grinders & Air Compressors in India",
  description:
    "BOSSWELD supplies ARC & MMA welding machines, angle grinders, and air compressors from Saharanpur, Uttar Pradesh for workshops and industrial buyers across India.",
  path: "/",
  ogImage: "/images/hero-welding.jpg",
});

const HIGHLIGHTS = [
  { label: "Core Categories", value: "03", sub: "Welding, Grinding & Air" },
  { label: "Catalogued Models", value: "09", sub: "Ready for Enquiry" },
  { label: "Enquiry Focus", value: "Direct", sub: "Workshop & Trade Buyers" },
  { label: "Location", value: "UP, India", sub: "Saharanpur • Ambala Rd" },
];

const WHY_CHOOSE = [
  {
    icon: Layers,
    title: "Focused Equipment Lineup",
    description:
      "A clear, practical range covering welding machines, angle grinders, and air compressors tailored to workshop needs.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Product Info",
    description:
      "Every model links to a dedicated detail page where verified specifications, features, and datasheets are confirmed directly.",
  },
  {
    icon: Wrench,
    title: "Dealer & Workshop Ready",
    description:
      "Structured for individual fabrication units, site contractors, and trade distributors seeking dependable supply discussions.",
  },
  {
    icon: Headphones,
    title: "Direct Support Channels",
    description:
      "Dedicated pathways for product selection, technical queries, spare parts requests, and service assistance.",
  },
];

const TECH_PILLARS = [
  {
    icon: Flame,
    title: "ARC Welding Equipment",
    description:
      "ARC-265T, ARC-315T, ARC-355T, and BW-265T models structured for industrial and workshop welding enquiries.",
  },
  {
    icon: Cpu,
    title: "MMA Series Machines",
    description:
      "MMA-250i and MMA-315i units for manual metal arc requirements. Exact inverter ratings confirmed on request.",
  },
  {
    icon: Disc,
    title: "Angle Grinder Tools",
    description:
      "BW-G15 and BW-801 angle grinders supporting metal preparation, weld cleanup, and general fabrication tasks.",
  },
  {
    icon: Wind,
    title: "Air Compressor Solutions",
    description:
      "BW-2550 air compressor designed for workshop compressed-air enquiries and pneumatic support needs.",
  },
];

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 6);

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative flex min-h-[580px] items-center overflow-hidden bg-[#0b0c0e] text-white lg:min-h-[660px]">
        <Image
          src="/images/hero-welding.jpg"
          alt="Metal fabricator welding steel beam with bright sparks in an industrial workshop"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right opacity-80"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0b0c0e] via-[#0b0c0e]/85 to-[#0b0c0e]/25"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0b0c0e] to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#f26522]"
        />

        <div className="relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
          <div className="max-w-2xl animate-fade-up">
            <span className="inline-flex items-center gap-2 border border-[#f26522]/40 bg-[#f26522]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#f26522]">
              Industrial Equipment Brand
            </span>
            <h1 className="mt-5 font-display text-5xl font-extrabold uppercase leading-[0.98] tracking-wide text-white sm:text-6xl lg:text-7xl">
              Built for Welding.{" "}
              <span className="text-[#f26522]">Ready for Work.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg">
              BOSSWELD delivers own-brand welding machines, angle grinders, and
              air compressors for fabrication workshops, contractors, and
              industrial distributors across India.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 bg-[#f26522] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#d95314]"
              >
                Explore Products
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/dealers"
                className="inline-flex items-center gap-2 border border-white/30 bg-white/5 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm transition-colors hover:border-[#f26522] hover:text-[#f26522]"
              >
                Become a Dealer
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* STATS / SNAPSHOT STRIP */}
      <section
        aria-label="Catalogue overview"
        className="border-y border-white/10 bg-[#14171c] text-white"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-white/10 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          {HIGHLIGHTS.map((item) => (
            <div key={item.label} className="px-5 py-7 sm:px-6 lg:py-8">
              <p className="font-display text-3xl font-extrabold tracking-wide text-[#f26522] sm:text-4xl">
                {item.value}
              </p>
              <p className="mt-1 text-sm font-bold uppercase tracking-wider text-white">
                {item.label}
              </p>
              <p className="mt-0.5 text-xs text-neutral-400">{item.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT BOSSWELD INTRO */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden border border-neutral-200 bg-[#0b0c0e]">
              <Image
                src="/images/about-workshop.jpg"
                alt="Modern metalworking and fabrication workshop bay"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="hidden sm:block absolute -bottom-5 -right-5 border-l-4 border-[#f26522] bg-[#0b0c0e] px-6 py-4 text-white shadow-xl">
              <p className="font-display text-xl font-bold uppercase tracking-wider">
                {SITE_CONFIG.brandName}
              </p>
              <p className="text-xs text-neutral-400">
                Welding &amp; Power Tools
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f26522]">
              About BossWeld
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-wide text-[#0b0c0e] sm:text-4xl lg:text-5xl">
              Practical Industrial Equipment for Serious Fabrication
            </h2>
            <p className="mt-5 text-base leading-relaxed text-neutral-600">
              BOSSWELD is an industrial equipment brand focused on core workshop
              essentials: ARC and MMA welding machines, angle grinders, and air
              compressors. Our goal is straightforward — make product discovery,
              specification verification, and direct enquiry simple for Indian
              workshops and trade buyers.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-neutral-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#f26522]" />
                <span>
                  Own-brand equipment across three essential workshop categories
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#f26522]" />
                <span>
                  Dedicated product pages for every model with direct enquiry flow
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#f26522]" />
                <span>
                  Built for dealer partnerships, contractors, and fabrication units
                </span>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-[#0b0c0e] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#f26522]"
              >
                Read Our Story
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-neutral-300 px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#0b0c0e] transition-colors hover:border-[#f26522] hover:text-[#f26522]"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT CATEGORIES */}
      <section className="border-y border-neutral-200 bg-[#f4f5f7] py-20 lg:py-24 bg-light-grid">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f26522]">
                Product Categories
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-wide text-[#0b0c0e] sm:text-4xl">
                Equipment Built Around Workshop Needs
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0b0c0e] hover:text-[#f26522] transition-colors"
            >
              View Full Catalogue
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PRODUCT_CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                href={`/products?category=${encodeURIComponent(category.name)}`}
                className="group flex flex-col overflow-hidden border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#f26522] hover:shadow-lg"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f8f9fa]">
                  <Image
                    src={getProductImageSrc(category.imageFilename)}
                    alt={category.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-1 bg-[#f26522] scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[#0b0c0e] group-hover:text-[#f26522] transition-colors">
                    {category.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600">
                    {category.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#f26522]">
                    Explore Category
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f26522]">
                Featured Range
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-wide text-[#0b0c0e] sm:text-4xl">
                Featured BOSSWELD Models
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-[#0b0c0e] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#f26522]"
            >
              See All 9 Models
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* OUR TECHNOLOGIES INTRO */}
      <section className="relative overflow-hidden bg-[#0b0c0e] py-20 text-white lg:py-24">
        <Image
          src="/images/tech-internals.jpg"
          alt="Close-up of industrial cooling fins and welding equipment internals"
          fill
          sizes="100vw"
          className="object-cover opacity-20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0b0c0e]/90 via-[#0b0c0e]/85 to-[#0b0c0e]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f26522]">
              Our Technologies
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-wide text-white sm:text-4xl lg:text-5xl">
              Core Equipment Categories &amp; Engineering Focus
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-300">
              Learn how our welding machines, angle grinders, and air compressor
              models are organized — with technical ratings shared transparently
              from verified datasheets upon enquiry.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TECH_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="border border-white/10 bg-[#14171c]/90 p-6 backdrop-blur-sm transition-colors hover:border-[#f26522]/60"
                >
                  <div className="flex h-11 w-11 items-center justify-center bg-[#f26522]/15 text-[#f26522]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold uppercase tracking-wide text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-10">
            <Link
              href="/technologies"
              className="inline-flex items-center gap-2 border border-[#f26522] bg-[#f26522] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#d95314]"
            >
              Explore Our Technologies
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE BOSSWELD */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f26522]">
              Why Choose BossWeld
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-wide text-[#0b0c0e] sm:text-4xl">
              Clear Information. Direct Industrial Focus.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="border border-neutral-200 bg-[#f9fafb] p-6 transition-colors hover:border-[#f26522]/60 hover:bg-white"
                >
                  <div className="flex h-12 w-12 items-center justify-center bg-[#0b0c0e] text-[#f26522]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold uppercase tracking-wide text-[#0b0c0e]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS (PLACEHOLDERS) */}
      <section className="border-t border-neutral-200 bg-[#f4f5f7] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f26522]">
                Customer Feedback
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-wide text-[#0b0c0e] sm:text-4xl">
                Customer Testimonials
              </h2>
            </div>
            <p className="max-w-md border-l-2 border-amber-500 bg-amber-50 px-3.5 py-2 text-xs text-amber-950">
              Placeholder slots shown below — replace with genuine verified
              customer reviews in{" "}
              <code className="font-semibold">src/lib/products.ts</code>.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PLACEHOLDER_TESTIMONIALS.map((item, idx) => (
              <figure
                key={idx}
                className="flex flex-col justify-between border border-dashed border-neutral-300 bg-white p-6"
              >
                <div>
                  <Quote className="h-7 w-7 text-[#f26522]/60" />
                  <blockquote className="mt-3 text-sm italic leading-relaxed text-neutral-600">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="mt-6 border-t border-neutral-100 pt-4">
                  <p className="text-sm font-bold text-[#0b0c0e]">{item.author}</p>
                  <p className="text-xs text-neutral-500">{item.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ENQUIRY CTA BANNER */}
      <section className="relative overflow-hidden bg-[#f26522] py-16 text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-industrial-grid opacity-30"
        />
        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold uppercase tracking-wide sm:text-4xl lg:text-5xl">
              Need Pricing, Datasheets, or Dealer Terms?
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-orange-50 sm:text-base">
              Send your requirement directly to the BOSSWELD team for individual
              workshop orders, bulk trade enquiries, or technical assistance.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#0b0c0e] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-neutral-800"
            >
              <PhoneCall className="h-4 w-4 text-[#f26522]" />
              Contact Us
            </Link>
            <Link
              href="/support"
              className="inline-flex items-center gap-2 border border-white px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-[#f26522]"
            >
              Service &amp; Support
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
