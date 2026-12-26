import Link from "next/link";
import Image from "next/image";
import {
  Target,
  Eye,
  ShieldCheck,
  Handshake,
  Compass,
  Wrench,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { PRODUCT_CATEGORIES } from "@/lib/products";

export const metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Learn about BOSSWELD — our vision, mission, core values, and commitment to practical welding machines, angle grinders, and air compressors.",
  path: "/about",
  ogImage: "/images/about-workshop.jpg",
});

const CORE_VALUES = [
  {
    icon: ShieldCheck,
    title: "Honesty in Information",
    description:
      "We publish verified details only — no exaggerated ratings, no unverified claims, and direct confirmation for datasheets.",
  },
  {
    icon: Wrench,
    title: "Utility First",
    description:
      "Our lineup stays focused on core workshop equipment categories that fabricators and contractors rely on daily.",
  },
  {
    icon: Handshake,
    title: "Partnership Mindset",
    description:
      "We aim to build long-term relationships with dealers, distributors, and end-user workshops across India.",
  },
  {
    icon: Compass,
    title: "Accessible Support",
    description:
      "Clear enquiry channels for product guidance, spare parts enquiries, and post-purchase assistance.",
  },
];

const WHY_BOSSWELD = [
  "Own-brand focus across welding machines, angle grinders, and air compressors",
  "Dedicated product pages with model-specific enquiry shortcuts",
  "Transparent specification structure updated strictly from official datasheets",
  "Structured onboarding enquiry process for dealers and distributors",
  "Service and spare-parts enquiry pathway built right into the website",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About BossWeld"
        title="Focused on Reliable Industrial Equipment"
        description="Own-brand welding machines, angle grinders, and air compressors tailored for Indian workshops, contractors, and trade partners."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
        backgroundImage="/images/about-workshop.jpg"
        backgroundAlt="Modern industrial fabrication workshop"
      />

      {/* Company Introduction / Who We Are */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f26522]">
              Who We Are
            </p>
            <h2 className="font-display text-3xl font-extrabold uppercase tracking-wide text-[#0b0c0e] sm:text-4xl">
              Company Introduction
            </h2>
            <p className="text-base leading-relaxed text-neutral-700">
              BOSSWELD is an industrial equipment brand offering welding
              machines, angle grinders, and air compressors for fabrication
              workshops, contractors, maintenance teams, and industrial trade
              buyers.
            </p>
            <div className="border-l-4 border-amber-500 bg-amber-50 p-4 text-sm text-amber-950">
              <p className="font-semibold">Editable Company Profile Placeholder</p>
              <p className="mt-1 text-amber-900">
                [Add your verified legal entity name, year of establishment,
                headquarters city, founding story, and any confirmed
                certifications here once available. No unverified facts are
                listed.]
              </p>
            </div>
            <p className="text-base leading-relaxed text-neutral-700">
              Whether you are equipping a workshop bay, sourcing equipment for a
              site project, or expanding a regional dealer catalogue, BOSSWELD
              provides a clear, responsive product enquiry experience centered
              around accurate model information.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden border border-neutral-200 bg-[#0b0c0e]">
              <Image
                src="/images/hero-welding.jpg"
                alt="Welding arc sparks during steel fabrication"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="mt-4 border border-neutral-200 bg-[#f4f5f7] p-5 text-sm text-neutral-700">
              <p className="text-xs font-bold uppercase tracking-wider text-[#f26522]">
                Quick Facts (Verified Only)
              </p>
              <dl className="mt-3 space-y-2">
                <div className="flex justify-between gap-4 border-b border-neutral-200 pb-2">
                  <dt className="text-neutral-500">Brand</dt>
                  <dd className="font-semibold text-[#0b0c0e]">BOSSWELD</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-neutral-200 pb-2">
                  <dt className="text-neutral-500">Categories</dt>
                  <dd className="font-semibold text-[#0b0c0e]">
                    Welding, Grinders, Compressors
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-neutral-200 pb-2">
                  <dt className="text-neutral-500">Establishment Year</dt>
                  <dd className="text-neutral-500 italic">[To be added]</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-neutral-500">Certifications</dt>
                  <dd className="text-neutral-500 italic">[To be added]</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="border-y border-neutral-200 bg-[#f4f5f7] py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2">
          <div className="border-t-4 border-[#f26522] bg-white p-8 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center bg-[#0b0c0e] text-[#f26522]">
              <Eye className="h-6 w-6" />
            </div>
            <h2 className="mt-5 font-display text-3xl font-extrabold uppercase tracking-wide text-[#0b0c0e]">
              Our Vision
            </h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-600">
              To grow BOSSWELD into a trusted Indian industrial equipment brand
              recognized for practical product design, straightforward business
              relationships, and dependable workshop solutions.
            </p>
          </div>

          <div className="border-t-4 border-[#0b0c0e] bg-white p-8 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center bg-[#f26522] text-white">
              <Target className="h-6 w-6" />
            </div>
            <h2 className="mt-5 font-display text-3xl font-extrabold uppercase tracking-wide text-[#0b0c0e]">
              Our Mission
            </h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-600">
              To supply welding machines, angle grinders, and air compressors
              with clear product documentation, responsive enquiry support, and
              accessible pathways for dealers and end users alike.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f26522]">
              What Guides Us
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-wide text-[#0b0c0e] sm:text-4xl">
              Our Core Values
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="border border-neutral-200 bg-[#f9fafb] p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center bg-[#f26522]/10 text-[#f26522]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold uppercase tracking-wide text-[#0b0c0e]">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose BossWeld + Product Range */}
      <section className="bg-[#0b0c0e] py-20 text-white lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f26522]">
              Why Choose BossWeld
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-wide text-white sm:text-4xl">
              Built Around Straightforward Buying
            </h2>
            <ul className="mt-6 space-y-3.5 text-sm text-neutral-300 sm:text-base">
              {WHY_BOSSWELD.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#f26522]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f26522]">
              Product Range
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-wide text-white sm:text-4xl">
              Three Core Categories
            </h2>
            <div className="mt-6 space-y-4">
              {PRODUCT_CATEGORIES.map((category) => (
                <Link
                  key={category.slug}
                  href={`/products?category=${encodeURIComponent(category.name)}`}
                  className="group flex items-center justify-between border border-white/10 bg-[#14171c] p-5 transition-colors hover:border-[#f26522]"
                >
                  <div>
                    <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white group-hover:text-[#f26522] transition-colors">
                      {category.name}
                    </h3>
                    <p className="mt-1 text-xs text-neutral-400">
                      {category.description}
                    </p>
                  </div>
                  <ArrowRight className="ml-4 h-5 w-5 shrink-0 text-[#f26522]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-white py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 border border-neutral-200 bg-[#f4f5f7] p-8 sm:p-10 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-3xl font-extrabold uppercase tracking-wide text-[#0b0c0e]">
              Want to Learn More or Partner With Us?
            </h2>
            <p className="mt-1.5 text-sm text-neutral-600">
              Reach out for company details, official product datasheets, or
              regional dealership enquiries.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#f26522] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#d95314] transition-colors"
            >
              Contact BossWeld
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/dealers"
              className="inline-flex items-center gap-2 border border-[#0b0c0e] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#0b0c0e] hover:bg-[#0b0c0e] hover:text-white transition-colors"
            >
              Dealer Enquiry
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
