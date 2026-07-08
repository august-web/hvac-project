import Link from "next/link";
import Image from "next/image";
import { Phone, ChevronRight, Star } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-navy">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1800&q=80"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-25"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/92 to-brand-navy/60" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="max-w-3xl">
          <div className="mb-6 inline-flex flex-wrap items-center gap-x-4 gap-y-1 rounded-lg bg-white/10 px-4 py-2 text-sm text-white/90">
            <span className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-brand-amber text-brand-amber" />
              4.9 - 6,207+ Reviews
            </span>
            <span className="hidden sm:inline">&middot;</span>
            <span>45+ Years</span>
            <span className="hidden sm:inline">&middot;</span>
            <span>24/7 Emergency</span>
            <span className="hidden sm:inline">&middot;</span>
            <span>Licensed &amp; Insured</span>
          </div>

          <h1 className="mb-6 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Nashville&apos;s Trusted Heating, Cooling, Electrical &amp; Plumbing
            Experts
          </h1>

          <p className="mb-8 text-lg text-white/80 sm:text-xl">
            45 years of honest service, clear explanations, and work you can
            count on — anytime, day or night.
          </p>

          <div className="flex flex-wrap items-center gap-4">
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
              Get Free Estimate
              <ChevronRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
          <div className="hidden lg:block">
            <div className="rounded-xl border border-white/15 bg-white/10 p-3 shadow-2xl backdrop-blur">
              <Image
                src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=900&q=80"
                alt="Home service technician checking mechanical equipment"
                width={900}
                height={675}
                className="aspect-[4/3] w-full rounded-lg object-cover"
              />
              <div className="grid grid-cols-3 gap-2 pt-3 text-center text-white">
                <div className="rounded-lg bg-white/10 px-3 py-3">
                  <div className="text-xl font-black">24/7</div>
                  <div className="text-[10px] uppercase tracking-wider text-white/70">
                    Dispatch
                  </div>
                </div>
                <div className="rounded-lg bg-white/10 px-3 py-3">
                  <div className="text-xl font-black">45+</div>
                  <div className="text-[10px] uppercase tracking-wider text-white/70">
                    Years
                  </div>
                </div>
                <div className="rounded-lg bg-white/10 px-3 py-3">
                  <div className="text-xl font-black">Free</div>
                  <div className="text-[10px] uppercase tracking-wider text-white/70">
                    Estimates
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
