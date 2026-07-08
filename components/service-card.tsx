import Link from "next/link";
import { ChevronRight, type LucideIcon } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  accent: "ember" | "teal";
}

export default function ServiceCard({ title, description, href, icon: Icon, accent }: ServiceCardProps) {
  const accentClasses =
    accent === "ember"
      ? "bg-brand-ember/10 text-brand-ember group-hover:bg-brand-ember group-hover:text-white"
      : "bg-brand-teal/10 text-brand-teal group-hover:bg-brand-teal group-hover:text-white";

  return (
    <Link
      href={href}
      className="group rounded-xl border border-brand-warm-dark bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
    >
      <div className={`mb-4 inline-flex rounded-lg p-3 transition-colors ${accentClasses}`}>
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mb-2 text-xl font-bold text-brand-navy">{title}</h3>
      <p className="mb-4 text-sm leading-relaxed text-slate-600">
        {description}
      </p>
      <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-ember transition-colors group-hover:text-brand-ember-light">
        Learn more <ChevronRight className="h-4 w-4" />
      </span>
    </Link>
  );
}
