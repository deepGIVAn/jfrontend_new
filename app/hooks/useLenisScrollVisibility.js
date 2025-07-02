import { useCallback, useMemo } from 'react';
import { useLenis } from '../components/LenisProvider';
import { useScrollVisibility, useMultipleScrollVisibility } from './useScrollVisibility';

/**
 * Hook that combines Lenis scrolling with visibility detection
 * @param {string} elementId - ID of the element to observe and scroll to
 * @param {Object} scrollOptions - Options for Lenis scroll (offset, duration, etc.)
 * @param {Object} observerOptions - Options for Intersection Observer
 * @returns {Object} - { isVisible, scrollToElement, elementRef }
 */
export function useLenisScrollVisibility(elementId, scrollOptions = {}, observerOptions = {}) {
  const lenis = useLenis();

  const defaultScrollOptions = useMemo(() => ({
    offset: -110,
    duration: 4.5,
    ...scrollOptions
  }), [scrollOptions]);

  const scrollToElement = useCallback((target = elementId) => {
    const element = document.getElementById(target);
    if (element && lenis?.current) {
      lenis.current.scrollTo(element, defaultScrollOptions);
    }
  }, [elementId, lenis, defaultScrollOptions]);

  const handleVisible = useCallback(() => {
    // You can add custom actions here when element becomes visible
    console.log(`Element ${elementId} is now visible`);
  }, [elementId]);

  const handleHidden = useCallback(() => {
    // You can add custom actions here when element becomes hidden
    console.log(`Element ${elementId} is now hidden`);
  }, [elementId]);

  const { isVisible, elementRef } = useScrollVisibility(
    elementId,
    observerOptions,
    handleVisible,
    handleHidden
  );

  return {
    isVisible,
    scrollToElement,
    elementRef
  };
}

/**
 * Hook for managing multiple elements with Lenis scroll and visibility detection
 * @param {Array} elementIds - Array of element IDs to observe
 * @param {Object} scrollOptions - Default scroll options for Lenis
 * @param {Object} observerOptions - Options for Intersection Observer
 * @param {function} onVisibilityChange - Custom callback for visibility changes
 * @returns {Object} - { visibilityMap, scrollToElement, performAction }
 */
export function useMultipleLenisScrollVisibility(
  elementIds = [],
  scrollOptions = {},
  observerOptions = {},
  onVisibilityChange = null
) {
  const lenis = useLenis();

  const defaultScrollOptions = useMemo(() => ({
    offset: -110,
    duration: 4.5,
    ...scrollOptions
  }), [scrollOptions]);

  const scrollToElement = useCallback((target) => {
    const element = document.getElementById(target);
    if (element && lenis?.current) {
      lenis.current.scrollTo(element, defaultScrollOptions);
    }
  }, [lenis, defaultScrollOptions]);

  const handleVisibilityChange = useCallback((elementId, isVisible, entry) => {
    console.log(`Element ${elementId} visibility changed: ${isVisible}`);
    
    // Call custom callback if provided
    if (onVisibilityChange) {
      onVisibilityChange(elementId, isVisible, entry);
    }
  }, [onVisibilityChange]);

  const { visibilityMap } = useMultipleScrollVisibility(
    elementIds,
    observerOptions,
    handleVisibilityChange
  );

  /**
   * Perform custom actions based on element visibility
   * @param {string} elementId - The element ID
   * @param {function} action - The action to perform
   */
  const performAction = useCallback((elementId, action) => {
    if (visibilityMap[elementId] && typeof action === 'function') {
      action(elementId);
    }
  }, [visibilityMap]);

  return {
    visibilityMap,
    scrollToElement,
    performAction
  };
}

/**
 * Simple hook for triggering actions when specific elements come into view
 * @param {Object} config - Configuration object with element IDs and their actions
 * Example: { 'section1': () => console.log('Section 1 visible'), 'section2': () => doSomething() }
 * @param {Object} options - Observer options
 */
export function useScrollActions(config = {}, options = {}) {
  const elementIds = useMemo(() => Object.keys(config), [config]);
  
  const handleVisibilityChange = useCallback((elementId, isVisible, entry) => {
    if (isVisible && config[elementId] && typeof config[elementId] === 'function') {
      config[elementId](elementId, entry);
    }
  }, [config]);

  const { visibilityMap } = useMultipleScrollVisibility(
    elementIds,
    options,
    handleVisibilityChange
  );

  return { visibilityMap };
}
