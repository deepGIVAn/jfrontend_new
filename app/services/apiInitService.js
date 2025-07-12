import { API_URL } from "../env.js";

let apiInitialized = false;
let apiHealthData = null;
let initializationPromise = null;

export async function initializeAPI() {
  // If already initialized, return cached data
  if (apiInitialized) {
    return apiHealthData;
  }

  // If initialization is in progress, return the same promise
  if (initializationPromise) {
    return initializationPromise;
  }

  // Start initialization
  initializationPromise = performAPIInitialization();
  
  try {
    const result = await initializationPromise;
    return result;
  } finally {
    initializationPromise = null;
  }
}

async function performAPIInitialization() {
  try {
    console.log('Initializing API connection to:', API_URL);
    
    // Make a health check or basic API call to verify connection
    const response = await fetch(`${API_URL}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (response.ok) {
      apiHealthData = await response.json();
      apiInitialized = true;
    //   console.log('API initialized successfully:', apiHealthData);
    } else {
      // If health endpoint doesn't exist, just mark as initialized
      apiHealthData = { status: 'connected', timestamp: new Date().toISOString() };
      apiInitialized = true;
      console.log('API connection established');
    }
    
    return apiHealthData;
  } catch (error) {
    console.error('Failed to initialize API:', error);
    // Don't throw - allow app to continue even if API is down
    apiHealthData = { status: 'error', error: error.message };
    apiInitialized = true; // Mark as initialized to prevent retries
    return apiHealthData;
  }
}

export function getAPIStatus() {
  return {
    initialized: apiInitialized,
    data: apiHealthData
  };
}

export function resetAPIInitialization() {
  apiInitialized = false;
  apiHealthData = null;
  initializationPromise = null;
}
