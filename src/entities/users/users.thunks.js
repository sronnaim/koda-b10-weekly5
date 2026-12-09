import { createAuthedThunk } from "../../lib/auth";
import { selectUserByEmail, selectUserByNIK } from "./users.slice";

export const updateProfileThunk = createAuthedThunk(
  "me/update",
  async ({ payload, user }, { rejectWithValue, getState }) => {
    const errors = []
    const dupe = selectUserByEmail(getState(), payload.email ?? "")
    if (dupe && dupe.id !== user.id)
      errors.push({ status: 409, statusText: "Email already used" })

    const dupeNik = selectUserByNIK(getState(), payload.nik ?? "")
    if (dupeNik && dupeNik.id !== user.id)
      errors.push({ status: 409, statusText: "NIK already used" })

    if (errors.length > 0)
      return rejectWithValue(errors)

    return { ...user, ...payload }
  }
)

export const updatePasswordThunk = createAuthedThunk(
  "me/update/password",
  async ({ payload, user }, { rejectWithValue, dispatch }) => {
    try {
      if (user.password !== payload.currentPassword)
        return rejectWithValue({ status: 403, statusText: "Password does not match" })

      await dispatch(updateProfileThunk({ password: payload.newPassword })).unwrap()
    } catch (err) {
      return rejectWithValue(err)
    }
  }
)