import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { authenticate } from "../../../lib/fakeServer/users/users.service";
import { logout } from "../../../lib/fakeServer/sessions/sessions.service";

export const loginThunk = createAsyncThunk(
  'session/login',
  async (payload, { rejectWithValue }) => {
    try {
      return await authenticate(payload.email, payload.password)
    } catch (err) {
      return rejectWithValue({
        status: err.status,
        message: err.message
      })
    }
  }
)

export const logoutThunk = createAsyncThunk(
  'session/logout',
  async (payload, { rejectWithValue }) => {
    try {
      await logout(payload.token)
    } catch (err) {
      return rejectWithValue({
        status: err.status,
        message: err.message
      })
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
})


export default sessionSlice.reducer