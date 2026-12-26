import { Suspense } from "react";
import Link from "next/link";
import { Download, ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { ProductCatalogClient } from "@/components/ProductCatalogClient";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata = buildPageMetadata({
  title: "Products Catalogue — Welding Machines, Angle Grinders & Air Compressors",
  description:
    "Browse BOSSWELD welding machines (ARC-355T, ARC-315T, ARC-265T, BW-265T, MMA-315i, MMA-250i), angle grinders (BW-G15, BW-801), and BW-2550 air compressor.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Product Catalogue"
        title="Welding Machines, Grinders & Compressors"
        description="Search by model number or filter by category. Select any model to view its dedicated page, specification placeholders, and enquiry options."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Suspense
            fallback={
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div
                    key={n}
                    className="h-[420px] animate-pulse border border-neutral-200 bg-neutral-100"
                  />
                ))}
              </div>
            }
          >
            <ProductCatalogClient />
          </Suspense>

          {/* Catalogue Download / Request Strip */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-neutral-200 bg-[#0b0c0e] p-8 text-white md:flex-row md:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f26522]">
                Product Catalogue PDF
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold uppercase tracking-wide sm:text-3xl">
                {SITE_CONFIG.cataloguePdfUrl
                  ? "Download the Official BOSSWELD Catalogue"
                  : "Need the Complete Specification Sheet or PDF?"}
              </h2>
              <p className="mt-1.5 text-sm text-neutral-400">
                {SITE_CONFIG.cataloguePdfUrl
                  ? "Get offline access to our latest equipment overview and model numbers."
                  : "Request the catalogue PDF through our enquiry form — direct download activates once your PDF file is added to public/catalogue/."}
              </p>
            </div>
            {SITE_CONFIG.cataloguePdfUrl ? (
              <a
                href={SITE_CONFIG.cataloguePdfUrl}
                download
                className="inline-flex shrink-0 items-center gap-2 bg-[#f26522] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#d95314] transition-colors"
              >
                <Download className="h-4 w-4" />
                Download PDF
              </a>
            ) : (
              <Link
                href="/contact?type=catalogue"
                className="inline-flex shrink-0 items-center gap-2 bg-[#f26522] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#d95314] transition-colors"
              >
                Request Catalogue
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
