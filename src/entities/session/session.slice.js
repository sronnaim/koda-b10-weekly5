import { createSelector, createSlice, isAnyOf, isRejected } from "@reduxjs/toolkit";
import { loginThunk, logoutThunk } from "./sessions.thunks";
import { SessionSchema, UserSessionSchema } from "./session.schema";
import { updateProfileThunk } from "../users/users.thunks";

/**
 * @type {import("./session.schema").Session}
 */
const initialState = {
  token: '',
  user: null
}

export const sessionSlice = createSlice({
  name: 'session',
  initialState,
  reducers: {
    loggedOut: () => initialState
  },
  extraReducers: builder => builder
    .addCase(
      loginThunk.fulfilled,
      (_, { payload }) => {
        return {
          token: payload.token,
          user: SessionSchema.cast(payload, { stripUnknown: true })
        }
      })
    .addCase(
      updateProfileThunk.fulfilled,
      (state, { payload }) => {
        return {
          ...state,
          user: UserSessionSchema.cast(payload, { stripUnknown: true })
        }
      })
    .addMatcher(
      isAnyOf(logoutThunk.fulfilled, logoutThunk.rejected, isUnauthenticated),
      () => initialState
    ),
  selectors: {
    selectSessionToken(state) {
      return state.token
    },
    selectSessionUser(state) {
      return state.user
    },
  }
})

export const {
  selectSessionToken,
  selectSessionUser,
} = sessionSlice.getSelectors(state => state.session)

export const selectSession = createSelector(
  [selectSessionToken, selectSessionUser],
  (token, user) => ({ token, user })
)

export const sessionActions = sessionSlice.actions
export const sessionReducer = sessionSlice.reducer

const isUnauthenticated = (action) => isRejected(action) && action.payload?.status === 401 && loginThunk.rejected.match(action)
