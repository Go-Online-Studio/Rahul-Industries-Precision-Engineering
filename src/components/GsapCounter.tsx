'use client';

import { useEffect, useRef } from 'react';
import { getGsap, prefersReducedMotion } from '@/src/lib/gsap-setup';

interface GsapCounterProps {
  value: string;
  className?: string;
}

export default function GsapCounter({ value, className = '' }: GsapCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const numeric = Number.parseInt(value.replace(/[^\d]/g, ''), 10);
    if (Number.isNaN(numeric)) return;

    const startVal = numeric >= 1000 ? numeric - 35 : 0;
    const { gsap } = getGsap();
    const state = { n: startVal };

    const ctx = gsap.context(() => {
      gsap.to(state, {
        n: numeric,
        duration: numeric >= 1000 ? 1.1 : 0.85,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 92%',
          once: true,
        },
        onUpdate: () => {
          el.textContent = String(Math.round(state.n));
        },
        onComplete: () => {
          el.textContent = value;
        },
      });
    }, el);

    return () => ctx.revert();
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
