import Link from "next/link";

interface BrandLogoProps {
  variant?: "light" | "dark";
  href?: string;
}

export function BrandLogo({ variant = "dark", href = "/" }: BrandLogoProps) {
  const textColor = variant === "light" ? "text-white" : "text-[#0b0c0e]";
  const subColor = variant === "light" ? "text-neutral-400" : "text-neutral-500";

  const content = (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        aria-hidden="true"
        className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#f26522] text-white"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 78%, 78% 100%, 0 100%)" }}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="square"
          strokeLinejoin="miter"
        >
          <path d="M5 4h8.5a3.5 3.5 0 0 1 0 7H5V4Z" />
          <path d="M5 11h9.5a4 4 0 0 1 0 8H5v-8Z" />
          <path d="M18.5 3.5l2.5 2.5" stroke="#0b0c0e" strokeWidth="2.2" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-2xl font-extrabold tracking-[0.06em] ${textColor}`}
        >
          BOSS<span className="text-[#f26522]">WELD</span>
        </span>
        <span
          className={`text-[9px] font-semibold uppercase tracking-[0.22em] ${subColor}`}
        >
          Welding &amp; Power Tools
        </span>
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      aria-label="BOSSWELD Home"
      className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f26522] rounded-sm"
    >
      {content}
    </Link>
  );
}
