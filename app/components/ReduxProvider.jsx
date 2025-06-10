import { useEffect, useRef } from 'react';
import { Provider } from 'react-redux';
import { store } from '../store/store';


export default function ReduxProvider({ children }) {
  const storeRef = useRef(store);

  useEffect(() => {
    // Client-side effect (if needed)
  }, []);

  return <Provider store={storeRef.current}>{children}</Provider>;
}