import { createAsyncThunk } from "@reduxjs/toolkit"
import { selectUserByEmail } from "../users/users.slice"
import { v4 } from "uuid"
import { createAuthedThunk } from "../../lib/auth"

export const loginThunk = createAsyncThunk(
  'login',
  (payload, { rejectWithValue, getState }) => {
    const user = selectUserByEmail(getState(), payload.email)
    if (!user)
      return rejectWithValue({ status: 404, statusText: "User could not be found" })

    if (user.password !== payload.password)
      return rejectWithValue({ status: 401, statusText: "Invalid credentials" })

    return {
      token: v4(),
      user,
    }
  }
)

export const logoutThunk = createAuthedThunk(
  "logout",
  ({ token }) => token
)

export const fetchMe = createAuthedThunk(
  "me/fetch",
  ({ user }) => user
)