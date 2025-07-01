import { configureStore } from '@reduxjs/toolkit';
import userReducer from './slices/userSlice.js';
import authUserReducer from './slices/authUserSlice.js';
import helperReducer from './slices/helperSlice.js';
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
			helper: {},
		}
	}

	return {
		user: safeGetSessionItem('user') || {},
		authUser: safeGetStorageItem('authUser') || {},
		helper: safeGetSessionItem('helper') || {},
	}
}

export const store = configureStore({
	reducer: {
		user: userReducer,
		authUser: authUserReducer,
		helper: helperReducer,
	},
	preloadedState: getPreloadedState(),
	devTools: DEV,
});

if (typeof window !== 'undefined') {
	store.subscribe(() => {
		const state = store.getState();

		// Session storage for regular user data
		safeSetSessionItem('user', state.user);

		// Session storage for helper data (return paths, etc.)
		safeSetSessionItem('helper', state.helper);

		// Local storage for authentication data (persists across sessions)
		safeSetStorageItem('authUser', state.authUser);
	})
}