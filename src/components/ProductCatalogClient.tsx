"use client";

import { useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { PRODUCTS, PRODUCT_CATEGORIES, ProductCategory } from "@/lib/products";
import { ProductCard } from "./ProductCard";

const ALL_CATEGORIES = "All";

export function ProductCatalogClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialCategory = searchParams.get("category") || ALL_CATEGORIES;
  const validCategories = [
    ALL_CATEGORIES,
    ...PRODUCT_CATEGORIES.map((c) => c.name),
  ];

  const [selectedCategory, setSelectedCategory] = useState<string>(
    validCategories.includes(initialCategory) ? initialCategory : ALL_CATEGORIES
  );
  const [query, setQuery] = useState(searchParams.get("q") || "");

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    const params = new URLSearchParams();
    if (category !== ALL_CATEGORIES) {
      params.set("category", category);
    }
    const qs = params.toString();
    router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === ALL_CATEGORIES ||
        product.category === (selectedCategory as ProductCategory);
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.model.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, query]);

  const countForCategory = (category: string) => {
    if (category === ALL_CATEGORIES) return PRODUCTS.length;
    return PRODUCTS.filter((p) => p.category === category).length;
  };

  return (
    <div className="space-y-8">
      {/* Search & Category Filter Bar */}
      <div className="flex flex-col gap-5 border border-neutral-200 bg-[#f4f5f7] p-4 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-600">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#f26522]" />
            Filter:
          </span>
          {validCategories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategorySelect(category)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  active
                    ? "bg-[#f26522] text-white"
                    : "border border-neutral-300 bg-white text-neutral-800 hover:border-[#f26522] hover:text-[#f26522]"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`text-[10px] ${
                    active ? "text-orange-100" : "text-neutral-400"
                  }`}
                >
                  ({countForCategory(category)})
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-80">
          <label htmlFor="product-search" className="sr-only">
            Search products by name, model, or category
          </label>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input
            id="product-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search model (e.g. ARC-315T, BW-G15)..."
            className="w-full border border-neutral-300 bg-white py-2.5 pl-10 pr-9 text-sm text-[#111317] outline-none transition-colors focus:border-[#f26522]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-neutral-400 hover:text-neutral-800 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Results Summary */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-neutral-600">
        <p>
          Showing{" "}
          <strong className="font-semibold text-[#0b0c0e]">
            {filteredProducts.length}
          </strong>{" "}
          {filteredProducts.length === 1 ? "product" : "products"}
          {selectedCategory !== ALL_CATEGORIES && (
            <>
              {" "}
              in <strong className="text-[#0b0c0e]">{selectedCategory}</strong>
            </>
          )}
          {query && (
            <>
              {" "}
              matching &ldquo;<span className="text-[#0b0c0e]">{query}</span>&rdquo;
            </>
          )}
        </p>

        {(selectedCategory !== ALL_CATEGORIES || query) && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              handleCategorySelect(ALL_CATEGORIES);
            }}
            className="text-xs font-bold uppercase tracking-wider text-[#f26522] hover:underline cursor-pointer"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product, index) => (
            <ProductCard
              key={product.slug}
              product={product}
              priority={index < 3}
            />
          ))}
        </div>
      ) : (
        <div className="border border-dashed border-neutral-300 bg-[#f9fafb] px-6 py-16 text-center">
          <p className="font-display text-2xl font-bold uppercase tracking-wide text-[#0b0c0e]">
            No Matching Products Found
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-neutral-600">
            Try clearing your search term or switching to another equipment
            category.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              handleCategorySelect(ALL_CATEGORIES);
            }}
            className="mt-5 inline-flex items-center justify-center bg-[#0b0c0e] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#f26522] transition-colors cursor-pointer"
          >
            Show All Products
          </button>
        </div>
      )}
    </div>
  );
}
