import { fakeReady } from "../redux/ready"
import { selectAllSessions, selectSessionByToken, selectSessionsByUserId, sessionsActions } from "../redux/slices/sessions.slice"
import { fakeStore } from "../redux/store"

export async function getAllSessions() {
  await fakeReady
  return selectAllSessions(fakeStore.getState())
}

/**
 * @param {string} userId 
 */
export async function getUserSessions(userId) {
  await fakeReady
  return selectSessionsByUserId(fakeStore.getState(), userId)
}

export async function findSession(token) {
  await fakeReady
  return selectSessionByToken(fakeStore.getState(), token)
}

/**
 * @param {string} userId 
 */
export async function createSession(userId) {
  await fakeReady

  const newSession = {
    token: window.crypto.randomUUID(),
    userId,
  }

  fakeStore.dispatch(sessionsActions.sessionAdded(newSession))

  return newSession.token
}

/**
 * @param {token} token 
 * @returns 
 */
export async function revokeSession(token) {
  await fakeReady
  fakeStore.dispatch(sessionsActions.sessionRevoked(token))
}

/**
 * @param {string[]} ids 
 */
export async function revokeSessions(tokens) {
  await fakeReady
  fakeStore.dispatch(sessionsActions.sessionsRevoked(tokens))
}