import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

interface SeoOptions {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  ogImage = "/images/hero-welding.jpg",
}: SeoOptions): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${SITE_CONFIG.domain.replace(/\/$/, "")}${normalizedPath}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title} | ${SITE_CONFIG.brandName}`,
      description,
      url,
      siteName: SITE_CONFIG.brandName,
      locale: SITE_CONFIG.locale,
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${title} - ${SITE_CONFIG.brandName}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_CONFIG.brandName}`,
      description,
      images: [ogImage],
    },
  };
}
