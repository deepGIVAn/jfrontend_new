import { useEffect, useRef, useState } from 'react';

/**
 * Custom hook to detect when an element with specific ID comes into view
 * @param {string} elementId - The ID of the element to observe
 * @param {Object} options - Intersection Observer options
 * @param {function} onVisible - Callback function when element becomes visible
 * @param {function} onHidden - Callback function when element becomes hidden
 * @returns {Object} - { isVisible, elementRef }
 */
export function useScrollVisibility(elementId, options = {}, onVisible = null, onHidden = null) {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef(null);
  const observerRef = useRef(null);

  useEffect(() => {
    const defaultOptions = {
      root: null, // viewport
      rootMargin: '0px',
      threshold: 0.1, // trigger when 10% of element is visible
      ...options
    };

    // Get element by ID if provided, otherwise use ref
    const element = elementId ? document.getElementById(elementId) : elementRef.current;
    
    if (!element) return;

    observerRef.current = new IntersectionObserver(
      ([entry]) => {
        const wasVisible = isVisible;
        const nowVisible = entry.isIntersecting;
        
        setIsVisible(nowVisible);

        // Trigger callbacks
        if (nowVisible && !wasVisible && onVisible) {
          onVisible(entry);
        } else if (!nowVisible && wasVisible && onHidden) {
          onHidden(entry);
        }
      },
      defaultOptions
    );

    observerRef.current.observe(element);

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [elementId, onVisible, onHidden, isVisible, options]);

  return { isVisible, elementRef };
}

/**
 * Hook for multiple elements visibility detection
 * @param {Array} elementIds - Array of element IDs to observe
 * @param {Object} options - Intersection Observer options
 * @param {function} onVisibilityChange - Callback with (elementId, isVisible, entry)
 * @returns {Object} - { visibilityMap }
 */
export function useMultipleScrollVisibility(elementIds = [], options = {}, onVisibilityChange = null) {
  const [visibilityMap, setVisibilityMap] = useState({});
  const observersRef = useRef({});

  // Callers usually pass a fresh array / object / function on every render. Observers are
  // only rebuilt when the ids or option values really change; otherwise each render would
  // recreate them and their first callback would trigger yet another render.
  const idsKey = elementIds.join('|');
  const optionsKey = JSON.stringify(options);
  const callbackRef = useRef(onVisibilityChange);
  callbackRef.current = onVisibilityChange;

  useEffect(() => {
    const defaultOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1,
      ...JSON.parse(optionsKey)
    };

    // Clean up existing observers
    Object.values(observersRef.current).forEach(observer => observer?.disconnect());
    observersRef.current = {};

    (idsKey ? idsKey.split('|') : []).forEach(elementId => {
      const element = document.getElementById(elementId);
      if (!element) return;

      observersRef.current[elementId] = new IntersectionObserver(
        ([entry]) => {
          const isVisible = entry.isIntersecting;
          
          setVisibilityMap(prev => (
            prev[elementId] === isVisible ? prev : { ...prev, [elementId]: isVisible }
          ));

          if (callbackRef.current) {
            callbackRef.current(elementId, isVisible, entry);
          }
        },
        defaultOptions
      );

      observersRef.current[elementId].observe(element);
    });

    return () => {
      Object.values(observersRef.current).forEach(observer => observer?.disconnect());
    };
  }, [idsKey, optionsKey]);

  return { visibilityMap };
}
