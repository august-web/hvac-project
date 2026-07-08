import { Star, Clock, ShieldCheck, Award } from "lucide-react";

export default function TrustBadgeRow() {
  const badges = [
    {
      icon: <Award className="w-6 h-6 text-brand-amber" />,
      title: "45+ Years Legacy",
      description: "Longstanding Middle Tennessee service",
    },
    {
      icon: <Star className="w-6 h-6 text-brand-gold fill-brand-gold" />,
      title: "4.9★ Customer Rating",
      description: "6,207+ verified Google reviews",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-brand-teal" />,
      title: "Licensed & Insured",
      description: "Details available before work begins",
    },
    {
      icon: <Clock className="w-6 h-6 text-brand-red" />,
      title: "24/7 Dispatch",
      description: "Always open, day or night",
    },
  ];

  return (
    <div className="bg-white border border-brand-warm-dark rounded-xl shadow-sm p-6 md:p-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
        {badges.map((badge, idx) => (
          <div
            key={idx}
            className={`flex flex-col items-center text-center p-2 transition-transform duration-200 hover:-translate-y-1 ${
              idx > 1 ? "pt-6 lg:pt-2" : ""
            } ${idx === 1 ? "pt-2 md:pt-2" : ""} ${idx > 0 ? "lg:pl-8" : ""}`}
          >
            <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center mb-3">
              {badge.icon}
            </div>
            <h4 className="font-sans font-bold text-brand-navy text-sm md:text-base leading-tight mb-1">
              {badge.title}
            </h4>
            <p className="text-xs text-slate-500 leading-normal">
              {badge.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
