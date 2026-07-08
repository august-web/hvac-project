import Link from "next/link";
import { Home, Phone } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <div className="mb-6 text-8xl font-bold text-brand-ember/20">404</div>
      <h1 className="mb-4 text-3xl font-bold text-brand-navy sm:text-4xl">
        Looks Like You&apos;ve Lost Your Way
      </h1>
      <p className="mb-8 max-w-md text-lg text-slate-600">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
        Let&apos;s get you back to safety.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-brand-navy px-6 py-3 text-base font-semibold text-white shadow transition-all hover:bg-brand-navy/90 hover:shadow-lg"
        >
          <Home className="h-5 w-5" />
          Back to Home
        </Link>
        <a
          href="tel:+16155026964"
          className="inline-flex items-center gap-2 rounded-lg bg-brand-ember px-6 py-3 text-base font-semibold text-white shadow transition-all hover:bg-brand-ember-light hover:shadow-lg"
        >
          <Phone className="h-5 w-5" />
          Call (615) 502-6964
        </a>
      </div>
    </div>
  );
}
