'use client';

import { useEffect, useRef } from 'react';
import { getGsap, prefersReducedMotion } from '@/src/lib/gsap-setup';

interface GsapHeadingProps {
  as?: 'h1' | 'h2' | 'h3';
  text: string;
  accentText?: string;
  accentClassName?: string;
  className?: string;
  breakBeforeAccent?: boolean;
  immediate?: boolean;
}

export default function GsapHeading({
  as: Tag = 'h2',
  text,
  accentText,
  accentClassName = 'text-steel-600',
  className = '',
  breakBeforeAccent = false,
  immediate = false,
}: GsapHeadingProps) {
  const containerRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const words = el.querySelectorAll<HTMLElement>('[data-word-inner]');
      if (!words.length) return;

      gsap.fromTo(
        words,
        { yPercent: 108, opacity: 0.01 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.72,
          ease: 'power3.out',
          stagger: 0.045,
          clearProps: 'transform,opacity',
          ...(immediate
            ? { delay: 0.08 }
            : {
                scrollTrigger: {
                  trigger: el,
                  start: 'top 88%',
                  once: true,
                },
              }),
        }
      );
    }, el);

    return () => ctx.revert();
  }, [immediate]);

  const primaryWords = text.trim().split(/\s+/);
  const accentWords = accentText ? accentText.trim().split(/\s+/) : [];
  const fullLabel = accentText ? `${text} ${accentText}` : text;

  return (
    <Tag ref={containerRef} aria-label={fullLabel} className={className}>
      {primaryWords.map((word, idx) => (
        <span
          key={`p-${idx}`}
          className="inline-block overflow-hidden align-bottom pb-[0.06em]"
        >
          <span data-word-inner className="inline-block will-change-transform">
            {word}
          </span>
          {idx < primaryWords.length - 1 || (!breakBeforeAccent && accentWords.length > 0) ? (
            <span aria-hidden="true">&nbsp;</span>
          ) : null}
        </span>
      ))}
      {accentWords.length > 0 && (
        <span className={breakBeforeAccent ? 'block' : undefined}>
          {accentWords.map((word, idx) => (
            <span
              key={`a-${idx}`}
              className="inline-block overflow-hidden align-bottom pb-[0.06em]"
            >
              <span
                data-word-inner
                className={`inline-block will-change-transform ${accentClassName}`}
              >
                {word}
              </span>
              {idx < accentWords.length - 1 ? <span aria-hidden="true">&nbsp;</span> : null}
            </span>
          ))}
        </span>
      )}
    </Tag>
  );
}
