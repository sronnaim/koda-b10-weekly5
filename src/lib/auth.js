import { createAsyncThunk } from "@reduxjs/toolkit";
import { AppError } from "./error";
import { selectSessionByToken } from "../entities/session/sessions.slice";
import { selectSessionToken } from "../entities/session/session.slice";
import { selectUserById } from "../entities/users/users.slice";

export function createAuthedThunk(type, handler) {
  return createAsyncThunk(type, async (payload, thunkApi) => {
    try {
      const token = selectSessionToken(thunkApi.getState())
      const { user } = authenticate(thunkApi.getState(), token)
      return await handler({ payload, user, token }, thunkApi)
    } catch (err) {
      if (err instanceof AppError) {
        return thunkApi.rejectWithValue({ status: err.status, statusText: err.statusText })
      }

      return thunkApi.rejectWithValue(err)
    }
  })
}

function authenticate(state, token) {
  const session = selectSessionByToken(state, token)
  if (!session)
    throw new AppError(401, "Unauthenticated")

  const user = selectUserById(state, session.userId)
  if (!user)
    throw new AppError(401, "Unauthenticated")

  return { session, user }
}