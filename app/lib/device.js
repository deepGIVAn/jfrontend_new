import { useEffect, useState } from 'react';

export default function useDeviceType() {
  const [isMobile, setIsMobile] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    // Only run this code on the client side
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(max-width: 767px)');
      const mediaQueryD = window.matchMedia('(min-width: 1024px)');
      setIsMobile(mediaQuery.matches);
      setIsDesktop(mediaQueryD.matches);
      
      const handleMediaChange = (e) => {
        setIsMobile(e.matches);
      };

      const handleMediaChangeD = (e) => {
        setIsDesktop(e.matches);
      };

      // Safari requires `addListener` for backward compatibility
      if (mediaQuery.addEventListener) {
        mediaQuery.addEventListener('change', handleMediaChange);
        mediaQueryD.addEventListener('change', handleMediaChangeD);
      } else {
        mediaQuery.addListener(handleMediaChange);
        mediaQueryD.addListener(handleMediaChangeD);
      }

      return () => {
        if (mediaQuery.removeEventListener) {
          mediaQuery.removeEventListener('change', handleMediaChange);
        } else {
          mediaQuery.removeListener(handleMediaChange);
        }
        if (mediaQueryD.removeEventListener) {
          mediaQueryD.removeEventListener('change', handleMediaChangeD);
        } else {
          mediaQueryD.removeListener(handleMediaChangeD);
        }
      };
    }
  }, []);

  return { isMobile, isDesktop };
}