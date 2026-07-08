import Link from "next/link";
import { Phone, Zap, Clock, CheckCircle, AlertTriangle, Star, Calendar } from "lucide-react";
import QuoteForm from "@/components/quote-form";
import { reviews } from "@/lib/reviews-data";
import PremiumImage from "@/components/premium-image";

export const metadata = {
  title: "Residential Electrical Repair & Panel Upgrades | Pioneer Heating",
  description: "Nashville residential electrical services. Outlets, switches, panel upgrades, and wiring repairs. Safe, honest, upfront pricing. Call (615) 502-6964!",
};

export default function ElectricalPage() {
  const symptoms = [
    "Flickering Lights: Lights dim when appliances (like AC or microwave) turn on.",
    "Tripping Breakers: Breakers cut power frequently, indicating overload risk.",
    "Warm Outlets / Switches: Wall outlets feel warm to the touch or show scorch marks.",
    "Buzzing Sounds: Electrical boxes or switches emitting faint crackling or buzzing.",
    "Dead Outlets: Outlets that no longer provide power even after resetting the breaker.",
  ];

  const services = [
    { title: "Electrical Panel Upgrades", desc: "Replacing outdated fuse boxes or panels with safe, high-capacity breaker panels." },
    { title: "Breaker Box Troubleshooting", desc: "Certified diagnostics for constantly tripping breakers and short-circuits." },
    { title: "Outlet & Switch Installations", desc: "Adding USB outlets, GFCI protection in wet areas, and smart dimmers." },
    { title: "Indoor & Outdoor Lighting", desc: "Installation of custom recessed lighting, chandeliers, security, and landscape lights." },
    { title: "Electrical Safety Audits", desc: "Comprehensive home wiring checks for older Nashville structures to ensure safety code compliance." },
  ];

  // Filter reviews for electrical
  const electricalReviews = reviews.filter((r) => r.category === "electrical");

  return (
    <div className="flex flex-col gap-20 py-12 md:py-16">
      {/* 1. HERO SECTION */}
      <section className="bg-gradient-to-b from-brand-warm via-brand-warm to-white pb-10 border-b border-brand-warm-dark relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-slate-200 blur-3xl pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <span className="inline-flex items-center gap-1.5 bg-slate-100 text-slate-800 border border-slate-200 px-3.5 py-1.5 rounded-full font-bold text-xs uppercase tracking-wider">
                <Zap className="w-4 h-4" />
                <span>Electrical Division</span>
              </span>

              <h1 className="text-3xl md:text-5xl font-black text-brand-navy leading-tight">
                Residential Electrical Services
              </h1>

              <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Safe electrical diagnostics and repairs for Nashville families.
                From basic breaker issues to panel upgrades, we explain the
                work clearly and quote upfront.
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
                  <Calendar className="w-4 h-4 text-brand-amber" />
                  <span>Request Safety Check</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-slate-100/80 border border-slate-200 rounded-2xl p-6 md:p-8 space-y-4">
                <div className="flex items-center gap-2 text-slate-800 font-bold text-sm uppercase tracking-wider">
                  <Clock className="w-5 h-5 animate-pulse" />
                  <span>Emergency Electrical Dispatch</span>
                </div>
                <h3 className="font-serif text-lg font-bold text-brand-navy leading-snug">
                  Sparking Outlet or Total Power Loss?
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Electrical faults can be fire hazards and deserve immediate
                  attention. Pioneer answers emergency electrical calls 24/7
                  and helps you decide the safest next step before service
                  begins.
                </p>
                <Link
                  href="tel:6155026964"
                  className="block text-center bg-slate-900 text-white text-xs font-bold py-3 rounded hover:bg-slate-800 transition-all"
                >
                  Call Electrician
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <PremiumImage
          src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1200&q=80"
          alt="Electrical panel and residential wiring work"
          eyebrow="Electrical Safety"
          title="Panel, breaker, lighting, outlet, and safety work handled with careful explanations."
        />
      </section>

      {/* 2. SYMPTOMS/SELF-IDENTIFY */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest bg-slate-100 px-3 py-1 rounded border border-slate-200 inline-block">
              Safety Indicators
            </span>
            <h2 className="font-serif text-2xl md:text-3xl font-extrabold text-brand-navy leading-tight">
              Is Your Home&apos;s Wiring Safe?
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              If your home exhibits any of these typical warning signs, do not wait. Faulty wiring is the leading cause of residential fires. Let us conduct a safety audit.
            </p>
          </div>
          <div className="lg:col-span-7 bg-white border border-brand-warm-dark rounded-2xl p-6 md:p-8 shadow-sm">
            <ul className="space-y-4">
              {symptoms.map((symptom, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-brand-amber flex-shrink-0 mt-0.5" />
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
              Careful Electrical Work
            </span>
            <h2 className="text-2xl md:text-4xl font-extrabold text-brand-navy">
              Our Electrical Service Checklist
            </h2>
            <p className="text-sm text-slate-500 max-w-xl mx-auto">
              Service visits are built around safe diagnostics, code-aware
              recommendations, and clear next steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {services.map((service, idx) => (
              <div key={idx} className="bg-white border border-brand-warm-dark rounded-xl p-6 shadow-sm">
                <h3 className="font-serif text-base md:text-lg font-bold text-brand-navy mb-2 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-slate-700 flex-shrink-0" />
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
      {electricalReviews.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <h2 className="font-serif text-2xl md:text-3xl font-extrabold text-brand-navy">
              Electrical Reviews From Neighbors
            </h2>
            <p className="text-sm text-slate-500">
              Read real-world testimonials highlighting our upfront diagnostics for electrical projects.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {electricalReviews.map((review) => (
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
              className="bg-brand-navy-light border border-slate-700 text-white font-extrabold text-xs py-3.5 px-6 rounded uppercase tracking-wider hover:bg-slate-800 transition-all"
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
