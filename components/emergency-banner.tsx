import { Phone, AlertTriangle } from "lucide-react";

export default function EmergencyBanner() {
  return (
    <section className="bg-brand-ember">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
          <div className="inline-flex shrink-0 rounded-full bg-white/20 p-3">
            <AlertTriangle className="h-8 w-8 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="mb-2 text-2xl font-bold text-white sm:text-3xl">
              Need Emergency Service?
            </h2>
            <p className="text-lg text-white/90">
              No heat in the middle of the night? A burst pipe? An electrical
              emergency? We&apos;re here 24/7/365.
            </p>
          </div>
          <a
            href="tel:+16155026964"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-6 py-3 text-base font-bold text-brand-ember shadow-lg transition-all hover:bg-white/90 hover:shadow-xl"
          >
            <Phone className="h-5 w-5" />
            Call Now
          </a>
        </div>
      </div>
    </section>
  );
}
