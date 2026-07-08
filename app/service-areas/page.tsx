import Link from "next/link";
import { Phone, MapPin, Navigation, Clock, CheckCircle, ShieldAlert } from "lucide-react";
import EmergencyBanner from "@/components/emergency-banner";
import PremiumImage from "@/components/premium-image";

export const metadata = {
  title: "Service Areas | Pioneer Heating, Cooling, Electrical & Plumbing | Nashville, TN",
  description: "Check neighborhood coverage for Pioneer home services. We serve Davidson, Williamson, Rutherford, Wilson, and Sumner counties in Middle TN. Call (615) 502-6964!",
};

export default function ServiceAreasPage() {
  const regions = [
    {
      county: "Davidson County",
      cities: ["Nashville", "Donelson", "Hermitage", "Antioch", "Goodlettsville", "Madison"],
    },
    {
      county: "Williamson County",
      cities: ["Franklin", "Brentwood", "Nolensville", "Spring Hill (North)", "Fairview"],
    },
    {
      county: "Rutherford County",
      cities: ["Murfreesboro", "Smyrna", "La Vergne", "Eagleville"],
    },
    {
      county: "Wilson County",
      cities: ["Mount Juliet", "Lebanon", "Gladeville"],
    },
    {
      county: "Sumner County",
      cities: ["Hendersonville", "Gallatin", "Portland"],
    },
  ];

  return (
    <div className="flex flex-col gap-20 py-12 md:py-16">
      {/* 1. HEADER HERO */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center max-w-4xl space-y-6">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest bg-slate-100 px-3.5 py-1.5 rounded-full border border-slate-200">
          Where We Work
        </span>
        <h1 className="text-3xl md:text-5xl font-black text-brand-navy leading-tight">
          Our Middle Tennessee Service Areas
        </h1>
        <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
          Pioneer is a service-area-based contractor for Nashville and the
          surrounding communities. Call to confirm availability for your ZIP
          code and get routed to the right service team.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <PremiumImage
          src="https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1400&q=80"
          alt="Nashville skyline and surrounding Middle Tennessee neighborhoods"
          eyebrow="Middle Tennessee"
          title="Nashville-based home service coverage for nearby suburbs and communities."
        />
      </section>

      {/* 2. REGION CARDS */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regions.map((region, idx) => (
            <div
              key={idx}
              className="bg-white border border-brand-warm-dark rounded-xl shadow-sm p-6 space-y-4 hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <Navigation className="w-5 h-5 text-brand-teal" />
                <h3 className="font-serif text-lg font-bold text-brand-navy">
                  {region.county}
                </h3>
              </div>
              <ul className="grid grid-cols-2 gap-2 text-xs font-semibold text-slate-600">
                {region.cities.map((city, cIdx) => (
                  <li key={cIdx} className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-teal"></span>
                    {city}
                  </li>
                ))}
              </ul>
              <div className="pt-2 text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                Full 24/7 Emergency Coverage
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. EMERGENCY BANNER */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <EmergencyBanner />
      </section>

      {/* 4. DISPATCH PHILOSOPHY */}
      <section className="bg-white border-y border-brand-warm-dark py-16">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6">
          <div className="w-12 h-12 rounded bg-slate-50 flex items-center justify-center mx-auto text-brand-navy">
            <MapPin className="w-6 h-6 text-brand-amber" />
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-brand-navy">
            Don&apos;t see your city listed?
          </h2>
          <p className="text-sm md:text-base text-slate-500 max-w-xl mx-auto leading-relaxed">
            If you live near Davidson, Williamson, or surrounding Middle Tennessee counties, we likely serve your neighborhood. Call our office to confirm technician availability in your ZIP code.
          </p>
          <div className="pt-4 flex justify-center gap-4">
            <Link
              href="tel:6155026964"
              className="bg-brand-navy text-white font-extrabold text-xs py-3.5 px-6 rounded uppercase tracking-wider hover:bg-brand-navy-light transition-all flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-brand-amber animate-pulse" />
              <span>Office Direct: (615) 502-6964</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
