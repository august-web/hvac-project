import { Star } from "lucide-react";

interface ReviewCardProps {
  name: string;
  text: string;
  rating: number;
  service?: string;
  sourceNote?: string;
}

export default function ReviewCard({ name, text, rating, service, sourceNote }: ReviewCardProps) {
  return (
    <div className="rounded-xl border border-brand-warm-dark bg-white p-6">
      <div className="mb-3 flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${
              i < rating
                ? "fill-brand-amber text-brand-amber"
                : "fill-slate-200 text-slate-200"
            }`}
          />
        ))}
      </div>
      <p className="mb-3 text-sm leading-relaxed text-slate-600">
        &ldquo;{text}&rdquo;
      </p>
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-brand-navy">{name}</span>
        {service && (
          <span className="rounded-full bg-brand-teal/10 px-2.5 py-0.5 text-xs font-medium text-brand-teal">
            {service}
          </span>
        )}
      </div>
      {sourceNote && (
        <p className="mt-3 border-t border-brand-warm-dark pt-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          {sourceNote}
        </p>
      )}
    </div>
  );
}
