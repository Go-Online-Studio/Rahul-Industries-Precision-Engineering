'use client';

import { useEffect, useRef } from 'react';
import { getGsap, prefersReducedMotion } from '@/src/lib/gsap-setup';

interface GsapStaggerGridProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  yOffset?: number;
}

export default function GsapStaggerGrid({
  children,
  className = '',
  stagger = 0.075,
  yOffset = 24,
}: GsapStaggerGridProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const items = el.querySelectorAll<HTMLElement>(':scope > *');
      if (!items.length) return;

      gsap.fromTo(
        items,
        { y: yOffset, opacity: 0.01 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: 'power2.out',
          stagger,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [stagger, yOffset]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
