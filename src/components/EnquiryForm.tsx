"use client";

import { useState, FormEvent } from "react";
import { Send, CheckCircle2, AlertCircle, MessageSquare, Loader2 } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/site-config";
import { PRODUCTS } from "@/lib/products";

export type EnquiryType =
  | "general"
  | "product"
  | "dealer"
  | "distributor"
  | "service"
  | "spare-parts"
  | "technical"
  | "catalogue";

interface EnquiryFormProps {
  defaultType?: EnquiryType;
  defaultProduct?: string;
  submitLabel?: string;
  heading?: string;
  subheading?: string;
}

export function EnquiryForm({
  defaultType = "general",
  defaultProduct = "",
  submitLabel = "Submit Enquiry",
  heading,
  subheading,
}: EnquiryFormProps) {
  const [type, setType] = useState<string>(defaultType);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [product, setProduct] = useState(defaultProduct);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [backendUnconfigured, setBackendUnconfigured] = useState(false);

  const validate = (): string | null => {
    if (!name.trim() || name.trim().length < 2) {
      return "Please enter your full name.";
    }
    if (!phone.trim() && !email.trim()) {
      return "Please enter either your phone/WhatsApp number or email address.";
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return "Please enter a valid email address.";
    }
    if (!message.trim() || message.trim().length < 10) {
      return "Please enter a short message (at least 10 characters).";
    }
    return null;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setBackendUnconfigured(false);

    const validationError = validate();
    if (validationError) {
      setStatus("error");
      setFeedback(validationError);
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          name,
          company,
          phone,
          email,
          city,
          product,
          message,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
        code?: string;
      };

      if (response.ok && data.ok) {
        setStatus("success");
        setFeedback(
          data.message || "Thank you. Your enquiry has been submitted successfully."
        );
        setName("");
        setCompany("");
        setPhone("");
        setEmail("");
        setCity("");
        if (!defaultProduct) setProduct("");
        setMessage("");
        return;
      }

      if (data.code === "BACKEND_NOT_CONFIGURED") {
        setBackendUnconfigured(true);
      }

      setStatus("error");
      setFeedback(
        data.error || "Unable to submit your enquiry right now. Please try again."
      );
    } catch {
      setStatus("error");
      setFeedback(
        "A network error occurred. Please check your connection and try again."
      );
    }
  };

  const whatsappPreviewMessage = `Hello BOSSWELD, I have a ${type} enquiry.${
    product ? ` Model: ${product}.` : ""
  } Name: ${name || "[Your Name]"}. ${message || "Please share details."}`;
  const whatsappUrl = buildWhatsAppUrl(whatsappPreviewMessage);

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-neutral-200 bg-white p-6 sm:p-8"
    >
      {heading && (
        <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[#0b0c0e]">
          {heading}
        </h3>
      )}
      {subheading && (
        <p className="mt-1.5 text-sm text-neutral-600">{subheading}</p>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-type"
            className="block text-xs font-bold uppercase tracking-wider text-neutral-700"
          >
            Enquiry Type
          </label>
          <select
            id="enquiry-type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="mt-1.5 w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#111317] outline-none transition-colors focus:border-[#f26522]"
          >
            <option value="general">General Enquiry</option>
            <option value="product">Product Quote &amp; Specs</option>
            <option value="dealer">Become a Dealer</option>
            <option value="distributor">Become a Distributor</option>
            <option value="service">Service &amp; Repair Support</option>
            <option value="spare-parts">Spare Parts Enquiry</option>
            <option value="technical">Technical Consultation</option>
            <option value="catalogue">Catalogue Request</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="enquiry-product"
            className="block text-xs font-bold uppercase tracking-wider text-neutral-700"
          >
            Product Model (Optional)
          </label>
          <select
            id="enquiry-product"
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            className="mt-1.5 w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#111317] outline-none transition-colors focus:border-[#f26522]"
          >
            <option value="">Select a model (optional)</option>
            {PRODUCTS.map((item) => (
              <option key={item.slug} value={item.model}>
                {item.model} — {item.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="enquiry-name"
            className="block text-xs font-bold uppercase tracking-wider text-neutral-700"
          >
            Full Name <span className="text-[#f26522]">*</span>
          </label>
          <input
            id="enquiry-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#111317] outline-none transition-colors focus:border-[#f26522]"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-company"
            className="block text-xs font-bold uppercase tracking-wider text-neutral-700"
          >
            Company / Workshop
          </label>
          <input
            id="enquiry-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Business name (optional)"
            className="mt-1.5 w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#111317] outline-none transition-colors focus:border-[#f26522]"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-phone"
            className="block text-xs font-bold uppercase tracking-wider text-neutral-700"
          >
            Phone / WhatsApp <span className="text-[#f26522]">*</span>
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 XXXXX XXXXX"
            className="mt-1.5 w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#111317] outline-none transition-colors focus:border-[#f26522]"
          />
        </div>

        <div>
          <label
            htmlFor="enquiry-email"
            className="block text-xs font-bold uppercase tracking-wider text-neutral-700"
          >
            Email Address
          </label>
          <input
            id="enquiry-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-1.5 w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#111317] outline-none transition-colors focus:border-[#f26522]"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="enquiry-city"
            className="block text-xs font-bold uppercase tracking-wider text-neutral-700"
          >
            City &amp; State
          </label>
          <input
            id="enquiry-city"
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g., Pune, Maharashtra"
            className="mt-1.5 w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#111317] outline-none transition-colors focus:border-[#f26522]"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="enquiry-message"
            className="block text-xs font-bold uppercase tracking-wider text-neutral-700"
          >
            Message / Requirement <span className="text-[#f26522]">*</span>
          </label>
          <textarea
            id="enquiry-message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share product model, quantity, delivery city, or support question..."
            className="mt-1.5 w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#111317] outline-none transition-colors focus:border-[#f26522]"
          />
        </div>
      </div>

      {/* Feedback Messages */}
      {status === "success" && (
        <div
          role="status"
          className="mt-5 flex items-start gap-2.5 border border-emerald-300 bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <span>{feedback}</span>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <div className="space-y-1">
            <p className="font-medium">{feedback}</p>
            {backendUnconfigured && (
              <p className="text-xs text-amber-900/90">
                {SITE_CONFIG.formsNotice}
              </p>
            )}
          </div>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-2 bg-[#f26522] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#d95314] disabled:opacity-60 cursor-pointer"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              {submitLabel}
            </>
          )}
        </button>

        {whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 border border-[#0b0c0e] px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0b0c0e] transition-colors hover:bg-[#0b0c0e] hover:text-white"
          >
            <MessageSquare className="h-4 w-4" />
            Send on WhatsApp
          </a>
        ) : (
          <span className="text-xs text-neutral-500">
            WhatsApp shortcut activates once your phone number is configured in{" "}
            <code className="text-neutral-700">site-config.ts</code>.
          </span>
        )}
      </div>
    </form>
  );
}
