import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, Sparkles } from 'lucide-react';
import { useScrollVideoController } from '../../controllers/useScrollVideoController';
import { heroStages } from '../../models/locationModel';

function clamp01(value) {
  return Math.max(0, Math.min(1, value));
}

function bandOpacity(progress, start, end, fade = 0.08) {
  if (progress <= start - fade || progress >= end + fade) return 0;
  if (progress < start) return clamp01((progress - (start - fade)) / fade);
  if (progress > end) return clamp01((end + fade - progress) / fade);
  return 1;
}

const CALLOUT_POSITION_CLASSES = {
  'top-left': 'lg:left-10 lg:top-[30%]',
  'top-right': 'lg:right-10 lg:top-[30%]',
  'bottom-left': 'lg:left-10 lg:bottom-[22%]',
  'bottom-right': 'lg:right-10 lg:bottom-[22%]',
};

export default function HomeHeroSection() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);

  const { progress, activeStage, hasVideo } = useScrollVideoController({
    sectionRef,
    videoRef,
    videoSrc: '/videos/four-laban-scroll.mp4',
    scrubDistance: 'bottom bottom',
  });

  // Gentle fade for the opening title so the dessert takes center stage while scrolling
  const introOpacity = clamp01(1 - progress * 3.4);
  const introTranslateY = -progress * 44;

  // Poster/fallback frame choreography synced to the same scroll progress
  const cupOpacity = hasVideo ? 0 : clamp01(1 - (progress - 0.18) / 0.22);
  const cupScale = 0.94 + progress * 0.08;
  const cupShiftY = 20 - progress * 32;

  const explodedOpacity = hasVideo ? 0 : bandOpacity(progress, 0.3, 0.66, 0.14);
  const explodedScale = 0.9 + (progress - 0.25) * 0.14;

  const pourOpacity = hasVideo ? 0 : clamp01((progress - 0.64) / 0.2);
  const pourScale = 1.0 - clamp01((progress - 0.64) / 0.36) * 0.06;

  const currentStage = heroStages[activeStage] || heroStages[0];

  return (
    <div ref={sectionRef} className="relative h-[340vh] w-full bg-[#F8FAFC]">
      <section
        id="home"
        className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden bg-[#F8FAFC] pt-[72px]"
      >
      {/* Clean airy studio glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.96)_0%,rgba(235,244,251,0.42)_48%,rgba(248,250,252,1)_100%)]"
      />

      {/* Zero-delay scroll-scrubbed HTML5 video element */}
      <video
        ref={videoRef}
        src="/videos/four-laban-scroll.mp4"
        poster="/images/hero-dessert.jpg"
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
          hasVideo ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Fallback/poster layered visual sequence when video file is not yet added */}
      {!hasVideo && (
        <div
          aria-hidden="true"
          style={{
            maskImage:
              'radial-gradient(ellipse 68% 78% at 50% 54%, black 58%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 68% 78% at 50% 54%, black 58%, transparent 100%)',
          }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <img
            src="/images/hero-dessert.jpg"
            alt=""
            style={{
              opacity: cupOpacity,
              transform: `translate3d(0, ${cupShiftY}px, 0) scale(${cupScale})`,
            }}
            className="absolute inset-0 h-full w-full object-contain object-center will-change-transform"
          />

          <img
            src="/images/hero-exploded.jpg"
            alt=""
            style={{
              opacity: explodedOpacity,
              transform: `translate3d(0, ${(0.48 - progress) * 24}px, 0) scale(${explodedScale})`,
            }}
            className="absolute inset-0 h-full w-full object-contain object-center will-change-transform"
          />

          <img
            src="/images/hero-pour.jpg"
            alt=""
            style={{
              opacity: pourOpacity,
              transform: `translate3d(0, ${(0.85 - progress) * 20}px, 0) scale(${pourScale})`,
            }}
            className="absolute inset-0 h-full w-full object-contain object-center will-change-transform"
          />

          <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#F8FAFC]/90 via-[#F8FAFC]/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white/95 via-[#F8FAFC]/60 to-transparent" />
        </div>
      )}

      {/* Opening editorial headline */}
      <div
        style={{
          opacity: introOpacity,
          transform: `translate3d(0, ${introTranslateY}px, 0)`,
        }}
        className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-6 pt-5 text-center will-change-transform sm:pt-8"
      >
        <span className="eyebrow rounded-full border border-slate-200/80 bg-white/85 px-4 py-1.5 shadow-sm backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5" />
          Opp. Mandi Manzil · Karunagappally
        </span>
        <h1 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.035em] text-brand-ink sm:text-5xl lg:text-6xl">
          Crafted in{' '}
          <span className="text-brand-blue">Four Layers.</span>
        </h1>
        <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-brand-muted sm:text-base">
          Chilled fresh laban, whipped ashta cream, and crisp golden kunafa —
          scroll to explore every layer in sequence.
        </p>
      </div>

      {/* Desktop sequential callout badges mapped to 0–25%, 25–50%, 50–75%, 75–100% */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 mx-auto hidden max-w-7xl lg:block"
      >
        {heroStages.map((stage, index) => {
          const isActive = activeStage === index;
          const opacity = bandOpacity(progress, stage.range[0], stage.range[1], 0.08);
          const posClass = CALLOUT_POSITION_CLASSES[stage.position] || '';

          return (
            <div
              key={stage.id}
              style={{
                opacity: isActive ? Math.max(0.95, opacity) : Math.min(0.28, opacity),
                transform: `translate3d(0, ${isActive ? 0 : 12}px, 0) scale(${
                  isActive ? 1 : 0.96
                })`,
              }}
              className={`absolute w-72 rounded-2xl border px-5 py-4 backdrop-blur-md transition-all duration-300 ${posClass} ${
                isActive
                  ? 'border-brand-blue/30 bg-white/90 shadow-card'
                  : 'border-slate-200/70 bg-white/60 shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold tracking-[0.16em] text-brand-blue">
                  {stage.step}
                </span>
                <span className="rounded-full bg-brand-blue-light px-2.5 py-0.5 text-[10px] font-semibold text-brand-blue">
                  {stage.percentLabel}
                </span>
              </div>
              <p className="mt-2 font-display text-base font-bold text-brand-ink">
                {stage.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-brand-muted">
                {stage.detail}
              </p>
            </div>
          );
        })}
      </div>

      {/* Bottom minimalist bar: mobile active badge, CTAs & scroll progress rail */}
      <div className="relative z-10 mx-auto mt-auto flex w-full max-w-7xl flex-col items-center gap-4 px-6 pb-8 lg:flex-row lg:justify-between lg:px-8">
        {/* Mobile/Tablet sequential active callout badge */}
        <div className="w-full max-w-sm rounded-2xl border border-slate-200/80 bg-white/90 px-5 py-3.5 text-center shadow-soft backdrop-blur-md lg:hidden">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-blue">
            {currentStage.step} · {currentStage.percentLabel}
          </p>
          <p className="mt-1 font-display text-sm font-bold text-brand-ink">
            {currentStage.title}
          </p>
          <p className="mt-0.5 text-xs text-brand-muted">{currentStage.detail}</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/desserts"
            className="rounded-full bg-brand-blue px-6 py-2.5 text-sm font-semibold text-white shadow-pill transition hover:-translate-y-0.5 hover:bg-brand-blue-dark"
          >
            Explore Desserts
          </Link>
          <Link
            to="/our-nature"
            className="rounded-full border border-slate-200/90 bg-white/90 px-5 py-2.5 text-sm font-medium text-brand-ink shadow-sm backdrop-blur-md transition hover:border-brand-blue/40 hover:text-brand-blue"
          >
            Our Nature
          </Link>
        </div>

        <div className="flex items-center gap-4 rounded-full border border-slate-200/80 bg-white/85 px-4 py-2 shadow-sm backdrop-blur-md">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-muted">
            {String(Math.round(progress * 100)).padStart(2, '0')}%
          </span>
          <div className="relative h-1 w-28 overflow-hidden rounded-full bg-slate-200/80 sm:w-36">
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-brand-blue transition-[width] duration-75"
              style={{ width: `${Math.max(4, progress * 100)}%` }}
            />
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-brand-ink">
            Scroll
            <ArrowDown className="h-3.5 w-3.5 text-brand-blue" />
          </span>
        </div>
      </div>
      </section>
    </div>
  );
}
