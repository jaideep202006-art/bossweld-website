import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ArrowRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { NAV_ITEMS, SITE_CONFIG } from "@/lib/site-config";
import { PRODUCT_CATEGORIES } from "@/lib/products";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#0b0c0e] text-neutral-300">
      {/* Upper CTA Strip */}
      <div className="border-b border-white/10 bg-[#14171c]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f26522]">
              Ready to Source Equipment?
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold uppercase tracking-wide text-white sm:text-3xl">
              Enquire for Product Specs, Quotes &amp; Dealership
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 border border-white/20 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-[#f26522] hover:text-[#f26522]"
            >
              Browse Catalogue
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#f26522] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#d95314]"
            >
              Contact Sales
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <BrandLogo variant="light" />
          <p className="text-sm leading-relaxed text-neutral-400">
            BOSSWELD offers industrial welding machines, angle grinders, and air
            compressors for workshops, contractors, and trade distributors across
            India.
          </p>
          <p className="text-xs text-neutral-500">
            Official domain:{" "}
            <a
              href={SITE_CONFIG.domain}
              className="text-neutral-300 hover:text-[#f26522] transition-colors"
            >
              bossweld.in
            </a>
          </p>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-white">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-neutral-400 transition-colors hover:text-[#f26522]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-white">
            Product Categories
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {PRODUCT_CATEGORIES.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/products?category=${encodeURIComponent(category.name)}`}
                  className="text-neutral-400 transition-colors hover:text-[#f26522]"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-white">
              Catalogue
            </h4>
            {SITE_CONFIG.cataloguePdfUrl ? (
              <a
                href={SITE_CONFIG.cataloguePdfUrl}
                download
                className="mt-2 inline-block text-sm text-[#f26522] hover:underline"
              >
                Download PDF Catalogue
              </a>
            ) : (
              <Link
                href="/contact?type=catalogue"
                className="mt-2 inline-block text-sm text-[#f26522] hover:underline"
              >
                Request Product Catalogue
              </Link>
            )}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-white">
            Contact Details
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-neutral-400">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#f26522]" />
              <span>
                {SITE_CONFIG.contact.addressLines.map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#f26522]" />
              <div className="space-y-1">
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="block hover:text-white transition-colors"
                >
                  {SITE_CONFIG.contact.phoneDisplay} (Sales)
                </a>
                <a
                  href={SITE_CONFIG.contact.secondaryPhoneHref}
                  className="block hover:text-white transition-colors"
                >
                  {SITE_CONFIG.contact.secondaryPhoneDisplay} (Sales)
                </a>
                {SITE_CONFIG.contact.servicePhones.map((sp) => (
                  <a
                    key={sp.href}
                    href={sp.href}
                    className="block text-xs text-neutral-500 hover:text-white transition-colors"
                  >
                    {sp.display} (Service)
                  </a>
                ))}
              </div>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-[#f26522]" />
              {SITE_CONFIG.contact.emailHref ? (
                <a
                  href={SITE_CONFIG.contact.emailHref}
                  className="hover:text-white transition-colors break-all"
                >
                  {SITE_CONFIG.contact.emailDisplay}
                </a>
              ) : (
                <span className="break-all">{SITE_CONFIG.contact.emailDisplay}</span>
              )}
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#f26522]" />
              <span>{SITE_CONFIG.contact.businessHours}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#08090b]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-neutral-500 sm:flex-row sm:px-6">
          <p>&copy; {year} {SITE_CONFIG.brandName}. All rights reserved.</p>
          <p>
            Saharanpur, Uttar Pradesh, India &bull;{" "}
            <a
              href={SITE_CONFIG.contact.emailHref}
              className="text-neutral-400 hover:text-[#f26522] transition-colors"
            >
              {SITE_CONFIG.contact.emailDisplay}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
