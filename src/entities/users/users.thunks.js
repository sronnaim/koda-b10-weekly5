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