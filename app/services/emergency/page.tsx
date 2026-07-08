import Link from "next/link";
import { Phone, Clock, AlertOctagon, CheckCircle, ShieldAlert, ZapOff, Flame, Droplet } from "lucide-react";
import PremiumImage from "@/components/premium-image";

export const metadata = {
  title: "24/7 Emergency Repairs | Pioneer Heating, Cooling, Electrical & Plumbing",
  description: "Nashville 24-hour emergency HVAC, plumbing, or electrical repairs. Open 24/7 with clear guidance and fast phone support. Call (615) 502-6964 now!",
};

export default function EmergencyPage() {
  const safetyTips = [
    {
      title: "Active Water Leak",
      icon: <Droplet className="w-6 h-6 text-blue-600" />,
      text: "Locate your main water shutoff valve (often in the basement, garage, or crawlspace near the street connection) and turn it clockwise to stop flow. This prevents extensive subfloor water damage.",
    },
    {
      title: "Smell Gas or Propane",
      icon: <Flame className="w-6 h-6 text-brand-amber" />,
      text: "Immediately evacuate all family members and pets from the home. Do NOT use light switches, phones, or electrical devices inside. Once safe outside, call your gas company and dial our emergency dispatch.",
    },
    {
      title: "Electrical Sparking or Arc",
      icon: <ZapOff className="w-6 h-6 text-brand-red" />,
      text: "If safe to do so, locate your main electrical panel and switch off the main breaker (usually located at the very top of the board). Do not touch active sparking wires or wet panels.",
    },
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-12 md:py-16">
      {/* Red Header Ribbon */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 mb-12">
        <div className="bg-brand-red text-white py-3 px-6 rounded-xl flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <span className="w-3.5 h-3.5 rounded-full bg-white animate-ping flex-shrink-0"></span>
            <span className="text-xs md:text-sm font-extrabold uppercase tracking-wider">
              24/7 Emergency Service
            </span>
          </div>
          <span className="text-xs font-bold text-red-100 hidden sm:inline">
            Call now for immediate guidance
          </span>
        </div>
      </div>

      {/* Main Hero & CTA */}
      <section className="max-w-4xl mx-auto px-4 text-center space-y-8">
        <div className="w-20 h-20 bg-brand-red/10 border border-brand-red/25 rounded-full flex items-center justify-center text-brand-red mx-auto animate-pulse">
          <AlertOctagon className="w-10 h-10" />
        </div>

        <h1 className="font-serif text-3xl md:text-5xl font-black text-brand-navy leading-tight">
          24/7 Priority Emergency Repairs
        </h1>

        <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Heating, cooling, plumbing, and electrical problems do not wait for
          office hours. Pioneer is open 24 hours a day, 7 days a week, with
          clear phone guidance and urgent scheduling support.
        </p>

        {/* Massive Call CTA Button */}
        <div className="bg-white border border-brand-red/20 rounded-2xl shadow-xl p-8 max-w-lg mx-auto space-y-6">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
              One-Tap Mobile Dialing
            </span>
            <div className="text-3xl md:text-4xl font-extrabold text-brand-red font-mono mt-1">
              (615) 502-6964
            </div>
          </div>

          <Link
            href="tel:6155026964"
            className="block text-center bg-brand-red hover:bg-brand-red-dark text-white font-extrabold text-lg py-5 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-3"
          >
            <Phone className="w-6 h-6 animate-pulse" />
            <span>Speak to a Dispatcher Now</span>
          </Link>

          <div className="flex justify-center gap-6 text-xs text-slate-500 font-bold border-t border-slate-100 pt-6">
            <span className="flex items-center gap-1.5">
              Open Now
            </span>
            <span className="flex items-center gap-1.5">
              Upfront Pricing
            </span>
            <span className="flex items-center gap-1.5">
              Free Estimates
            </span>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pt-12">
        <PremiumImage
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=80"
          alt="Professional service vehicle and technician equipment prepared for urgent work"
          eyebrow="Emergency Ready"
          title="One phone number for urgent heating, cooling, plumbing, and electrical help."
        />
      </section>

      {/* Response Promise */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16 mt-8">
        <div className="bg-brand-navy text-white rounded-2xl p-8 md:p-12 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-slate-800">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 bg-brand-teal/15 border border-brand-teal/30 px-3 py-1 rounded-full text-brand-teal-light font-bold text-xs uppercase tracking-wider">
              <Clock className="w-4 h-4" />
              <span>Pioneer Dispatch Guarantee</span>
            </div>
            <h2 className="font-serif text-2xl md:text-3xl font-extrabold text-white leading-tight">
              What Happens When You Call
            </h2>
            <p className="text-sm md:text-base text-slate-300 leading-relaxed max-w-xl">
              When you report an emergency, we help you identify the service
              category, capture the safest details, and route the request for
              priority scheduling. You will know the next step before the call
              ends.
            </p>
          </div>
          <div className="lg:col-span-4 grid grid-cols-1 gap-4">
            {[
              "24/7 phone availability",
              "Safety-first questions",
              "Heating, AC, plumbing, electrical",
              "Clear price discussion",
            ].map((promise, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs font-bold text-slate-200">
                <CheckCircle className="w-5 h-5 text-brand-teal-light flex-shrink-0" />
                <span>{promise}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Tips - Distress Section */}
      <section className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-10 text-center space-y-2">
          <h2 className="font-serif text-2xl font-bold text-brand-navy flex items-center justify-center gap-2">
            <ShieldAlert className="w-6 h-6 text-brand-amber" />
            What to Do Right Now (While We Route Your Technician)
          </h2>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Take these safety measures immediately to limit damage and secure your household.
          </p>
        </div>

        <div className="space-y-6">
          {safetyTips.map((tip, idx) => (
            <div key={idx} className="bg-white border border-brand-warm-dark rounded-xl p-6 shadow-sm flex flex-col md:flex-row gap-4 items-start">
              <div className="w-12 h-12 rounded-lg bg-slate-50 flex items-center justify-center flex-shrink-0 mx-auto md:mx-0">
                {tip.icon}
              </div>
              <div className="space-y-2 text-center md:text-left">
                <h3 className="font-sans font-extrabold text-brand-navy text-base leading-tight">
                  {tip.title}
                </h3>
                <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
                  {tip.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
