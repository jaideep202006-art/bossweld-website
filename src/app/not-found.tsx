import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-[#f4f5f7] px-4 py-20">
      <div className="max-w-lg border border-neutral-200 bg-white p-10 text-center">
        <p className="font-display text-6xl font-extrabold text-[#f26522]">404</p>
        <h1 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-wide text-[#0b0c0e]">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-neutral-600">
          The page or product URL you requested does not exist or may have been
          moved. Browse our catalogue to find the right BOSSWELD model.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#0b0c0e] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#f26522] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back Home
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 border border-neutral-300 px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#0b0c0e] hover:border-[#f26522] hover:text-[#f26522] transition-colors"
          >
            View Products
          </Link>
        </div>
      </div>
    </section>
  );
}
