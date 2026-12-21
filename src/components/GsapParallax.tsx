'use client';

import { useEffect, useRef } from 'react';
import { getGsap, prefersReducedMotion } from '@/src/lib/gsap-setup';

interface GsapParallaxProps {
  children: React.ReactNode;
  className?: string;
  yShift?: number;
}

export default function GsapParallax({
  children,
  className = '',
  yShift = 36,
}: GsapParallaxProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const inner = innerRef.current;
    if (!wrapper || !inner || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        inner,
        { y: -yShift / 2 },
        {
          y: yShift / 2,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapper,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, wrapper);

    return () => ctx.revert();
  }, [yShift]);

  return (
    <div ref={wrapperRef} className={className}>
      <div ref={innerRef} className="h-full w-full will-change-transform">
        {children}
      </div>
    </div>
  );
}
