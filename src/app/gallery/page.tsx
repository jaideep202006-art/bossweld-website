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
  const productGalleryItems: GalleryItem[] = PRODUCTS.map((product) => ({
    id: product.slug,
    title: product.name,
    category: product.category,
    src: getProductImageSrc(product.imageFilename),
    alt: product.imageAlt,
    caption: `Model: ${product.model} — mapped to public/products/${product.imageFilename}`,
    href: `/products/${product.slug}`,
  }));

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
          <div className="mb-8 border-l-4 border-amber-500 bg-amber-50 p-4 text-xs text-amber-950 sm:text-sm">
            <strong>Image Note:</strong> Product cards load from your exact{" "}
            <code className="font-semibold">public/products/</code> filenames.
            Replace the preview files with your original photographs anytime
            without changing code. Manufacturing photos can be added once
            supplied.
          </div>

          <GalleryClient items={items} />
        </div>
      </section>
    </>
  );
}
