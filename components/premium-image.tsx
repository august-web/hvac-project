import Image from "next/image";

interface PremiumImageProps {
  src: string;
  alt: string;
  eyebrow?: string;
  title?: string;
  className?: string;
}

export default function PremiumImage({
  src,
  alt,
  eyebrow,
  title,
  className = "",
}: PremiumImageProps) {
  return (
    <figure
      className={`overflow-hidden rounded-xl border border-white/20 bg-brand-navy shadow-2xl ${className}`}
    >
      <div className="relative aspect-[4/3]">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
          loading="lazy"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/45 to-transparent p-5 text-white">
          {eyebrow && (
            <p className="mb-1 text-[10px] font-extrabold uppercase tracking-widest text-brand-amber">
              {eyebrow}
            </p>
          )}
          {title && <figcaption className="text-sm font-bold">{title}</figcaption>}
        </div>
      </div>
    </figure>
  );
}
