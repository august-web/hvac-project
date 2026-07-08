import Link from "next/link";
import { Phone, ClipboardList } from "lucide-react";

export default function CTASection() {
  return (
    <section className="bg-brand-navy py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
          Ready to Get Started?
        </h2>
        <p className="mb-8 text-lg text-white/80">
          Whether it&apos;s a scheduled repair, a new installation, or a
          full-home electrical upgrade — we&apos;re just a call or click away.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="tel:+16155026964"
            className="inline-flex items-center gap-2 rounded-lg bg-brand-ember px-6 py-3 text-base font-bold text-white shadow-lg transition-all hover:bg-brand-ember-light hover:shadow-xl"
          >
            <Phone className="h-5 w-5" />
            Call (615) 502-6964
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg border-2 border-white/30 px-6 py-3 text-base font-semibold text-white transition-all hover:border-white/60 hover:bg-white/10"
          >
            <ClipboardList className="h-5 w-5" />
            Schedule Online
          </Link>
        </div>
      </div>
    </section>
  );
}
