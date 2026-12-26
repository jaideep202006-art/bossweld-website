import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  backgroundImage?: string;
  backgroundAlt?: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  backgroundImage,
  backgroundAlt = "",
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#0b0c0e] py-16 text-white sm:py-20 lg:py-24">
      {backgroundImage && (
        <>
          <Image
            src={backgroundImage}
            alt={backgroundAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-30"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0b0c0e] via-[#0b0c0e]/90 to-[#0b0c0e]/60"
          />
        </>
      )}
      {!backgroundImage && (
        <div aria-hidden="true" className="absolute inset-0 bg-industrial-grid" />
      )}
      <div
        aria-hidden="true"
        className="absolute left-0 top-0 bottom-0 w-1 bg-[#f26522]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-neutral-400">
            {breadcrumbs.map((crumb, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return (
                <li key={`${crumb.label}-${index}`} className="inline-flex items-center gap-1.5">
                  {crumb.href && !isLast ? (
                    <Link
                      href={crumb.href}
                      className="hover:text-[#f26522] transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className={isLast ? "text-neutral-200 font-medium" : ""}>
                      {crumb.label}
                    </span>
                  )}
                  {!isLast && <ChevronRight className="h-3.5 w-3.5 text-neutral-600" />}
                </li>
              );
            })}
          </ol>
        </nav>

        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f26522]">
          {eyebrow}
        </p>
        <h1 className="mt-2 max-w-3xl font-display text-4xl font-extrabold uppercase tracking-wide text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
