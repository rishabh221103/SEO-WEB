"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/ui";
import { heroData } from "@/data/homepage";

const portraitMap: Record<string, string> = {
  "hanan-nagi": "/images/rbs/hanan-nagi-1-1.webp",
  "peter-fabian": "/images/rbs/2-2-1.webp",
  "yuri-amsellem": "/images/rbs/yuri-ylo-grey-1.webp",
  "rajini-samuel": "/images/rbs/rajini-samuel.jpg",
};

const orbitBadges = [
  {
    id: "google-partner",
    name: "Google Partner",
    positionClass: "left-1/2 top-0 -translate-x-1/2 -translate-y-1/2",
    isGooglePartner: true,
  },
  {
    id: "semrush",
    name: "SEMRUSH",
    src: "/images/rbs/semrush.png",
    positionClass: "right-0 top-[25%] translate-x-1/3 -translate-y-1/2",
  },
  {
    id: "entrepreneur",
    name: "Entrepreneur",
    src: "/images/rbs/entrepreneur.png",
    positionClass: "right-0 bottom-[25%] translate-x-1/3 translate-y-1/2",
  },
  {
    id: "outlook",
    name: "Outlook",
    src: "/images/rbs/Outlook-Logo.png",
    positionClass: "left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2",
  },
  {
    id: "huffpost",
    name: "HuffPost",
    src: "/images/rbs/huffpost.png",
    positionClass: "left-0 bottom-[25%] -translate-x-1/3 translate-y-1/2",
  },
  {
    id: "hindustan-times",
    name: "Hindustan Times",
    src: "/images/rbs/Hindustan_Times.png",
    positionClass: "left-0 top-[25%] -translate-x-1/3 -translate-y-1/2",
  },
];

const featuredMediaLogos = [
  { name: "Entrepreneur", src: "/images/rbs/entrepreneur.png" },
  { name: "SEMRUSH", src: "/images/rbs/semrush.png" },
  { name: "HuffPost", src: "/images/rbs/huffpost.png" },
  { name: "Social Media Today", src: "/images/rbs/social-media-today.png" },
  { name: "Hindustan Times", src: "/images/rbs/Hindustan_Times.png" },
  { name: "Outlook", src: "/images/rbs/Outlook-Logo.png" },
];

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(1); // Default to Peter Fabian like reference
  const testimonials = heroData.testimonials;
  const active = testimonials[activeIndex];
  const portraitSrc = portraitMap[active.id];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <section className="bg-[#f8f8f8] py-10 lg:py-14">
      <Container>
        {/* Centered Top Headline */}
        <h1 className="mx-auto max-w-4xl text-center font-heading text-2xl font-bold tracking-tight text-brand-navy sm:text-3xl lg:text-[32px]">
          {heroData.heading}
        </h1>

        <div className="mt-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left/Center: Testimonial Slider directly on #f8f8f8 */}
          <div className="lg:col-span-7">
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start sm:gap-8">
              {/* Circular Portrait */}
              <div className="shrink-0">
                {portraitSrc && (
                  <img
                    src={portraitSrc}
                    alt={active.author}
                    className="h-44 w-44 rounded-full border-4 border-white object-cover shadow-card sm:h-52 sm:w-52"
                  />
                )}
              </div>

              {/* Quote Content */}
              <div className="flex-1 text-center sm:text-left">
                <div className="flex items-start justify-center gap-2 sm:justify-start">
                  <span
                    aria-hidden="true"
                    className="font-heading text-5xl font-black leading-none text-brand-navy select-none"
                  >
                    &ldquo;
                  </span>
                  <h2 className="pt-1 font-heading text-xl font-bold text-brand-navy sm:text-2xl">
                    {active.author}
                  </h2>
                </div>

                <p className="mt-2 font-heading text-lg font-bold text-brand-accent">
                  {active.headline}
                </p>

                <p className="mt-2.5 text-sm leading-relaxed text-brand-navy/85 sm:text-[15px]">
                  {active.quote}
                </p>

                <p className="mt-4 font-heading text-sm font-bold text-brand-accent">
                  {active.locationAndDomain}
                </p>

                {/* Pagination Dots */}
                <div className="mt-5 flex items-center justify-center gap-2.5 sm:justify-start">
                  {testimonials.map((item, idx) => {
                    const isCurrent = idx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-label={`Show testimonial from ${item.author}`}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-2.5 w-2.5 rounded-full border transition-all ${
                          isCurrent
                            ? "border-brand-navy bg-brand-navy"
                            : "border-brand-navy/50 bg-transparent hover:border-brand-navy"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Awards & Recognitions Orbit Wheel */}
          <div className="flex justify-center py-8 lg:col-span-5">
            <div className="relative flex h-64 w-64 items-center justify-center rounded-full border border-slate-400/80 sm:h-72 sm:w-72">
              {/* Center Text */}
              <div className="text-center">
                <p className="font-heading text-sm font-extrabold tracking-wide text-brand-navy sm:text-base">
                  AWARDS <span className="text-brand-accent">&amp;</span>
                </p>
                <p className="font-heading text-sm font-medium text-brand-navy sm:text-base">
                  Recognitions
                </p>
              </div>

              {/* 6 Orbiting Circular Badges */}
              {orbitBadges.map((badge) => (
                <div
                  key={badge.id}
                  className={`absolute flex h-20 w-20 items-center justify-center rounded-full border border-slate-500 bg-white p-2 shadow-sm sm:h-24 sm:w-24 ${badge.positionClass}`}
                >
                  {badge.isGooglePartner ? (
                    <div className="flex flex-col items-center text-center">
                      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                        <path
                          fill="#4285F4"
                          d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                        />
                        <path
                          fill="#34A853"
                          d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                        />
                        <path
                          fill="#EA4335"
                          d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                        />
                      </svg>
                      <span className="mt-1 text-[9px] font-semibold leading-tight text-slate-700 sm:text-[10px]">
                        Google Partner
                      </span>
                    </div>
                  ) : (
                    <img
                      src={badge.src}
                      alt={badge.name}
                      className="max-h-9 w-auto object-contain"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Our Work Featured On Bar */}
        <div className="mt-14 pt-6 pb-2">
          <div className="mx-auto flex max-w-5xl items-center gap-5">
            <span className="h-[2px] flex-1 bg-brand-accent" />
            <h2 className="flex items-center gap-2 font-heading text-xl font-bold tracking-tight sm:text-2xl">
              <span className="text-brand-accent">&#9733;</span>
              <span className="text-brand-accent">Our Work</span>
              <span className="text-brand-navy">Featured On</span>
              <span className="text-brand-accent">&#9733;</span>
            </h2>
            <span className="h-[2px] flex-1 bg-brand-accent" />
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {featuredMediaLogos.map((logo) => (
              <img
                key={logo.name}
                src={logo.src}
                alt={logo.name}
                className="h-9 w-auto object-contain sm:h-11"
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
