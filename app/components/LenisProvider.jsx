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
      });

      lenisRef.current = lenis;
      setIsReady(true);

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

    // Enhanced resize handler with debouncing
    let resizeTimeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        if (lenisRef.current) {
          lenisRef.current.resize();
        }
      }, 100);
    };

    // MutationObserver to detect DOM changes (like when blog list changes)
    const observer = new MutationObserver((mutations) => {
      let shouldResize = false;
      
      mutations.forEach((mutation) => {
        // Check if nodes were added/removed or if style attributes changed
        if (mutation.type === 'childList' || 
            (mutation.type === 'attributes' && mutation.attributeName === 'style')) {
          shouldResize = true;
        }
      });

      if (shouldResize && lenisRef.current) {
        // Small delay to ensure DOM has settled
        setTimeout(() => {
          if (lenisRef.current) {
            lenisRef.current.resize();
          }
        }, 50);
      }
    });

    // Start observing the document body for changes
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['style', 'class']
    });

    window.addEventListener('resize', handleResize);

    return () => {
      clearTimeout(resizeTimeout);
      observer.disconnect();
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