import { createEntityAdapter, createSlice } from "@reduxjs/toolkit";
import { userDeleted } from "../actions";

export const sessionsAdapter = createEntityAdapter({ selectId: s => s.token })
export const sessionsSlice = createSlice({
  name: 'sessions',
  initialState: sessionsAdapter.getInitialState(),
  reducers: {
    sessionAdded: sessionsAdapter.addOne,
    sessionRevoked: sessionsAdapter.removeOne,
    sessionsRevoked: sessionsAdapter.removeMany
  },
  extraReducers: builder =>
    builder
      .addCase(userDeleted, (state, action) => {
        const tokens = selectTokenByUserId(state, action.payload)
        sessionsAdapter.removeMany(tokens)
      })
})

const localSelector = sessionsAdapter.getSelectors()
const selectTokenByUserId = (sliceState, userId) =>
  localSelector.selectAll(sliceState)
    .filter(s => s.userId === userId)
    .map(s => s.token)

export const sessionsActions = sessionsSlice.actions
export const {
  selectAll: selectAllSessions,
  selectById: selectSessionByToken,
  selectByIds: selectSessions,
} = sessionsAdapter.getSelectors(state => state.sessions)

export default sessionsSlice.reducer

export const selectSessionsByUserId = (state, userId) =>
  selectAllSessions(state).filter((s) => s.userId === userId)
