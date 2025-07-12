import { useEffect, useState } from 'react';
import { initializeAPI, getAPIStatus } from '../services/apiInitService';

export function useAPIInitialization() {
  const [isInitializing, setIsInitializing] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const performInitialization = async () => {
      // Check if already initialized
      const status = getAPIStatus();
      if (status.initialized) {
        setIsInitialized(true);
        return;
      }

      setIsInitializing(true);
      setError(null);

      try {
        await initializeAPI();
        setIsInitialized(true);
      } catch (err) {
        setError(err);
        console.error('API initialization failed:', err);
      } finally {
        setIsInitializing(false);
      }
    };

    performInitialization();
  }, []);

  return {
    isInitializing,
    isInitialized,
    error
  };
}
