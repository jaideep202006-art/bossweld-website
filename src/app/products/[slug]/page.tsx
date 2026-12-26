import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ChevronRight,
  ArrowRight,
  MessageSquare,
  CheckCircle2,
  Wrench,
  AlertCircle,
  Phone,
} from "lucide-react";
import {
  PRODUCTS,
  getProductBySlug,
  getRelatedProducts,
  getProductImageSrc,
} from "@/lib/products";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";
import { buildPageMetadata } from "@/lib/seo";
import { ProductCard } from "@/components/ProductCard";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return buildPageMetadata({
      title: "Product Not Found",
      description: "The requested BOSSWELD product could not be found.",
      path: `/products/${slug}`,
    });
  }

  return buildPageMetadata({
    title: `${product.name} (${product.model})`,
    description: product.shortDescription,
    path: `/products/${product.slug}`,
    ogImage: getProductImageSrc(product.imageFilename),
  });
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product, 3);
  const imageSrc = getProductImageSrc(product.imageFilename);
  const whatsappUrl = buildWhatsAppUrl(
    `Hello BOSSWELD, I would like pricing and verified technical specifications for ${product.name} (Model: ${product.model}).`
  );

  const baseUrl = SITE_CONFIG.domain.replace(/\/$/, "");

  // Accurate Product structured data (omits fabricated ratings, prices, or unverified specs)
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    model: product.model,
    sku: product.model,
    category: product.category,
    description: product.shortDescription,
    image: [`${baseUrl}${imageSrc}`],
    brand: {
      "@type": "Brand",
      name: SITE_CONFIG.brandName,
    },
    url: `${baseUrl}/products/${product.slug}`,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: baseUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Products",
        item: `${baseUrl}/products`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.category,
        item: `${baseUrl}/products?category=${encodeURIComponent(product.category)}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: product.name,
        item: `${baseUrl}/products/${product.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Breadcrumb Bar */}
      <div className="border-b border-neutral-200 bg-[#f4f5f7]">
        <div className="mx-auto max-w-7xl px-4 py-3.5 sm:px-6">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-neutral-500">
              <li>
                <Link href="/" className="hover:text-[#f26522] transition-colors">
                  Home
                </Link>
              </li>
              <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
              <li>
                <Link
                  href="/products"
                  className="hover:text-[#f26522] transition-colors"
                >
                  Products
                </Link>
              </li>
              <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
              <li>
                <Link
                  href={`/products?category=${encodeURIComponent(product.category)}`}
                  className="hover:text-[#f26522] transition-colors"
                >
                  {product.category}
                </Link>
              </li>
              <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
              <li className="font-semibold text-[#0b0c0e]">{product.model}</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Main Product Hero */}
      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14">
          {/* Image Panel */}
          <div className="lg:col-span-6">
            <div className="relative aspect-square w-full overflow-hidden border border-neutral-200 bg-[#f3f4f6]">
              <Image
                src={imageSrc}
                alt={product.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <span className="absolute left-4 top-4 bg-[#0b0c0e] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-white">
                {product.model}
              </span>
            </div>
            <p className="mt-2.5 text-xs text-neutral-500">
              Preview image mapped to{" "}
              <code className="text-neutral-700">
                public/products/{product.imageFilename}
              </code>
              .
            </p>
          </div>

          {/* Info Panel */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <span className="inline-flex w-fit items-center bg-[#fff2eb] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#f26522]">
              {product.category}
            </span>
            <h1 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-wide text-[#0b0c0e] sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-neutral-500">
              Model Number:{" "}
              <span className="text-[#0b0c0e]">{product.model}</span>
            </p>

            <p className="mt-5 text-base leading-relaxed text-neutral-700">
              {product.fullDescription}
            </p>

            {product.technologyNote && (
              <div className="mt-5 flex items-start gap-2.5 border-l-4 border-amber-500 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-950">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <span>{product.technologyNote}</span>
              </div>
            )}

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <Link
                href={`/contact?type=product&product=${encodeURIComponent(product.model)}`}
                className="inline-flex items-center justify-center gap-2 bg-[#f26522] px-6 py-4 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#d95314]"
              >
                Product Enquiry
                <ArrowRight className="h-4 w-4" />
              </Link>

              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#0b0c0e] px-6 py-4 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-neutral-800"
                >
                  <MessageSquare className="h-4 w-4 text-[#f26522]" />
                  WhatsApp Enquiry
                </a>
              ) : (
                <Link
                  href="/contact?type=product"
                  className="inline-flex items-center justify-center gap-2 border border-[#0b0c0e] px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#0b0c0e] transition-colors hover:bg-[#0b0c0e] hover:text-white"
                >
                  <Phone className="h-4 w-4" />
                  Request Spec Sheet
                </Link>
              )}
            </div>

            <div className="mt-7 grid grid-cols-2 gap-4 border-t border-neutral-200 pt-6 text-xs text-neutral-600">
              <div>
                <p className="font-bold uppercase tracking-wider text-[#0b0c0e]">
                  Availability
                </p>
                <p className="mt-0.5">Confirm via direct enquiry</p>
              </div>
              <div>
                <p className="font-bold uppercase tracking-wider text-[#0b0c0e]">
                  Bulk / Dealer Orders
                </p>
                <Link
                  href="/dealers"
                  className="mt-0.5 inline-block text-[#f26522] hover:underline"
                >
                  View Partnership Info
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specs, Features & Applications */}
      <section className="border-y border-neutral-200 bg-[#f4f5f7] py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12">
          {/* Technical Specifications Table */}
          <div className="lg:col-span-7">
            <div className="border border-neutral-200 bg-white">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 bg-[#0b0c0e] px-6 py-4 text-white">
                <h2 className="font-display text-2xl font-bold uppercase tracking-wide">
                  Technical Specifications
                </h2>
                <span className="text-[10px] font-bold uppercase tracking-widest text-amber-300">
                  Editable Placeholders
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <tbody className="divide-y divide-neutral-200">
                    {product.specifications.map((spec) => (
                      <tr key={spec.label} className="hover:bg-neutral-50">
                        <th
                          scope="row"
                          className="w-1/2 px-6 py-3.5 font-semibold text-[#0b0c0e]"
                        >
                          {spec.label}
                        </th>
                        <td
                          className={`px-6 py-3.5 ${
                            spec.isPlaceholder
                              ? "italic text-neutral-500"
                              : "text-neutral-800"
                          }`}
                        >
                          {spec.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="border-t border-neutral-200 bg-amber-50 px-6 py-3 text-xs text-amber-950">
                No technical figures are invented. Update{" "}
                <code className="font-semibold">src/lib/products.ts</code> with
                verified manufacturer datasheet values.
              </div>
            </div>
          </div>

          {/* Features & Applications */}
          <div className="space-y-6 lg:col-span-5">
            <div className="border border-neutral-200 bg-white p-6">
              <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-[#0b0c0e]">
                Key Features
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-neutral-700">
                {product.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#f26522]" />
                    <span className={feat.startsWith("[") ? "italic text-neutral-500" : ""}>
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-neutral-200 bg-white p-6">
              <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-[#0b0c0e]">
                Applications
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-neutral-700">
                {product.applications.map((app, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Wrench className="mt-0.5 h-4 w-4 shrink-0 text-[#f26522]" />
                    <span className={app.startsWith("[") ? "italic text-neutral-500" : ""}>
                      {app}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f26522]">
                Explore More
              </p>
              <h2 className="mt-1 font-display text-3xl font-extrabold uppercase tracking-wide text-[#0b0c0e]">
                Related Products
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0b0c0e] hover:text-[#f26522] transition-colors"
            >
              View All Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((related) => (
              <ProductCard key={related.slug} product={related} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
