import { createSlice } from '@reduxjs/toolkit';

const initialState = {
	returnPath: null,
	firstLogin: false,
};

const helperSlice = createSlice({
	name: 'helper',
	initialState,
	reducers: {
		setReturnPath: (state, action) => {
			state.returnPath = action.payload;
		},
		clearReturnPath: (state) => {
			state.returnPath = null;
		},
		setFirstLogin: (state, action) => {
			state.firstLogin = action.payload;
		},
		clearFirstLogin: (state) => {
			state.firstLogin = false;
		},
	}
});

export const { setReturnPath, clearReturnPath, setFirstLogin, clearFirstLogin } = helperSlice.actions;
export default helperSlice.reducer;
