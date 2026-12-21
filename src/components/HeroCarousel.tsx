'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircle, Pause, Play } from 'lucide-react';
import { getGsap, prefersReducedMotion } from '@/src/lib/gsap-setup';
import { getGeneralQuoteUrl, getServiceQuoteUrl } from '@/src/lib/whatsapp';

interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  type: 'video' | 'image';
  videoSrc?: string;
  posterSrc: string;
  smSrc: string;
  lgSrc: string;
  alt: string;
  durationMs: number;
}

const SLIDES: HeroSlide[] = [
  {
    id: 'precision-machining',
    eyebrow: 'Vadodara · Est. 1995',
    title: 'Precision Engineering & Custom Tooling.',
    description:
      'VMC & CNC machining, wire-cut EDM, moulds, dies, and plastic injection moulding.',
    ctaLabel: 'Request a Quote',
    ctaHref: getGeneralQuoteUrl(),
    secondaryLabel: 'Explore Services',
    secondaryHref: '/services/',
    type: 'video',
    // Real stock footage sourced from Pexels (ID: 4941355) and optimized locally for fast static playback:
    // https://www.pexels.com/video/metal-business-work-production-4941355/
    videoSrc: '/videos/hero-machining.mp4',
    posterSrc: '/images/hero-video-poster.webp',
    smSrc: '/images/hero-video-poster.webp',
    lgSrc: '/images/hero-video-poster.webp',
    alt: 'Close-up footage of a CNC milling spindle machining a precision metal component on a rigid fixture',
    durationMs: 11300,
  },
  {
    id: 'wire-cut-edm',
    eyebrow: '5 Wire-Cut · 3 EDM Sparking',
    title: 'Intricate Wire-Cut & EDM Tooling.',
    description:
      'Hardened die inserts, sharp profiles, and blind cavities cut with precision EDM.',
    ctaLabel: 'Quote Wire-Cut',
    ctaHref: getServiceQuoteUrl('Wire Cut & EDM Sparking'),
    secondaryLabel: 'View Capabilities',
    secondaryHref: '/services/wire-cut-edm-sparking/',
    type: 'image',
    posterSrc: '/images/wire-cut-edm-lg.webp',
    smSrc: '/images/wire-cut-edm-sm.webp',
    lgSrc: '/images/wire-cut-edm-lg.webp',
    alt: 'Precision brass wire-cut EDM machine cutting hardened tool steel die profile',
    durationMs: 6500,
  },
  {
    id: 'injection-moulding',
    eyebrow: '100T · 160T · 200T Moulding*',
    title: 'Tooling & Injection Moulding.',
    description:
      'Custom moulds and consistent batch production under one roof in Makarpura GIDC.',
    ctaLabel: 'Quote Moulding',
    ctaHref: getServiceQuoteUrl('Plastic Injection Moulding'),
    secondaryLabel: 'Explore Moulding',
    secondaryHref: '/services/plastic-injection-moulding/',
    type: 'image',
    posterSrc: '/images/injection-moulding-lg.webp',
    smSrc: '/images/injection-moulding-sm.webp',
    lgSrc: '/images/injection-moulding-lg.webp',
    alt: 'Horizontal plastic injection moulding machine with stacked industrial plastic housings',
    durationMs: 6500,
  },
];

