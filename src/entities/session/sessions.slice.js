import { createEntityAdapter, createSelector, createSlice } from "@reduxjs/toolkit";
import { loginThunk, logoutThunk } from "./sessions.thunks";

const sessionsAdapter = createEntityAdapter({
  selectId: (session) => session.token
})

const sessionsSlice = createSlice({
  name: "sessions",
  initialState: sessionsAdapter.getInitialState(),
  reducers: {
    loggedOut: sessionsAdapter.removeOne
  },
  extraReducers: builder =>
    builder
      .addCase(logoutThunk.fulfilled, sessionsAdapter.removeOne)
      .addAsyncThunk(loginThunk, {
        fulfilled(state, { payload }) {
          return {
            ...state,
            entities: {
              ...state.entities,
              [payload.token]: {
                token: payload.token,
                userId: payload.user.id
              }
            }
          }
        }
      })
})

export const sessionsReducer = sessionsSlice.reducer
export const {
  selectAll: selectAllSessions,
  selectById: selectSessionByToken,
  selectTotal: selectTotalSessions
} = sessionsAdapter.getSelectors(state => state.sessions)
export const selectSessionsByUserId = createSelector(
  [
    selectAllSessions,
    (_, userId) => userId
  ],
  (sessions, userId) => sessions.filter(s => s.userId === userId)
)