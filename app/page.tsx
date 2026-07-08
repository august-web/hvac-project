import Link from "next/link";
import { Flame, Snowflake, Zap, Droplets, ChevronRight, ArrowRight } from "lucide-react";
import Hero from "@/components/hero";
import ServiceCard from "@/components/service-card";
import TrustSection from "@/components/trust-section";
import EmergencyBanner from "@/components/emergency-banner";
import ReviewCard from "@/components/review-card";
import CTASection from "@/components/cta-section";
import PremiumImage from "@/components/premium-image";

const services = [
  {
    title: "Heating",
    description: "Furnace repair, heat pump service, boiler maintenance, and new system installations to keep your home warm all winter.",
    href: "/services/heating",
    icon: Flame,
    accent: "ember" as const,
  },
  {
    title: "Cooling",
    description: "AC repairs, ductless mini-splits, central air installation, and seasonal maintenance for reliable summer comfort.",
    href: "/services/cooling",
    icon: Snowflake,
    accent: "teal" as const,
  },
  {
    title: "Electrical",
    description: "Panel upgrades, wiring repairs, lighting installation, surge protection, and whole-home electrical solutions.",
    href: "/services/electrical",
    icon: Zap,
    accent: "ember" as const,
  },
  {
    title: "Plumbing",
    description: "Pipe repairs, drain cleaning, water heater service, fixture installation, and leak detection you can trust.",
    href: "/services/plumbing",
    icon: Droplets,
    accent: "teal" as const,
  },
];

const reviews = [
  {
    name: "Sarah M.",
    text: "Our furnace went out on the coldest night of the year. Pioneer had a technician at our door within an hour. He explained everything clearly, fixed the problem, and the price was exactly what he quoted. Couldn't ask for more.",
    rating: 5,
    service: "Heating",
    sourceNote: "Sample copy pending client-approved review import",
  },
  {
    name: "James T.",
    text: "I've used Pioneer for years — AC repair, electrical work, and most recently a full plumbing job. Every single time they've been professional, on time, and fair. They actually explain what's wrong and what your options are.",
    rating: 5,
    service: "Cooling",
    sourceNote: "Sample copy pending client-approved review import",
  },
  {
    name: "Lisa R.",
    text: "After three different companies gave me wildly different quotes for a panel upgrade, Pioneer came in with a fair price, showed up when they said they would, and did beautiful work. Highly recommend.",
    rating: 5,
    service: "Electrical",
    sourceNote: "Sample copy pending client-approved review import",
  },
];

const serviceAreas = [
  "Nashville",
  "Franklin",
  "Brentwood",
  "Murfreesboro",
  "Hendersonville",
  "Mount Juliet",
  "Lebanon",
  "Spring Hill",
  "Gallatin",
  "Columbia",
  "Smyrna",
  "La Vergne",
];

export default function Home() {
  return (
    <>
      <Hero />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-brand-navy sm:text-4xl">
              Our Services
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-slate-600">
              From emergency repairs to full system installations, we handle
              everything your home needs — all with the same honesty and skill
              Nashville has trusted for 45+ years.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-lg border border-brand-navy/20 bg-white px-6 py-3 text-sm font-semibold text-brand-navy transition-all hover:bg-brand-navy hover:text-white"
            >
              View All Services <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <TrustSection />

      <section className="bg-brand-navy py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <PremiumImage
            src="https://images.unsplash.com/photo-1607400201515-c2c41c07d307?auto=format&fit=crop&w=1000&q=80"
            alt="Technician speaking with a homeowner in a bright kitchen"
            eyebrow="Clear Explanations"
            title="A service experience built around calm, plain-English guidance."
          />
          <div className="space-y-6 text-white">
            <p className="text-xs font-extrabold uppercase tracking-widest text-brand-amber">
              What Premium Means Here
            </p>
            <h2 className="text-3xl font-bold sm:text-4xl">
              Less pressure. More clarity before work begins.
            </h2>
            <p className="text-lg leading-relaxed text-white/75">
              Pioneer wins on trust: the technician explains the issue, shows
              the options, and gives you the price before repair work starts.
              That tone matters when the heat is out, the AC quits, or water is
              moving where it should not.
            </p>
            <div className="grid gap-3 sm:grid-cols-3">
              {["Listen first", "Explain clearly", "Quote upfront"].map((item) => (
                <div
                  key={item}
                  className="rounded-lg border border-white/15 bg-white/10 px-4 py-3 text-sm font-bold"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <EmergencyBanner />

      <section className="bg-brand-cream py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div>
              <h2 className="text-3xl font-bold text-brand-navy sm:text-4xl">
                What Our Customers Say
              </h2>
              <p className="mt-2 text-lg text-slate-600">
                4.9 average rating from 6,207+ reviews
              </p>
            </div>
            <Link
              href="/reviews"
              className="inline-flex items-center gap-1 text-sm font-semibold text-brand-ember transition-colors hover:text-brand-ember-light"
            >
              Read All Reviews <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <ReviewCard key={review.name} {...review} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="mb-4 text-3xl font-bold text-brand-navy sm:text-4xl">
              We Serve All of Middle Tennessee
            </h2>
            <p className="text-lg text-slate-600">
              From downtown Nashville to the surrounding suburbs — same honest
              service, same fast response.
            </p>
          </div>

          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {serviceAreas.map((area) => (
              <div
                key={area}
                className="rounded-lg border border-brand-warm-dark bg-brand-warm px-4 py-3 text-sm font-medium text-slate-700"
              >
                {area}
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/service-areas"
              className="inline-flex items-center gap-1 text-sm font-semibold text-brand-ember transition-colors hover:text-brand-ember-light"
            >
              View Full Service Area <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-brand-teal py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-4 text-2xl font-bold text-white sm:text-3xl">
            Affordable Financing Available
          </h2>
          <p className="mb-6 text-lg text-white/90">
            Don&apos;t let budget concerns delay the repair or upgrade you need.
            We offer flexible payment plans to fit your budget.
          </p>
          <Link
            href="/financing"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-base font-bold text-brand-teal shadow-lg transition-all hover:bg-white/90 hover:shadow-xl"
          >
            Learn About Financing <ChevronRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      <CTASection />
    </>
  );
}
