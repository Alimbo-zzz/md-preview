import { createSlice } from '@reduxjs/toolkit'


const { actions, reducer } = createSlice({
	name: 'base',
	initialState: {
		pages: []
	},
	reducers: {
		SET_PAGES: (state, { payload }) => { state.pages = payload },
	},
})


export const { SET_PAGES } = actions;
export default reducer;
