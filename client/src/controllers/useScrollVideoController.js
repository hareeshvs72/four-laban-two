import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Zero-delay scroll-scrubbed video controller for HomeHeroSection.
 *
 * Tracks normalized scroll progress across a CSS-sticky scroll container using
 * GSAP ScrollTrigger (without `pin: true`, avoiding DOM reparenting conflicts
 * with React Router unmounts) and a requestAnimationFrame loop to synchronize
 * `video.currentTime` smoothly without blocking the main thread. When the
 * video asset is not yet placed in `public/videos/`, `hasVideo` remains false
 * so the view cleanly renders its layered poster/visual fallback sequence.
 */
export function useScrollVideoController({
  sectionRef,
  videoRef,
  videoSrc = '/videos/four-laban-scroll.mp4',
  scrubDistance = 'bottom bottom',
} = {}) {
  const [progress, setProgress] = useState(0);
  const [hasVideo, setHasVideo] = useState(false);
  const [videoChecked, setVideoChecked] = useState(false);
  const [activeStage, setActiveStage] = useState(0);

  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const rafIdRef = useRef(null);
  const activeStageRef = useRef(0);
  const hasVideoRef = useRef(false);

  // Keep latest video readiness available inside the rAF loop without rebuilding ScrollTrigger
  useEffect(() => {
    hasVideoRef.current = hasVideo;
  }, [hasVideo]);

  // Probe whether the HTML5 scroll video is present and ready for seeking
  useEffect(() => {
    const videoEl = videoRef?.current;
    if (!videoEl) {
      setVideoChecked(true);
      return undefined;
    }

    let cancelled = false;

    const handleLoaded = () => {
      if (cancelled) return;
      videoEl.pause();
      setHasVideo(true);
      setVideoChecked(true);
    };

    const handleError = () => {
      if (cancelled) return;
      setHasVideo(false);
      setVideoChecked(true);
    };

    videoEl.addEventListener('loadeddata', handleLoaded);
    videoEl.addEventListener('error', handleError);

    if (videoEl.getAttribute('src') !== videoSrc) {
      videoEl.setAttribute('src', videoSrc);
    }
    videoEl.load();

    if (videoEl.readyState >= 2) {
      handleLoaded();
    }

    return () => {
      cancelled = true;
      videoEl.removeEventListener('loadeddata', handleLoaded);
      videoEl.removeEventListener('error', handleError);
    };
  }, [videoRef, videoSrc]);

  // Track scroll progress across the outer sticky wrapper with GSAP ScrollTrigger
  useLayoutEffect(() => {
    const sectionEl = sectionRef?.current;
    if (!sectionEl) return undefined;

    targetProgressRef.current = 0;
    smoothProgressRef.current = 0;
    activeStageRef.current = 0;
    setProgress(0);
    setActiveStage(0);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top top',
        end: scrubDistance,
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          targetProgressRef.current = self.progress;
          if (prefersReducedMotion) {
            smoothProgressRef.current = self.progress;
            setProgress(self.progress);
          }
        },
      });
    }, sectionEl);

    const syncFrame = () => {
      const target = targetProgressRef.current;
      const current = smoothProgressRef.current;

      // Light exponential damping delivers smooth zero-delay scrubbing
      const nextProgress = prefersReducedMotion
        ? target
        : Math.abs(target - current) < 0.0008
          ? target
          : current + (target - current) * 0.16;

      smoothProgressRef.current = nextProgress;

      // Seek HTML5 video only when decoded metadata is ready and not mid-seek
      const videoEl = videoRef?.current;
      if (
        hasVideoRef.current &&
        videoEl &&
        videoEl.readyState >= 2 &&
        Number.isFinite(videoEl.duration) &&
        videoEl.duration > 0
      ) {
        const nextTime = nextProgress * Math.max(videoEl.duration - 0.04, 0.01);
        if (Math.abs(videoEl.currentTime - nextTime) > 0.01 && !videoEl.seeking) {
          videoEl.currentTime = nextTime;
        }
      }

      // Map scroll progress strictly into the four 25% callout segments
      const nextStage =
        nextProgress < 0.25
          ? 0
          : nextProgress < 0.5
            ? 1
            : nextProgress < 0.75
              ? 2
              : 3;

      if (nextStage !== activeStageRef.current) {
        activeStageRef.current = nextStage;
        setActiveStage(nextStage);
      }

      setProgress((prev) =>
        Math.abs(prev - nextProgress) > 0.0012 ? nextProgress : prev
      );

      rafIdRef.current = window.requestAnimationFrame(syncFrame);
    };

    rafIdRef.current = window.requestAnimationFrame(syncFrame);

    return () => {
      if (rafIdRef.current) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      ctx.revert();
    };
  }, [sectionRef, videoRef, scrubDistance]);

  return {
    progress,
    activeStage,
    hasVideo,
    videoChecked,
  };
}
