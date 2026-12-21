import Image from "next/image";
import type { ClientTestimonialCardData } from "@/data/testimonials";

export interface TestimonialCardProps {
  testimonial: ClientTestimonialCardData;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-border-subtle bg-white p-6 shadow-card sm:p-8">
      {/* Quote with Coral-Orange Left Border */}
      <blockquote className="border-l-2 border-brand-accent pl-5 text-[15px] leading-relaxed text-brand-navy/85">
        {testimonial.quote}
      </blockquote>

      {/* Bottom Author + PDF Badge Row */}
      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
        {/* Left: Client Photo + Name + Company */}
        <div className="flex items-center gap-3.5">
          <Image
            src={testimonial.photoSrc}
            alt={testimonial.name}
            width={56}
            height={56}
            className="h-14 w-14 shrink-0 rounded-full border border-border-subtle object-cover"
          />
          <div>
            <p className="font-heading text-sm font-bold text-brand-navy">
              {testimonial.name}
            </p>
            <p className="mt-0.5 text-xs text-text-muted">
              {testimonial.company}
            </p>
          </div>
        </div>

        {/* Right: PDF Icon + Name + Company */}
        <div className="flex items-center gap-3">
          <svg
            viewBox="0 0 40 44"
            className="h-11 w-10 shrink-0"
            aria-hidden="true"
          >
            <path
              d="M6 2h20l10 10v28a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"
              fill="#fff5f5"
              stroke="#ef4444"
              strokeWidth="2"
            />
            <path d="M26 2v10h10" fill="none" stroke="#ef4444" strokeWidth="2" />
            <rect x="2" y="16" width="22" height="11" rx="2" fill="#ef4444" />
            <text
              x="13"
              y="24"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="7.5"
              fontWeight="800"
              fontFamily="system-ui, sans-serif"
            >
              PDF
            </text>
            <line
              x1="10"
              y1="32"
              x2="30"
              y2="32"
              stroke="#ef4444"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <line
              x1="10"
              y1="37"
              x2="24"
              y2="37"
              stroke="#ef4444"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
          <div>
            <p className="font-heading text-sm font-bold text-brand-navy">
              {testimonial.name}
            </p>
            <p className="mt-0.5 text-xs text-text-muted">
              {testimonial.company}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
