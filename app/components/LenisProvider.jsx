import { createContext, useContext, useEffect, useRef, useState } from "react";
import Lenis from '@studio-freight/lenis'
import { useLocation } from "@remix-run/react";

const LenisContext = createContext(null);

export function useLenis() {
  return useContext(LenisContext);
}

// Helper function to ensure Lenis is properly restarted
export function restartLenis(lenisInstance) {
  if (!lenisInstance?.current) return;

  // Force a recalculation of the scroll dimensions
  lenisInstance.current.resize();

  // Ensure Lenis is running
  if (!lenisInstance.current.isScrolling) {
    lenisInstance.current.start();
  }
}

export default function LenisProvider({ children }) {
  const lenisRef = useRef(null);
  const rafRef = useRef(null);
  const [isReady, setIsReady] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const initLenis = () => {
      if (lenisRef.current) return;

      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        smoothTouch: true,
        touchMultiplier: 2,
        infinite: false,
        // Add these properties to fix scrolling issues
        // wheelMultiplier: 1,
        // normalizeWheel: true,
        // lerp: 0.1,
      });

      lenisRef.current = lenis;
      setIsReady(true);

      // Add scroll limit detection and reset
      lenis.on('scroll', ({ scroll, limit }) => {
        // If we're very close to the bottom but not quite there, push to the bottom
        if (scroll > 0 && limit - scroll < 5 && limit - scroll > 0) {
          lenis.scrollTo(limit);
        }
      });

      const raf = (time) => {
        lenis.raf(time);
        rafRef.current = requestAnimationFrame(raf);
      }

      rafRef.current = requestAnimationFrame(raf);
    }

    if (document.readyState === 'complete') {
      initLenis();
    } else {
      window.addEventListener('load', initLenis);
    }

    // Add a resize event listener to recalculate heights
    const handleResize = () => {
      if (lenisRef.current) {
        lenisRef.current.resize();
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      window.removeEventListener('load', initLenis);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Reset scroll position when route changes
  useEffect(() => {
    if (lenisRef.current) {
      // Scroll to top immediately when location changes
      lenisRef.current.scrollTo(0, { immediate: true });
    }
  }, [location.pathname]);

  useEffect(() => {
    if (!isReady || !lenisRef.current) return;
    lenisRef.current.scrollTo(0, { immediate: true });
  }, [isReady]);

  return <LenisContext.Provider value={lenisRef}>{children}</LenisContext.Provider>;
}