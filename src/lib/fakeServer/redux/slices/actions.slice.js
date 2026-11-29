import { createEntityAdapter, createSlice } from "@reduxjs/toolkit";

export const actionsAdapter = createEntityAdapter()

export const actionsSlice = createSlice({
  name: 'actions',
  initialState: actionsAdapter.getInitialState(),
  reducers: {
    actionRegistered: actionsAdapter.addOne,
    actionDeleted: actionsAdapter.removeOne
  }
})

export const actionsSliceActions = actionsSlice.actions

export const {
  selectAll: selectAllActions,
  selectById: selectActionById,
  selectByIds: selectActionsByIds,
} = actionsAdapter.getSelectors(state => state.actions)

export default actionsSlice.reducer