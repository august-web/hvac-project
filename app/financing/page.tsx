import Link from "next/link";
import { CreditCard, Clock, CheckCircle2, HelpCircle } from "lucide-react";
import QuoteForm from "@/components/quote-form";
import PremiumImage from "@/components/premium-image";

export const metadata = {
  title: "Flexible Financing Options | Pioneer Heating, Cooling, Electrical & Plumbing",
  description: "Ask about payment plan options for qualifying home system repairs and HVAC installations in Nashville.",
};

export default function FinancingPage() {
  const financingSteps = [
    {
      title: "1. Select Your Service",
      desc: "Contact us for a diagnostic inspection. Our technicians provide a flat-rate written quote for repairs or replacement.",
    },
    {
      title: "2. Simple Application",
      desc: "If financing is available for your project, we will explain the next application step and what information is needed.",
    },
    {
      title: "3. Fast Approval",
      desc: "Review available terms from the financing provider, then choose whether the monthly payment plan fits your budget.",
    },
  ];

  const faqs = [
    {
      question: "Do I need perfect credit to qualify?",
      answer: "Credit requirements depend on the financing provider and offer available at the time of application.",
    },
    {
      question: "Are there prepayment penalties?",
      answer: "Prepayment terms vary by provider. We will point you to the current financing disclosures before you apply.",
    },
    {
      question: "What systems qualify for financing?",
      answer: "Financing may be available for larger repair or replacement projects. Ask during your estimate so we can confirm current options.",
    },
    {
      question: "How do payments work?",
      answer: "Approved applicants receive payment details directly from the financing provider.",
    },
  ];

  return (
    <div className="flex flex-col gap-20 py-12 md:py-16">
      {/* 1. HERO HEADER */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center max-w-4xl space-y-6">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest bg-slate-100 px-3.5 py-1.5 rounded-full border border-slate-200">
          Payment Options
        </span>
        <h1 className="text-3xl md:text-5xl font-black text-brand-navy leading-tight text-balance">
          Flexible Financing for Nashville Homeowners
        </h1>
        <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
          Home service emergencies are stressful enough. Ask about available
          payment options for qualifying repairs, replacements, and system
          upgrades.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <PremiumImage
          src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1400&q=80"
          alt="Homeowner reviewing service financing paperwork at a table"
          eyebrow="Payment Planning"
          title="Clear options before you approve a larger repair or replacement."
        />
      </section>

      {/* 2. CORE OFFERINGS */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Plan 1 */}
          <div className="bg-white border-2 border-brand-amber/35 rounded-2xl shadow-md p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-brand-amber text-white font-extrabold text-[9px] uppercase tracking-wider px-3.5 py-1.5 rounded-bl-lg">
              Popular Choice
            </div>
            <div className="space-y-6">
              <div className="w-12 h-12 rounded bg-brand-amber/10 flex items-center justify-center text-brand-amber">
                <CreditCard className="w-6 h-6" />
              </div>
              <h2 className="font-serif text-2xl font-bold text-brand-navy">
                Promotional Financing Options
              </h2>
              <p className="text-sm text-slate-500 leading-relaxed">
                Current offers may be available for qualified buyers on select
                heating, cooling, plumbing, or electrical projects. Terms are
                provided before you apply.
              </p>
              <div className="space-y-2 pt-2 border-t border-slate-150">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-brand-amber flex-shrink-0" />
                  <span>Options may vary by project</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-brand-amber flex-shrink-0" />
                  <span>Monthly payment planning</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-brand-amber flex-shrink-0" />
                  <span>Current disclosures before applying</span>
                </div>
              </div>
            </div>
            <div className="pt-8 mt-8 border-t border-slate-100">
              <Link
                href="#schedule"
                className="block text-center bg-brand-amber hover:bg-brand-amber-dark text-white font-extrabold text-xs py-3.5 rounded uppercase tracking-wider shadow transition-colors"
              >
                Ask About Current Offers
              </Link>
            </div>
          </div>

          {/* Plan 2 */}
          <div className="bg-white border border-brand-warm-dark rounded-2xl shadow-sm p-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="w-12 h-12 rounded bg-brand-teal/10 flex items-center justify-center text-brand-teal">
                <Clock className="w-6 h-6" />
              </div>
              <h2 className="font-serif text-2xl font-bold text-brand-navy">
                Low-Payment Installment Plans
              </h2>
              <p className="text-sm text-slate-500 leading-relaxed">
                Spread larger approved projects over monthly payments when a
                financing option is available for your estimate.
              </p>
              <div className="space-y-2 pt-2 border-t border-slate-150">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-brand-teal flex-shrink-0" />
                  <span>Project-based eligibility</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-brand-teal flex-shrink-0" />
                  <span>Provider terms disclosed upfront</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-brand-teal flex-shrink-0" />
                  <span>Support through the application step</span>
                </div>
              </div>
            </div>
            <div className="pt-8 mt-8 border-t border-slate-100">
              <Link
                href="#schedule"
                className="block text-center bg-brand-navy hover:bg-brand-navy-light text-white font-bold text-xs py-3.5 rounded uppercase tracking-wider transition-colors"
              >
                Inquire About Installments
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. APPLICATION STEPS */}
      <section className="bg-slate-50 border-y border-slate-100 py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
            <h2 className="font-serif text-2xl md:text-3xl font-extrabold text-brand-navy">
              How the Process Works
            </h2>
            <p className="text-sm text-slate-500">
              Pioneer streamlines application details so we can get your system running as soon as possible.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {financingSteps.map((step, idx) => (
              <div key={idx} className="bg-white border border-brand-warm-dark rounded-xl p-6 shadow-sm space-y-3">
                <h3 className="font-sans font-bold text-brand-navy text-base">
                  {step.title}
                </h3>
                <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FAQs */}
      <section className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12 space-y-2">
          <h2 className="font-serif text-2xl md:text-3xl font-extrabold text-brand-navy">
            Financing Frequently Asked Questions
          </h2>
          <p className="text-sm text-slate-500">
            Find answers to common inquiries about monthly installments and prequalifications.
          </p>
        </div>
        <div className="space-y-6">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white border border-brand-warm-dark rounded-xl p-6 shadow-sm flex items-start gap-4">
              <div className="w-10 h-10 rounded bg-slate-50 flex items-center justify-center flex-shrink-0 text-brand-teal">
                <HelpCircle className="w-5 h-5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-sans font-bold text-brand-navy text-sm md:text-base leading-snug">
                  {faq.question}
                </h3>
                <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. FORM FOR QUOTE */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 scroll-mt-24" id="schedule">
        <QuoteForm />
      </section>
    </div>
  );
}
