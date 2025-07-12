import { useAPIInitialization } from '../hooks/useAPIInitialization';

export default function APIInitializer({ children }) {
  const { isInitializing, error } = useAPIInitialization();
  
  console.log('APIInitializer mounted, checking initialization status...');

  // You can customize this loading behavior as needed
  if (isInitializing) {
    console.log('API is initializing, showing loading state...');
  }

  // Even if there's an error, we continue to render the app
  // The error is logged and can be handled by individual API calls
  if (error) {
    console.warn('API initialization had issues, but continuing with app load');
  }

  // Always render children once initialization attempt is complete
  return children;
}
