import { redirect } from "react-router";
import { appStore, appStoreReady } from "../../../app/store";
import { fetchMe } from "../../../entities/session/sessions.thunks";
import { paths } from "../../../app/paths";

export async function authMiddleware() {
  try {
    await appStoreReady
    await appStore.dispatch(fetchMe()).unwrap()
  } catch (err) {
    if (err.status === 401)
      return redirect(paths.home)

    throw err
  }
}