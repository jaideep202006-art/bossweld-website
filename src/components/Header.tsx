"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Mail, Download, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { NAV_ITEMS, SITE_CONFIG } from "@/lib/site-config";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#0b0c0e]/95 backdrop-blur-md">
      {/* Top Industrial Utility Strip */}
      <div className="hidden border-b border-white/10 bg-[#08090b] text-xs text-neutral-300 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <p className="tracking-wide text-neutral-400">
            BOSSWELD — Welding Machines, Angle Grinders &amp; Air Compressors
          </p>
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5 text-neutral-300">
              <Phone className="h-3.5 w-3.5 text-[#f26522]" />
              {SITE_CONFIG.contact.phoneHref ? (
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="hover:text-white transition-colors"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              ) : (
                <span>{SITE_CONFIG.contact.phoneDisplay}</span>
              )}
            </span>
            <span className="inline-flex items-center gap-1.5 text-neutral-300">
              <Mail className="h-3.5 w-3.5 text-[#f26522]" />
              {SITE_CONFIG.contact.emailHref ? (
                <a
                  href={SITE_CONFIG.contact.emailHref}
                  className="hover:text-white transition-colors"
                >
                  {SITE_CONFIG.contact.emailDisplay}
                </a>
              ) : (
                <Link href="/contact" className="hover:text-white transition-colors">
                  {SITE_CONFIG.contact.emailDisplay}
                </Link>
              )}
            </span>
            {SITE_CONFIG.cataloguePdfUrl ? (
              <a
                href={SITE_CONFIG.cataloguePdfUrl}
                download
                className="inline-flex items-center gap-1.5 font-medium text-[#f26522] hover:text-orange-400 transition-colors"
              >
                <Download className="h-3.5 w-3.5" />
                Catalogue PDF
              </a>
            ) : (
              <Link
                href="/contact?type=catalogue"
                className="inline-flex items-center gap-1 font-medium text-[#f26522] hover:text-orange-400 transition-colors"
              >
                Request Catalogue
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[72px]">
        <BrandLogo variant="light" />

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 xl:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3 py-2 text-[13px] font-medium whitespace-nowrap transition-colors ${
                  active
                    ? "text-[#f26522]"
                    : "text-neutral-200 hover:text-white"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 -bottom-[17px] h-[2px] bg-[#f26522]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-[#f26522] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#d95314]"
          >
            Enquire Now
          </Link>
        </div>

        {/* Tablet/Mobile Menu Button */}
        <div className="flex items-center gap-2 xl:hidden">
          <Link
            href="/products"
            className="hidden sm:inline-flex items-center justify-center border border-white/20 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:border-[#f26522] hover:text-[#f26522] transition-colors"
          >
            Products
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center border border-white/15 bg-white/5 text-white transition-colors hover:border-[#f26522] hover:text-[#f26522]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="fixed inset-x-0 top-16 bottom-0 z-50 overflow-y-auto bg-[#0b0c0e] border-t border-white/10 xl:hidden"
        >
          <nav
            aria-label="Mobile Navigation"
            className="flex flex-col divide-y divide-white/10 px-4 py-4"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between py-3.5 text-base font-medium transition-colors ${
                    active ? "text-[#f26522]" : "text-neutral-100 hover:text-[#f26522]"
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-50" />
                </Link>
              );
            })}
          </nav>
          <div className="border-t border-white/10 p-4 space-y-3">
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center bg-[#f26522] px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-white hover:bg-[#d95314] transition-colors"
            >
              Send Business Enquiry
            </Link>
            <div className="rounded bg-white/5 p-3.5 text-xs text-neutral-300 space-y-1.5">
              <p className="font-semibold text-white uppercase tracking-wider">
                Contact Details
              </p>
              <p>Phone: {SITE_CONFIG.contact.phoneDisplay}</p>
              <p>Email: {SITE_CONFIG.contact.emailDisplay}</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
