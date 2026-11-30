import { loginThunk, logoutThunk } from "../../app/redux/slices/session.slice"
import { appStore } from "../../app/redux/store"
import { requireUser as verify } from "../../lib/fakeServer/sessions/sessions.service"

/**
 * 
 * @param {string} email 
 * @param {string} password 
 */
export async function login(email, password) {
  return await appStore.dispatch(loginThunk({ email, password })).unwrap()
}

export async function logout(token) {
  await appStore.dispatch(logoutThunk({ token })).unwrap()
}

export async function verifyToken(token) {
  return await verify(token)
}
