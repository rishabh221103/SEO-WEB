"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Container } from "@/components/ui";

export interface StatCounterItem {
  id: string;
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  iconSrc: string;
}

export interface StatsCounterProps {
  stats: StatCounterItem[];
}

function AnimatedNumber({
  target,
  prefix = "",
  suffix = "",
  shouldAnimate,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  shouldAnimate: boolean;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!shouldAnimate) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setDisplay(target);
      return;
    }

    const duration = 1100;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [shouldAnimate, target]);

  return (
    <span>
      {prefix}
      {shouldAnimate ? display : target}
      {suffix}
    </span>
  );
}

export function StatsCounter({ stats }: StatsCounterProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-brand-navy py-14 text-white lg:py-16">
      <Container>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className="flex items-center justify-center gap-4 text-left"
            >
              <Image
                src={stat.iconSrc}
                alt={stat.label}
                width={52}
                height={52}
                className="h-12 w-12 shrink-0 object-contain"
              />
              <div>
                <p className="font-heading text-2xl font-extrabold text-brand-accent sm:text-3xl">
                  <AnimatedNumber
                    target={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    shouldAnimate={hasEntered}
                  />
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-200">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
