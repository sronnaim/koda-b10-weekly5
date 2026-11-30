import { redirect } from "react-router";
import { appReady } from "./redux/ready";
import { paths } from "./paths";
import { appStore } from "./redux/store";
import { syncSessionThunk } from "./redux/slices/session.slice";

export async function authMiddleware() {
  try {
    await appReady
    await appStore.dispatch(syncSessionThunk()).unwrap()
  } catch (err) {
    if (err.status === 401)
      throw redirect(paths.login)

    throw err
  }
}