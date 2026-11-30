import { updatePasswordThunk, updateProfileThunk } from "../../app/redux/slices/session.slice";
import { appStore } from "../../app/redux/store";

/**
 * @param {string} token 
 * @param {import("../users/schema/users.schema").UpdateProfile} update 
 */
export async function updateProfile(update) {
  return await appStore.dispatch(updateProfileThunk(update)).unwrap()
}

export async function updatePassword(currentPassword, newPassword) {
  return await appStore.dispatch(updatePasswordThunk({
    currentPassword,
    newPassword
  })).unwrap()
}