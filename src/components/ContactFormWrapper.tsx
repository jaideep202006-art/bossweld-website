"use client";

import { useSearchParams } from "next/navigation";
import { EnquiryForm, EnquiryType } from "./EnquiryForm";

const ALLOWED_TYPES: EnquiryType[] = [
  "general",
  "product",
  "dealer",
  "distributor",
  "service",
  "spare-parts",
  "technical",
  "catalogue",
];

export function ContactFormWrapper() {
  const searchParams = useSearchParams();
  const rawType = searchParams.get("type") || "general";
  const defaultType: EnquiryType = ALLOWED_TYPES.includes(rawType as EnquiryType)
    ? (rawType as EnquiryType)
    : "general";
  const defaultProduct = searchParams.get("product") || "";

  return (
    <EnquiryForm
      defaultType={defaultType}
      defaultProduct={defaultProduct}
      submitLabel="Send Enquiry"
      heading="Send Us a Message"
      subheading="All required fields are validated before submission."
    />
  );
}
