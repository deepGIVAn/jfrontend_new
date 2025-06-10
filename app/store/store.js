import { configureStore } from '@reduxjs/toolkit';
import userReducer from './slices/userSlice.js';
import authUserReducer from './slices/authUserSlice.js';
import {
  safeGetSessionItem,
  safeSetSessionItem,
  safeGetStorageItem,
  safeSetStorageItem
} from '../utils/client-storage.js';
import { DEV } from '../env.js';

const getPreloadedState = () => {
	if (typeof window === 'undefined') {
		return {
			user: {},
			authUser: {},
		}
	}

	return {
		user: safeGetSessionItem('user') || {},
		authUser: safeGetStorageItem('authUser') || {},
	}
}

export const store = configureStore({
	reducer: {
		user: userReducer,
		authUser: authUserReducer,
	},
	preloadedState: getPreloadedState(),
	devTools: DEV,
});

if (typeof window !== 'undefined') {
	store.subscribe(() => {
		const state = store.getState();

		// Session storage for regular user data
		safeSetSessionItem('user', state.user);

		// Local storage for authentication data (persists across sessions)
		safeSetStorageItem('authUser', state.authUser);
	})
}