export default function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progressKey, setProgressKey] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const goTo = useCallback((index: number) => {
    const next = (index + SLIDES.length) % SLIDES.length;
    setActive(next);
    setProgressKey((k) => k + 1);
  }, []);

  const goNext = useCallback(() => goTo(active + 1), [active, goTo]);
  const goPrev = useCallback(() => goTo(active - 1), [active, goTo]);

  // Auto-slide management respecting play/pause & reduced motion
  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (!isPlaying || prefersReducedMotion()) return;

    timerRef.current = setTimeout(() => {
      goTo(active + 1);
    }, SLIDES[active].durationMs);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [active, isPlaying, goTo]);

  // Sync video play/pause with carousel control & active slide
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (active === 0 && isPlaying && !prefersReducedMotion()) {
      video.play().catch(() => {
        /* Autoplay fallback keeps sharp poster visible */
      });
    } else {
      video.pause();
    }
  }, [active, isPlaying]);

  // Scroll-scrubbed subtle parallax on hero background layer
  useEffect(() => {
    const section = sectionRef.current;
    const media = mediaWrapRef.current;
    if (!section || !media || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        media,
        { yPercent: 0 },
        {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  // Touch & pointer swipe handlers for mobile and desktop drag
  const handlePointerDown = (e: React.PointerEvent) => {
    touchStartX.current = e.clientX;
    touchStartY.current = e.clientY;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.clientX - touchStartX.current;
    const dy = e.clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') goNext();
    if (e.key === 'ArrowLeft') goPrev();
  };

  const currentSlide = SLIDES[active];

  return (
    <section
      ref={sectionRef}
      aria-label="Rahul Industries featured capabilities"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="bg-navy-band relative overflow-hidden bg-navy-950 text-white select-none touch-pan-y focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-steel-300"
    >
      {/* Background media layer with GSAP scroll-scrubbed parallax */}
      <div
        ref={mediaWrapRef}
        className="absolute inset-0 -top-6 h-[112%] w-full will-change-transform"
      >
        {SLIDES.map((slide, idx) => {
          const isCurrent = idx === active;
          return (
            <div
              key={slide.id}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isCurrent ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              {slide.type === 'video' ? (
                <video
                  ref={videoRef}
                  poster={slide.posterSrc}
                  muted
                  loop
                  playsInline
                  autoPlay
                  preload="auto"
                  aria-label={slide.alt}
                  className="h-full w-full object-cover object-center"
                >
                  <source src={slide.videoSrc} type="video/mp4" />
                </video>
              ) : (
                <img
                  src={slide.lgSrc}
                  srcSet={`${slide.smSrc} 600w, ${slide.lgSrc} 960w`}
                  sizes="100vw"
                  alt={slide.alt}
                  width={960}
                  height={640}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className={`h-full w-full object-cover object-center transition-transform duration-[6500ms] ease-out ${
                    isCurrent && isPlaying ? 'scale-105' : 'scale-100'
                  }`}
                />
              )}
            </div>
          );
        })}

        {/* Light, bottom-anchored scrim so video & photos stay vivid and clear */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 bg-gradient-to-t from-navy-950/85 via-navy-950/25 to-navy-950/15"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 bg-gradient-to-r from-navy-950/55 via-navy-950/15 to-transparent"
        />
      </div>

      {/* Foreground Slide Copy — anchored low so the main video/image stays unobstructed */}
      <div className="relative z-30 mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl flex-col justify-end px-4 pb-20 pt-12 sm:px-6 sm:pb-24 lg:min-h-[calc(100svh-72px)] lg:px-8">
        <div className="max-w-xl select-text">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-steel-200 tabular-nums drop-shadow-sm">
            {currentSlide.eyebrow}
          </p>

          {active === 0 ? (
            <h1 className="mt-2.5 font-display text-2xl font-bold leading-[1.12] tracking-tight text-white drop-shadow-sm sm:text-3xl lg:text-[2.5rem]">
              {currentSlide.title}
            </h1>
          ) : (
            <h2 className="mt-2.5 font-display text-2xl font-bold leading-[1.12] tracking-tight text-white drop-shadow-sm sm:text-3xl lg:text-[2.5rem]">
              {currentSlide.title}
            </h2>
          )}

          <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-100/90 drop-shadow-sm sm:text-[15px]">
            {currentSlide.description}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:gap-3">
            <a
              href={currentSlide.ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded bg-cta-red px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-cta-red-hover whitespace-nowrap sm:px-5 sm:text-sm"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{currentSlide.ctaLabel}</span>
            </a>
            <Link
              href={currentSlide.secondaryHref}
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded border border-white/40 bg-navy-950/35 px-4 py-2 text-xs font-semibold text-white backdrop-blur-[2px] transition-colors hover:bg-white/15 whitespace-nowrap sm:px-5 sm:text-sm"
            >
              <span>{currentSlide.secondaryLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Minimal Carousel Control Bar (Numeric tabs + progress line + small Play/Pause + prev/next) */}
        <div className="absolute bottom-6 left-4 right-4 flex items-center justify-between gap-4 sm:bottom-8 sm:left-6 sm:right-6 lg:left-8 lg:right-8">
          <div className="flex items-center gap-3" role="tablist" aria-label="Choose slide">
            {SLIDES.map((slide, idx) => {
              const isCurrent = idx === active;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Slide ${idx + 1}: ${slide.title}`}
                  onClick={() => goTo(idx)}
                  className="group flex cursor-pointer items-center gap-2 py-2"
                >
                  <span
                    className={`text-xs font-semibold tabular-nums transition-colors ${
                      isCurrent ? 'text-white' : 'text-white/50 group-hover:text-white/80'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  {isCurrent && (
                    <span className="relative h-[2px] w-10 overflow-hidden bg-white/25 sm:w-14">
                      <span
                        key={progressKey}
                        className="absolute inset-y-0 left-0 bg-cta-red"
                        style={
                          isPlaying
                            ? {
                                width: '100%',
                                transformOrigin: 'left',
                                animation: `hero-progress ${slide.durationMs}ms linear forwards`,
                              }
                            : { width: '100%' }
                        }
                      />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-navy-950/50 text-white/85 transition-colors hover:border-white/50 hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-navy-950/50 text-white/85 transition-colors hover:border-white/50 hover:text-white"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-pressed={!isPlaying}
              aria-label={isPlaying ? 'Pause slideshow and video' : 'Play slideshow and video'}
              title={isPlaying ? 'Pause' : 'Play'}
              className="ml-1 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-navy-950/60 text-white transition-colors hover:border-white hover:bg-navy-900"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Play className="h-3.5 w-3.5 translate-x-[0.5px]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Visually-hidden static SSR H1 fallback when user switches to Slide 2/3 isn't needed since Slide 1 loads on SSR */}
    </section>
  );
}
