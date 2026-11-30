import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { authenticate, updatePassword, updateProfileWithToken } from "../../../lib/fakeServer/users/users.service";
import { logout } from "../../../lib/fakeServer/sessions/sessions.service";
import { verifyToken } from "../../../features/session/session.api";

export const loginThunk = createAsyncThunk(
  'session/login',
  async (payload, { rejectWithValue }) => {
    try {
      return await authenticate(payload.email, payload.password)
    } catch (err) {
      return rejectWithValue({ status: err.status ?? 500, message: err.message })
    }
  }
)

export const logoutThunk = createAsyncThunk(
  'session/logout',
  async (payload, { rejectWithValue }) => {
    try {
      await logout(payload.token)
    } catch (err) {
      return rejectWithValue({ status: err.status ?? 500, message: err.message })
    }
  }
)

export const syncSessionThunk = createAsyncThunk(
  'session/sync',
  async (_, { getState, rejectWithValue }) => {
    try {
      const token = selectToken(getState())
      if (!token) throw { status: 401, message: 'No session' }

      return await verifyToken(token)
    } catch (err) {
      return rejectWithValue({ status: err.status ?? 500, message: err.message })
    }
  }
)

export const updateProfileThunk = createAsyncThunk(
  'session/updateProfile',
  async (update, { getState, rejectWithValue }) => {
    try {
      return await updateProfileWithToken(selectToken(getState()), update)
    } catch (err) {
      return rejectWithValue({ status: err.status ?? 500, message: err.message })
    }
  }
)

export const updatePasswordThunk = createAsyncThunk(
  'session/updatePassword',
  async (update, { getState, rejectWithValue }) => {
    try {
      return await updatePassword(selectToken(getState()), update.currentPassword, update.newPassword)
    } catch (err) {
      return rejectWithValue({ status: err.status ?? 500, message: err.message })
    }
  }
)

const initialState = {
  user: null,
  token: null,
  status: 'idle',
  error: null
}

export const sessionSlice = createSlice({
  name: 'session',
  initialState,
  reducers: {},
  extraReducers: builder =>
    builder
      .addAsyncThunk(loginThunk, {
        fulfilled(_, { payload }) {
          return {
            ...payload,
            error: null,
            status: 'succeeded'
          }
        },
        pending(state) {
          return {
            ...state,
            error: null,
            status: 'pending'
          }
        },
        rejected(_, { payload }) {
          return {
            ...initialState,
            error: payload,
            status: 'failed',
          }
        }
      })
      .addAsyncThunk(logoutThunk, {
        fulfilled() {
          return {
            ...initialState,
            status: 'succeeded'
          }
        },
        pending(state) {
          return {
            ...state,
            error: null,
            status: 'pending'
          }
        },
        rejected(_, { payload }) {
          return {
            ...initialState,
            error: payload,
            status: 'failed',
          }
        }
      })
      .addAsyncThunk(syncSessionThunk, {
        fulfilled(state, { payload }) {
          return {
            ...state,
            user: payload,
          }
        },
        rejected(state, { payload }) {
          if (payload.status === 401)
            return {
              ...initialState,
              error: payload,
              status: 'failed'
            }

          return {
            ...state,
            error: payload,
            status: 'failed'
          }
        }
      })
      .addAsyncThunk(updateProfileThunk, {
        fulfilled(state, { payload }) {
          return {
            ...state,
            user: payload
          }
        }
      })
      .addAsyncThunk(updatePasswordThunk, {
        rejected(state, { payload }) {
          if (payload.status === 401)
            return {
              ...initialState,
              error: payload,
              status: 'failed'
            }

          return {
            ...state,
            error: payload,
            status: 'failed'
          }
        }
      })
  ,
  selectors: {
    selectUser(state) {
      return state.user
    },
    selectToken(state) {
      return state.token
    }
  }
})

export const { selectToken, selectUser } = sessionSlice.selectors
export default sessionSlice.reducer