import type { Metadata } from "next";
import { Phone, MapPin, Clock } from "lucide-react";
import QuoteForm from "@/components/quote-form";
import PremiumImage from "@/components/premium-image";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get a free estimate or schedule service with Pioneer Heating, Cooling, Electrical & Plumbing. Call (615) 502-6964 or fill out our quick form.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-brand-navy py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mb-4 text-4xl font-bold text-white sm:text-5xl">
            Contact Us
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-white/80">
            Ready to book a service or have a question? We&apos;re here to help.
            Call anytime for 24/7 emergency support or send a quote request.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <PremiumImage
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1000&q=80"
                alt="Home service coordinator speaking with a customer by phone"
                eyebrow="Easy Scheduling"
                title="A direct path to a call, a quote request, or emergency help."
                className="mb-8"
              />
              <h2 className="mb-6 text-2xl font-bold text-brand-navy">
                Get in Touch
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-ember" />
                  <div>
                    <p className="font-semibold text-brand-navy">Phone</p>
                    <a
                      href="tel:+16155026964"
                      className="text-slate-600 transition-colors hover:text-brand-ember"
                    >
                      (615) 502-6964
                    </a>
                    <p className="text-xs text-slate-500">
                      24/7 Emergency Service Available
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-ember" />
                  <div>
                    <p className="font-semibold text-brand-navy">Service Area</p>
                    <p className="text-slate-600">
                      Nashville, TN &amp; All Surrounding Areas
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-ember" />
                  <div>
                    <p className="font-semibold text-brand-navy">Hours</p>
                    <p className="text-slate-600">
                      24 Hours a Day, 7 Days a Week
                    </p>
                    <p className="text-xs text-slate-500">
                      Including all holidays
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <QuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}
