import Link from "next/link";
import { Phone, Droplet, Clock, CheckCircle, AlertTriangle, Star, Calendar } from "lucide-react";
import QuoteForm from "@/components/quote-form";
import { reviews } from "@/lib/reviews-data";
import PremiumImage from "@/components/premium-image";

export const metadata = {
  title: "Professional Plumbing & Drain Cleaning | Pioneer Heating, Cooling",
  description: "Nashville residential plumbing services. Drain cleaning, tankless water heater installation, leak repairs, and upfront pricing. Call (615) 502-6964 today!",
};

export default function PlumbingPage() {
  const symptoms = [
    "Clogged Drains: Water pools in sinks, tubs, or showers and drains slowly.",
    "No Hot Water: Water heater fails to provide hot water or runs out quickly.",
    "Low Water Pressure: Faucets or showerheads have weak, dripping output.",
    "Running Toilets: Toilet runs continuously, wasting water and raising bills.",
    "Discolored Water: Rust-colored or muddy water coming from your faucets.",
  ];

  const services = [
    { title: "Drain Cleaning & Jetting", desc: "Clearing stubborn blockages in sink, shower, and main sewer lines using hydro-jetting." },
    { title: "Water Heater Diagnostics", desc: "Expert diagnostics and repairs for gas, electric, and hybrid tank water heaters." },
    { title: "Tankless Water Heater Install", desc: "Energy-efficient tankless system integration for continuous, on-demand hot water." },
    { title: "Leaky Pipe & Valve Repair", desc: "Locating and replacing corroded pipes, leaky hose bibbs, and faulty shutoff valves." },
    { title: "Fixture Repairs & Upgrades", desc: "Professional installation of modern toilets, faucets, showerheads, and garbage disposals." },
  ];

  // Filter reviews for plumbing
  const plumbingReviews = reviews.filter((r) => r.category === "plumbing");

  return (
    <div className="flex flex-col gap-20 py-12 md:py-16">
      {/* 1. HERO SECTION */}
      <section className="bg-gradient-to-b from-brand-warm via-brand-warm to-white pb-10 border-b border-brand-warm-dark relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-blue-100/50 blur-3xl pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-600 border border-blue-100 px-3.5 py-1.5 rounded-full font-bold text-xs uppercase tracking-wider">
                <Droplet className="w-4 h-4" />
                <span>Plumbing Division</span>
              </span>

              <h1 className="text-3xl md:text-5xl font-black text-brand-navy leading-tight">
                Plumbing & Drain Services
              </h1>

              <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Leaky pipes, clogged drains, or a broken water heater?
                Pioneer resolves residential plumbing issues with clear
                explanations and upfront pricing. Fast, local, and respectful
                of your home.
              </p>

              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                <Link
                  href="tel:6155026964"
                  className="flex items-center justify-center gap-3 bg-brand-red hover:bg-brand-red-dark text-white font-extrabold text-base px-8 py-4 rounded shadow transition-all transform hover:-translate-y-0.5"
                >
                  <Phone className="w-5 h-5 animate-pulse" />
                  <span>Call 24/7: (615) 502-6964</span>
                </Link>
                <Link
                  href="#schedule"
                  className="flex items-center justify-center gap-2 bg-brand-navy hover:bg-brand-navy-light text-white font-bold text-sm px-8 py-4 rounded shadow border border-slate-800 transition-all"
                >
                  <Calendar className="w-4 h-4 text-blue-600" />
                  <span>Request Free Estimate</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-6 md:p-8 space-y-4">
                <div className="flex items-center gap-2 text-blue-600 font-bold text-sm uppercase tracking-wider">
                  <Clock className="w-5 h-5 animate-pulse" />
                  <span>24/7 Plumbing Dispatch</span>
                </div>
                <h3 className="font-serif text-lg font-bold text-brand-navy leading-snug">
                  Active Pipe Burst or Sewer Overflow?
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Water leaks can cause thousands of dollars in property damage within minutes. If you have an active leak, locate your main shutoff valve and call our priority plumbing dispatch immediately.
                </p>
                <Link
                  href="tel:6155026964"
                  className="block text-center bg-blue-600 text-white text-xs font-bold py-3 rounded hover:bg-blue-700 transition-all"
                >
                  Call Plumbing Dispatch
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <PremiumImage
          src="https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=1200&q=80"
          alt="Plumbing tools and pipe repair work under a sink"
          eyebrow="Plumbing Response"
          title="Leak, drain, water heater, and fixture service with practical next steps."
        />
      </section>

      {/* 2. SYMPTOMS/SELF-IDENTIFY */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-bold text-blue-500 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded border border-blue-100 inline-block">
              Symptom Checklist
            </span>
            <h2 className="font-serif text-2xl md:text-3xl font-extrabold text-brand-navy leading-tight">
              Common Plumbing Warning Signs
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              Failing to address small plumbing leaks or slow drains can lead to extensive subfloor rot, mold growth, or complete sewage backup.
            </p>
          </div>
          <div className="lg:col-span-7 bg-white border border-brand-warm-dark rounded-2xl p-6 md:p-8 shadow-sm">
            <ul className="space-y-4">
              {symptoms.map((symptom, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-xs md:text-sm text-slate-700 font-semibold">{symptom}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. WHAT IS INCLUDED */}
      <section className="bg-slate-50 border-y border-slate-100 py-16 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
              Professional Care
            </span>
            <h2 className="text-2xl md:text-4xl font-extrabold text-brand-navy">
              Our Professional Plumbing Services
            </h2>
            <p className="text-sm text-slate-500 max-w-xl mx-auto">
              From drain cleaning to tankless hot water heater installation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {services.map((service, idx) => (
              <div key={idx} className="bg-white border border-brand-warm-dark rounded-xl p-6 shadow-sm">
                <h3 className="font-serif text-base md:text-lg font-bold text-brand-navy mb-2 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  {service.title}
                </h3>
                <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SERVICE SPECIFIC REVIEWS */}
      {plumbingReviews.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <h2 className="font-serif text-2xl md:text-3xl font-extrabold text-brand-navy">
              Plumbing Reviews From Neighbors
            </h2>
            <p className="text-sm text-slate-500">
              Read real-world testimonials highlighting our upfront diagnostics for plumbing projects.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {plumbingReviews.map((review) => (
              <div key={review.id} className="bg-white border border-brand-warm-dark rounded-xl p-6 shadow-sm flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex gap-1 text-brand-gold">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs md:text-sm text-slate-600 italic">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-slate-50 pt-4 mt-6 text-xs text-slate-500">
                  <span className="font-bold text-brand-navy">{review.author}</span>
                  <span>{review.location}</span>
                </div>
                <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {review.sourceNote}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. PRICING philosophy */}
      <section className="bg-brand-navy text-white py-12 md:py-16">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-white">
            Honest flat-rate pricing. Clear solutions.
          </h2>
          <p className="text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
            We diagnose your system and quote a flat price before starting repair work. If you choose to execute the repair, the diagnostic fee is entirely waived. System estimates are free of charge.
          </p>
          <div className="pt-4 flex justify-center gap-4">
            <Link
              href="tel:6155026964"
              className="bg-blue-600 text-white font-extrabold text-xs py-3.5 px-6 rounded uppercase tracking-wider hover:bg-blue-700 transition-all"
            >
              Call (615) 502-6964
            </Link>
          </div>
        </div>
      </section>

      {/* 6. BOOKING FORM */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 scroll-mt-24" id="schedule">
        <QuoteForm />
      </section>
    </div>
  );
}
