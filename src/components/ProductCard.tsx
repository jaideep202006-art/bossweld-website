import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Product, getProductImageSrc } from "@/lib/products";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#f26522]/70 hover:shadow-lg">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[4/5] w-full overflow-hidden bg-[#f8f9fa]"
        aria-label={`View ${product.name}`}
      >
        <Image
          src={getProductImageSrc(product.imageFilename)}
          alt={product.imageAlt}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-contain p-1.5 transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 bg-[#0b0c0e]/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
          {product.model}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#f26522]">
          {product.category}
        </p>
        <h3 className="mt-1.5 font-display text-xl font-bold uppercase tracking-wide text-[#0b0c0e] group-hover:text-[#f26522] transition-colors">
          <Link href={`/products/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600">
          {product.shortDescription}
        </p>

        <div className="mt-5 flex items-center gap-2.5 pt-4 border-t border-neutral-100">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex flex-1 items-center justify-center gap-2 bg-[#0b0c0e] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#f26522]"
          >
            Shop Now
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
