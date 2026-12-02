import { FakeError } from "../error"
import { findUserById } from "../users/users.repo"
import { toUserSafe } from "../users/users.service"
import { findSession, revokeSession } from "./sessions.repo"

export async function logout(token) {
  await requireUser(token)
  await revokeSession(token)
}

export async function requireUser(token) {
  const session = await findSession(token)

  if (!session)
    throw new FakeError(401, 'Unauthenticated', "Please log in to continue")

  const foundUser = await findUserById(session.userId)

  if (!foundUser)
    throw new FakeError(400, 'Unknown user', 'Try logging in again or create new account')

  return foundUser
}

export async function verifyToken(token) {
  return toUserSafe(await requireUser(token))
}