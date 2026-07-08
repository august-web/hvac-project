import { Phone } from "lucide-react";

export default function MobileCallBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-brand-navy/10 bg-white md:hidden">
      <div className="flex items-center justify-center gap-4 px-4 py-3">
        <a
          href="tel:+16155026964"
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-ember px-4 py-3 text-base font-bold text-white shadow-lg transition-colors hover:bg-brand-ember-light"
        >
          <Phone className="h-5 w-5" />
          Call Now: (615) 502-6964
        </a>
      </div>
    </div>
  );
}
