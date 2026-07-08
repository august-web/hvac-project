import { Shield, Clock, DollarSign, ThumbsUp } from "lucide-react";

const trustItems = [
  {
    icon: Shield,
    title: "Licensed & Insured",
    description: "Fully licensed, bonded, and insured for your peace of mind.",
  },
  {
    icon: Clock,
    title: "45+ Years of Service",
    description: "A Nashville legacy built on honest work and lasting relationships.",
  },
  {
    icon: DollarSign,
    title: "Upfront Pricing",
    description: "Free estimates with transparent, no-surprise pricing before any work begins.",
  },
  {
    icon: ThumbsUp,
    title: "Satisfaction Guaranteed",
    description: "We don't just fix it — we make sure you're completely satisfied.",
  },
];

export default function TrustSection() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-brand-navy sm:text-4xl">
            Why Nashville Trusts Pioneer
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600">
            For over four decades, we&apos;ve earned our reputation one job at a
            time — with clear communication, fair pricing, and skilled work.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {trustItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="text-center">
                <div className="mx-auto mb-4 inline-flex rounded-full bg-brand-teal/10 p-3">
                  <Icon className="h-6 w-6 text-brand-teal" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-brand-navy">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
