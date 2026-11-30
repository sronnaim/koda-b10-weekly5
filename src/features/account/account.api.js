import { updateProfileThunk } from "../../app/redux/slices/session.slice";
import { appStore } from "../../app/redux/store";

/**
 * 
 * @param {string} token 
 * @param {import("../users/schema/users.schema").UpdateProfile} update 
 */
export async function updateProfile(update) {
  return await appStore.dispatch(updateProfileThunk(update)).unwrap()
}