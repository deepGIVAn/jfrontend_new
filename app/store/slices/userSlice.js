import { createSlice } from '@reduxjs/toolkit';

const initialState = {
	userId:null,
	sessionId:null,
	name:null,
	email:null,
	language:null,
	keynoteFormsubmitted: false,
	masterclassFormsubmitted: false,
	advisoryFormsubmitted: false,
	coachingFormsubmitted: false,
	allFormsubmitted: false,
	// formsubmitted: false,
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
				state.keynoteFormsubmitted = action.payload.keynoteFormsubmitted ?? state.keynoteFormsubmitted;
				state.masterclassFormsubmitted = action.payload.masterclassFormsubmitted ?? state.masterclassFormsubmitted;
				state.advisoryFormsubmitted = action.payload.advisoryFormsubmitted ?? state.advisoryFormsubmitted;
				state.coachingFormsubmitted = action.payload.coachingFormsubmitted ?? state.coachingFormsubmitted;
			}
		},
		clearUser: (state) => {
			state.userId = null;
			state.sessionId = null;
			state.name = null;
			state.email = null;
			state.language = null;
			state.keynoteFormsubmitted = false;
			state.masterclassFormsubmitted = false;
			state.advisoryFormsubmitted = false;
			state.coachingFormsubmitted = false;
		},
	}
});

export const { setUser, clearUser } = userSlice.actions;
export default userSlice.reducer;