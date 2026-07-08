import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

const services = [
  { label: "Heating", href: "/services/heating" },
  { label: "Cooling", href: "/services/cooling" },
  { label: "Electrical", href: "/services/electrical" },
  { label: "Plumbing", href: "/services/plumbing" },
  { label: "Emergency Service", href: "/services/emergency" },
];

const serviceAreas = [
  "Nashville",
  "Franklin",
  "Brentwood",
  "Murfreesboro",
  "Hendersonville",
  "Mount Juliet",
  "Lebanon",
  "Spring Hill",
];

const quickLinks = [
  { label: "About Us", href: "/about" },
  { label: "Reviews", href: "/reviews" },
  { label: "Financing", href: "/financing" },
  { label: "Contact", href: "/contact" },
  { label: "Service Areas", href: "/service-areas" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="mb-4 text-lg font-bold">
              Pioneer<span className="text-brand-ember"> Home Services</span>
            </h3>
            <p className="mb-4 text-sm text-white/70">
              Nashville&apos;s trusted heating, cooling, electrical & plumbing
              experts for over 45 years. 24/7 emergency service.
            </p>
            <div className="space-y-2 text-sm text-white/70">
              <a
                href="tel:+16155026964"
                className="flex items-center gap-2 transition-colors hover:text-brand-ember"
              >
                <Phone className="h-4 w-4" />
                (615) 502-6964
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>Nashville, TN & Surrounding Areas</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Services</h3>
            <ul className="space-y-2 text-sm text-white/70">
              {services.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="transition-colors hover:text-brand-ember"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-sm text-white/70">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="transition-colors hover:text-brand-ember"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Service Areas</h3>
            <ul className="space-y-2 text-sm text-white/70">
              {serviceAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-8 text-center text-sm text-white/50">
          <div className="mb-2">
            &copy; {new Date().getFullYear()} Pioneer Heating, Cooling,
            Electrical & Plumbing. All rights reserved.
          </div>
          <div className="space-x-4">
            <span>Licensed &amp; insured details available before work begins</span>
            <span>&middot;</span>
            <span>Open 24/7 for emergency service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
