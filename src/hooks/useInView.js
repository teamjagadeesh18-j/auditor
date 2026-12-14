import { useEffect, useRef, useState } from 'react';

function shouldShowImmediately() {
  if (typeof window === 'undefined') return true;
  if (typeof window.IntersectionObserver === 'undefined') return true;
  if (
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches === true
  ) {
    return true;
  }
  return false;
}

export function useInView({
  threshold = 0.1,
  rootMargin = '0px 0px -40px 0px',
  triggerOnce = true,
} = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(shouldShowImmediately);

  useEffect(() => {
    if (isVisible && triggerOnce) return undefined;

    const element = ref.current;
    if (!element || shouldShowImmediately()) return undefined;

    // Lower threshold automatically for tall elements so mobile viewports always trigger
    const viewportHeight = window.innerHeight || 800;
    const rect = element.getBoundingClientRect();
    const effectiveThreshold =
      rect.height > viewportHeight * 0.8 ? Math.min(threshold, 0.02) : threshold;

    const observer = new window.IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (triggerOnce) {
              observer.disconnect();
            }
            break;
          } else if (!triggerOnce) {
            setIsVisible(false);
          }
        }
      },
      {
        threshold: effectiveThreshold,
        rootMargin,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [isVisible, rootMargin, threshold, triggerOnce]);

  return { ref, isVisible };
}
