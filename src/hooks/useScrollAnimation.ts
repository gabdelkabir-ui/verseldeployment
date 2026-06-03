import { useEffect, useRef, useState } from "react";

type AnimationVariant = "fade-up" | "fade-left" | "fade-right" | "scale-in";

interface UseScrollAnimationOptions {
  threshold?: number;
  rootMargin?: string;
  variant?: AnimationVariant;
  delay?: number; // in ms
}

export function useScrollAnimation<T extends HTMLElement = HTMLDivElement>(
  options: UseScrollAnimationOptions = {}
) {
  const {
    threshold = 0.15,
    rootMargin = "0px 0px -50px 0px",
    variant = "fade-up",
    delay = 0,
  } = options;

  const ref = useRef<T>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Check for reduced motion preference
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Small timeout to allow for staggered delays
          setTimeout(() => {
            setIsVisible(true);
          }, delay);
          observer.unobserve(el);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [threshold, rootMargin, delay]);

  const animationClass = isVisible ? `animate-${variant}` : "opacity-0";

  return { ref, isVisible, animationClass };
}