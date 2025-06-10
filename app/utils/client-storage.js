export const safeGetSessionItem = (key) => {
  if (typeof window === 'undefined' || !window.sessionStorage) return null;

  try {
    const item = window.sessionStorage.getItem(key);
    if (item === null || item === undefined) return null;
    
    return JSON.parse(item);
  } catch (error) {
    console.error(`Error reading sessionStorage key "${key}":`, error);
    return null;
  }
};

export const safeSetSessionItem = (key, value) => {
  if (typeof window === 'undefined' || !window.sessionStorage) return false;

  try {
    const serializedValue = JSON.stringify(value);

    if (serializedValue.length > 5000000) {
      console.warn(`Value for key "${key}" is too large for sessionStorage`);
      return false;
    }

    window.sessionStorage.setItem(key, serializedValue);
    return true;
  } catch (error) {
    console.error(`Error setting sessionStorage key "${key}":`, error);

    if (error instanceof TypeError && error.message.includes('circular')) {
      console.error('Object contains circular references');
    } else if (error.name === 'QuotaExceededError') {
      console.error('sessionStorage quota exceeded');
    }

    return false;
  }
};

export const safeGetStorageItem = (key) => {
  // Early return for server-side rendering
  if (typeof window === 'undefined' || !window.localStorage) return null;
  
  try {
    const item = window.localStorage.getItem(key);
    if (item === null || item === undefined) return null;
    
    return JSON.parse(item);
  } catch (error) {
    console.error(`Error reading localStorage key "${key}":`, error);
    return null;
  }
};

export const safeSetStorageItem = (key, value) => {
  // Early return for server-side rendering
  if (typeof window === 'undefined' || !window.localStorage) return false;
  
  try {
    // Check if the value is serializable
    const serializedValue = JSON.stringify(value);
    
    // Check localStorage quota (approximately)
    if (serializedValue.length > 5000000) { // 5MB roughly
      console.warn(`Value for key "${key}" is too large for localStorage`);
      return false;
    }
    
    window.localStorage.setItem(key, serializedValue);
    return true;
  } catch (error) {
    console.error(`Error setting localStorage key "${key}":`, error);
    
    // Handle specific errors
    if (error instanceof TypeError && error.message.includes('circular')) {
      console.error('Object contains circular references');
    } else if (error.name === 'QuotaExceededError') {
      console.error('LocalStorage quota exceeded');
    }
    
    return false;
  }
};
