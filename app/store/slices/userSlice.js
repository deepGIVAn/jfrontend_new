import { createSlice } from '@reduxjs/toolkit';

const initialState = {
	userId:null,
	sessionId:null,
	name:null,
	email:null,
	language:null,
	formsubmitted: false,
}

const userSlice = createSlice({
	name: 'user',
	initialState: initialState,
	reducers: {
		setUser: (state, action) => {
			if (!state) {
				console.warn('User state was null/undefined, initializing');
				state = { ...initialState };
			}
			if (action.payload) {
				state.userId = action.payload.userId ?? state.userId;
				state.sessionId = action.payload.sessionId ?? state.sessionId;
				state.name = action.payload.name ?? state.name;
				state.email = action.payload.email ?? state.email;
				state.language = action.payload.language ?? state.language;
				state.formsubmitted = action.payload.formsubmitted ?? state.formsubmitted;
			}
		},
		clearUser: (state) => {
			state.userId = null;
			state.sessionId = null;
			state.name = null;
			state.email = null;
			state.language = null;
			state.formsubmitted = false;
		},
	}
});

export const { setUser, clearUser } = userSlice.actions;
export default userSlice.reducer;