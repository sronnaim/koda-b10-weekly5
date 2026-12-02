import { getUnixTime } from "date-fns"
import { createUser, deleteUserAndDeps, findUserByEmail, findUserById, findUserByNIK, updateUser } from './users.repo'
import { createSession } from '../sessions/sessions.repo'
import { FakeError } from '../error'
import { requireUser } from "../sessions/sessions.service"

/**
 * @typedef {import('./users.repo').User} UserNotSafe
 */

/**
 * @typedef {Omit<UserNotSafe, 'password'>} User
 */

/**
 * @param {UserNotSafe} user
 * @returns {User}
 */
export function toUserSafe(user) {
  const { password: _, ...safe } = user

  return safe
}

/**
 * 
 * @param {string} email 
 */
function normalizeEmail(email) {
  return email.trim().toLowerCase()
}

/**
 * @param {string} id 
 * @returns {Promise<User | null>}
 */
async function getUserById(id) {
  const foundUSer = await findUserById(id)

  return foundUSer ? toUserSafe(foundUSer) : null
}

export async function getUserPublic(id) {
  const foundUser = await getUserById(id)

  if (!foundUser) return null

  return {
    id: foundUser.id,
    fullName: foundUser.fullName,
    email: foundUser.email,
    role: foundUser.role,
    createdAt: foundUser.createdAt,
  }
}

/**
 * @param {import("../../../features/users/schema/users.schema").CreateUser} createData
 */
export async function registerUser(createData) {
  const email = normalizeEmail(createData.email)

  if (await findUserByEmail(email))
    throw new FakeError(409, 'Email already registered', 'Try logging in to existing account or use different email')

  if (createData.nik && await findUserByNIK(createData.nik))
    throw new FakeError(409, 'NIK already registered', 'Try logging in with existing account or use different NIK or opt out')

  const newUser = {
    ...createData,
    id: window.crypto.randomUUID(),
    email,
    alerts: [],
    role: 'citizen',
    createdAt: getUnixTime(new Date()),
  }

  await createUser(newUser)

  return toUserSafe(newUser)
}

/**
 * @param {string} token 
 * @param {import("../../../features/users/schema/users.schema").UpdateProfile} update 
 */
export async function updateProfileWithToken(token, update) {
  const email = normalizeEmail(update.email)
  const currentUser = await requireUser(token)

  const dupeEmail = await findUserByEmail(email)
  if (dupeEmail && dupeEmail.id !== currentUser.id)
    throw new FakeError(409, 'Email already registered')

  if (update.nik) {
    const dupeNik = await findUserByNIK(update.nik)

    if (dupeNik && dupeNik.id !== currentUser.id)
      throw new FakeError(409, 'NIK already registered')
  }

  const updatedUser = {
    ...currentUser,
    ...update
  }

  await updateUser(currentUser.id, updatedUser)

  return toUserSafe(updatedUser)
}

/**
 * 
 * @param {string} email 
 * @param {string} password 
 */
export async function authenticate(email, password) {
  const foundUser = await findUserByEmail(normalizeEmail(email))

  if (!foundUser || foundUser.password !== password)
    throw new FakeError(401, 'Invalid credentials')

  const token = await createSession(foundUser.id)

  return {
    token,
    user: toUserSafe(foundUser)
  }
}

export async function deleteUserWithToken(token) {
  const currentUser = await requireUser(token)
  await deleteUserAndDeps(currentUser.id)
}

export async function getCurrentUser(token) {
  const user = await requireUser(token)
  return toUserSafe(user)
}

export async function updatePassword(token, currentPassword, newPassword) {
  const user = await requireUser(token)
  if (user.password !== currentPassword)
    throw new FakeError(403, 'Unauthorized', 'Invalid credentials')

  return await updateUser(user.id, {
    ...user,
    password: newPassword
  })
}