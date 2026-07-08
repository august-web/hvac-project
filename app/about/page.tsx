import Link from "next/link";
import { Phone, Award, ShieldCheck, Heart, UserCheck, Calendar } from "lucide-react";
import TrustBadgeRow from "@/components/trust-badge-row";
import PremiumImage from "@/components/premium-image";

export const metadata = {
  title: "About Pioneer Heating, Cooling, Electrical & Plumbing | 45-Year Legacy",
  description: "Learn about Pioneer's 45+ year history serving Nashville, TN with heating, cooling, electrical, plumbing, and 24/7 emergency service.",
};

export default function AboutPage() {
  const pillars = [
    {
      icon: <Award className="w-8 h-8 text-brand-amber" />,
      title: "45+ Years of Service",
      text: "A long local track record built on clear communication, practical options, and dependable follow-through.",
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-brand-teal" />,
      title: "Licensed & Insured Work",
      text: "The site is ready to display specific license and insurance details once the client provides the exact numbers.",
    },
    {
      icon: <UserCheck className="w-8 h-8 text-slate-800" />,
      title: "Respectful Technicians",
      text: "Clean communication, careful work areas, and plain-English explanations are treated as part of the service.",
    },
  ];

  return (
    <div className="flex flex-col gap-20 py-12 md:py-16">
      {/* 1. HERO HEADER */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center max-w-4xl space-y-6">
        <span className="text-xs font-bold text-brand-teal uppercase tracking-widest bg-brand-teal/5 px-3.5 py-1.5 rounded-full border border-brand-teal/15">
          Our History
        </span>
        <h1 className="text-3xl md:text-5xl font-black text-brand-navy leading-tight">
          Nashville&apos;s Legacy Home Services Team
        </h1>
        <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
          For more than 45 years, Pioneer has served Middle Tennessee homeowners
          with one guiding principle: keep explanations clear and pricing
          transparent.
        </p>
      </section>

      {/* 2. STATS ROW */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <TrustBadgeRow />
      </section>

      {/* 3. LEGACY STORY */}
      <section className="bg-white border-y border-brand-warm-dark py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Story text */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-serif text-2xl md:text-4xl font-extrabold text-brand-navy leading-tight">
                Locally Rooted Service, Modern Expectations
              </h2>
              <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                Pioneer&apos;s reputation comes from helping neighbors through
                uncomfortable, stressful home problems: no cooling, no heat,
                electrical issues, leaks, and plumbing failures. The brand
                promise is simple: answer quickly, explain clearly, and do the
                work with care.
              </p>
              <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                Today&apos;s site is designed to make that trust visible right away:
                45+ years in business, 4.9 stars from 6,207+ reviews, 24/7
                availability, free estimates, and easy one-tap calling from
                every major page.
              </p>
              <div className="flex gap-4 pt-4">
                <Link
                  href="tel:6155026964"
                  className="bg-brand-amber hover:bg-brand-amber-dark text-white font-extrabold text-xs py-3.5 px-6 rounded uppercase tracking-wider shadow"
                >
                  Call (615) 502-6964
                </Link>
                <Link
                  href="/contact"
                  className="bg-brand-navy hover:bg-brand-navy-light text-white font-bold text-xs py-3.5 px-6 rounded uppercase tracking-wider"
                >
                  Book Estimate
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <PremiumImage
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1000&q=80"
                alt="Technician reviewing equipment during a home service visit"
                eyebrow="Local Service Standard"
                title="Professional work that feels calm, careful, and clear."
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="bg-brand-warm border border-brand-warm-dark rounded-2xl p-6 md:p-8 space-y-6 relative overflow-hidden">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded bg-brand-navy text-white flex items-center justify-center flex-shrink-0">
                    <Heart className="w-5 h-5 text-brand-amber fill-brand-amber" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-brand-navy leading-none">
                    Pioneer Standards:
                  </h3>
                </div>
                <ul className="space-y-4">
                  {[
                    { label: "License Numbers", value: "Client to provide" },
                    { label: "Insurance Details", value: "Client to provide" },
                    { label: "Emergency Hours", value: "24/7" },
                    { label: "Estimate Policy", value: "Free estimates" },
                  ].map((license, idx) => (
                    <li key={idx} className="flex justify-between items-center text-xs border-b border-slate-200/50 pb-2">
                      <span className="font-bold text-slate-500">{license.label}</span>
                      <span className="font-mono bg-white border border-slate-200 px-2 py-0.5 rounded text-slate-700">
                        {license.value}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
      </section>

      {/* 4. PILLARS GRID */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-2xl md:text-4xl font-extrabold text-brand-navy">
            Our Service Foundations
          </h2>
          <p className="text-sm text-slate-500 max-w-xl mx-auto">
            These core foundations ensure Pioneer delivers premium local service on every house call.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, idx) => (
            <div key={idx} className="bg-white border border-brand-warm-dark rounded-xl p-6 md:p-8 shadow-sm space-y-4">
              <div className="w-14 h-14 rounded bg-slate-50 flex items-center justify-center">
                {pillar.icon}
              </div>
              <h3 className="font-serif text-lg font-bold text-brand-navy">
                {pillar.title}
              </h3>
              <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
