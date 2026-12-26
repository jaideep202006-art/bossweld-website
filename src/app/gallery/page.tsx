import { buildPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { GalleryClient, GalleryItem } from "@/components/GalleryClient";
import { PRODUCTS, getProductImageSrc } from "@/lib/products";

export const metadata = buildPageMetadata({
  title: "Gallery",
  description:
    "View BOSSWELD product photographs, industrial equipment previews, and workshop imagery.",
  path: "/gallery",
});

export default function GalleryPage() {
  const productGalleryItems: GalleryItem[] = [
    ...PRODUCTS.map((product) => ({
      id: product.slug,
      title: product.name,
      category: product.category,
      src: getProductImageSrc(product.imageFilename),
      alt: product.imageAlt,
      caption: product.shortDescription,
      href: `/products/${product.slug}`,
    })),
    {
      id: "bw-801-banner",
      title: "BW-801 Angle Grinder — Action Banner",
      category: "Angle Grinders",
      src: "/images/bw-801-poster.jpg",
      alt: "BOSSWELD BW-801 850W angle grinder action banner poster",
      caption: "850W • 11000 RPM • 220V~ • 100mm — Cutting, Grinding, Polishing",
      href: "/products/bw-801",
    },
  ];

  const workshopGalleryItems: GalleryItem[] = [
    {
      id: "workshop-arc-welding",
      title: "Steel Fabrication & Welding Bay",
      category: "Workshop",
      src: "/images/hero-welding.jpg",
      alt: "Fabricator performing arc welding with sparks in dark workshop",
      caption: "Illustrative industrial welding environment photograph.",
    },
    {
      id: "workshop-interior",
      title: "Metalworking Workshop Interior",
      category: "Workshop",
      src: "/images/about-workshop.jpg",
      alt: "Modern metalworking workshop interior with steel workbench",
      caption: "Illustrative workshop setting preview.",
    },
    {
      id: "workshop-internals",
      title: "Equipment Cooling & Internals",
      category: "Workshop",
      src: "/images/tech-internals.jpg",
      alt: "Macro detail of anodized cooling fins and industrial welding internals",
      caption: "Illustrative engineering detail photograph.",
    },
  ];

  const items: GalleryItem[] = [...productGalleryItems, ...workshopGalleryItems];

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Equipment & Workshop Gallery"
        description="Browse BOSSWELD product images and workshop scenes. Click any image to open a full-size viewer with keyboard navigation."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-l-4 border-[#f26522] bg-[#f9fafb] p-4 text-xs text-neutral-700 sm:text-sm">
            <span>
              Official <strong>BOSSWELD</strong> product photography and
              specification sheets across welding machines, angle grinders, and
              air compressors. Click any image to view full size.
            </span>
          </div>

          <GalleryClient items={items} />
        </div>
      </section>
    </>
  );
}
