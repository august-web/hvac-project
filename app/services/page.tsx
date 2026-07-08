import Link from "next/link";
import {
  Phone,
  Calendar,
  Clock,
  Flame,
  Snowflake,
  Zap,
  Droplet,
  Shield,
  Star,
  CheckCircle,
  HelpCircle,
  ChevronRight,
} from "lucide-react";
import EmergencyBanner from "@/components/emergency-banner";
import PremiumImage from "@/components/premium-image";

export const metadata = {
  title: "Professional Home Services | Pioneer Heating, Cooling, Electrical & Plumbing",
  description: "Explore our expert services in HVAC (heating and air conditioning), residential electrical work, and plumbing in Nashville. Upfront flat-rate quotes.",
};

export default function ServicesHub() {
  const divisions = [
    {
      title: "Heating Division",
      icon: <Flame className="w-8 h-8 text-brand-amber" />,
      href: "/services/heating",
      bgStyle: "border-brand-amber/20 hover:border-brand-amber",
      textAccent: "text-brand-amber",
      badgeStyle: "bg-brand-amber/10 text-brand-amber",
      description: "Stay warm during winter chills. We repair all furnace types, heat pumps, and ductwork systems.",
      servicesList: [
        "Furnace Diagnostics & Repair",
        "Heat Pump Installation",
        "Ductless Mini-Split Systems",
        "Thermostat Troubleshooting",
        "Safety Inspections & Maintenance",
      ],
    },
    {
      title: "Cooling (AC) Division",
      icon: <Snowflake className="w-8 h-8 text-brand-teal" />,
      href: "/services/cooling",
      bgStyle: "border-brand-teal/20 hover:border-brand-teal",
      textAccent: "text-brand-teal",
      badgeStyle: "bg-brand-teal/10 text-brand-teal",
      description: "Beat the heat. Fast AC diagnostics, efficiency replacements, and preventative maintenance packages.",
      servicesList: [
        "AC Diagnostics & Repair",
        "Central AC Replacements",
        "Refrigerant Leak Inspections",
        "Condenser Cleaning & Tune-ups",
        "Filter Care & Air Flow Audits",
      ],
    },
    {
      title: "Electrical Division",
      icon: <Zap className="w-8 h-8 text-slate-800" />,
      href: "/services/electrical",
      bgStyle: "border-slate-300 hover:border-slate-800",
      textAccent: "text-slate-800",
      badgeStyle: "bg-slate-100 text-slate-800",
      description: "Safe, certified residential electrical. We cover everything from simple outlets to complex panel upgrades.",
      servicesList: [
        "Electrical Panel Upgrades",
        "Breaker Box Troubleshooting",
        "Outlet & Switch Replacements",
        "Indoor & Outdoor Lighting Setup",
        "Wiring Repairs & Safety Audits",
      ],
    },
    {
      title: "Plumbing Division",
      icon: <Droplet className="w-8 h-8 text-blue-600" />,
      href: "/services/plumbing",
      bgStyle: "border-blue-200 hover:border-blue-600",
      textAccent: "text-blue-600",
      badgeStyle: "bg-blue-50 text-blue-600",
      description: "Stop leaks and clogs immediately. Drain cleaning, hot water systems, and fixture repairs.",
      servicesList: [
        "Drain Cleaning & Unclogging",
        "Water Heater Diagnostics",
        "Tankless Water Heater Installation",
        "Leaky Pipe & Valve Repair",
        "Faucet, Toilet, & Sink Upgrades",
      ],
    },
  ];

  return (
    <div className="flex flex-col gap-20 py-12 md:py-16">
      {/* 1. HEADER SECTION */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center max-w-4xl space-y-6">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest bg-slate-100 px-3.5 py-1.5 rounded-full border border-slate-200">
          Our Specializations
        </span>
        <h1 className="text-3xl md:text-5xl font-black text-brand-navy leading-tight">
          Pioneer Service Divisions
        </h1>
        <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
          We provide clear, professional service across four primary home trades
          in Nashville and surrounding suburbs. Choose a division below for
          symptoms, service details, and the fastest path to an estimate.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <PremiumImage
          src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1400&q=80"
          alt="Professional home service technician preparing tools for residential work"
          eyebrow="One Trusted Team"
          title="Heating, cooling, electrical, and plumbing support under one Nashville service brand."
        />
      </section>

      {/* 2. GRID OF DIVISIONS */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {divisions.map((div, index) => (
            <div
              key={index}
              className={`bg-white border rounded-2xl shadow-sm p-6 md:p-8 flex flex-col justify-between transition-all duration-300 ${div.bgStyle}`}
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${div.badgeStyle}`}>
                    {div.icon}
                  </div>
                  <span className={`text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded ${div.badgeStyle}`}>
                    Service Division
                  </span>
                </div>

                <h2 className="font-serif text-2xl font-bold text-brand-navy mb-3">
                  {div.title}
                </h2>

                <p className="text-sm text-slate-500 leading-relaxed mb-6">
                  {div.description}
                </p>

                <div className="border-t border-slate-50 pt-4 mb-8">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-brand-navy mb-3">
                    Featured Services:
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {div.servicesList.map((service, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                        <CheckCircle className={`w-4 h-4 ${div.textAccent} flex-shrink-0`} />
                        <span>{service}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-100">
                <Link
                  href={div.href}
                  className="flex-1 text-center bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider py-3 rounded shadow transition-colors"
                >
                  View Details
                </Link>
                <Link
                  href="/contact"
                  className="flex-1 text-center bg-white border border-slate-200 hover:border-slate-300 text-brand-navy font-bold text-xs uppercase tracking-wider py-3 rounded transition-colors"
                >
                  Schedule Online
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. EMERGENCY BANNER */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <EmergencyBanner />
      </section>

      {/* 4. PRICING PHILOSOPHY & TRANSPARENCY */}
      <section className="bg-white border-y border-brand-warm-dark py-16 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold text-brand-teal uppercase tracking-widest bg-brand-teal/5 px-3 py-1 rounded border border-brand-teal/15 inline-block">
                Pricing Transparency
              </span>
              <h2 className="font-serif text-3xl font-extrabold text-brand-navy leading-tight">
                Our Upfront Flat-Rate Philosophy
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                At Pioneer, we do not believe in hourly rates or hidden surcharges. When our technician arrives, they perform a comprehensive diagnostic inspection. We give you a complete, upfront price quote in writing before any repair work starts. If you choose not to proceed with the repair, you pay only a basic diagnostic fee.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Free estimates on all system replacements",
                  "Accurate diagnostics with clear explanations",
                  "Fixed flat-rate quoting — pay what we write",
                  "No diagnostic fee if we perform the repair",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs font-bold text-slate-700">
                    <CheckCircle className="w-4 h-4 text-brand-green flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 text-center lg:text-right">
              <div className="bg-brand-warm border border-brand-warm-dark rounded-xl p-8 shadow-sm inline-block text-left w-full max-w-sm">
                <h4 className="font-sans font-bold text-brand-navy text-sm mb-3">
                  Have a question?
                </h4>
                <p className="text-xs text-slate-500 mb-6 leading-normal">
                  Not sure which service fits your problem? Speak to a live dispatcher for immediate guidance.
                </p>
                <div className="flex flex-col gap-3">
                  <Link
                    href="tel:6155026964"
                    className="text-center bg-brand-red hover:bg-brand-red-dark text-white font-extrabold text-sm py-3.5 rounded shadow flex items-center justify-center gap-2 transition-all"
                  >
                    <Phone className="w-4.5 h-4.5 animate-pulse" />
                    <span>Call (615) 502-6964</span>
                  </Link>
                  <Link
                    href="/contact"
                    className="text-center bg-brand-navy hover:bg-brand-navy-light text-white font-bold text-xs py-3 rounded transition-all"
                  >
                    Send Online Request
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
