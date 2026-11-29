import { getUnixTime } from "date-fns"
import { createUser, deleteUserAndDeps, findUserByEmail, findUserById, findUserByNIK, getAll, updateUser } from './users.repo'
import { createSession, findSession, revokeSession } from '../sessions/sessions.repo'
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
function toUserSafe(user) {
  const { password, ...safe } = user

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
 * @param {import("../../../features/users/schema/users.schema").CreateUser} createData
 */
export async function registerUser(createData) {
  const email = normalizeEmail(createData.email)

  if (await findUserByEmail(email))
    throw new FakeError(409, 'Email already registered')

  if (createData.nik && await findUserByNIK(createData.nik))
    throw new FakeError(409, 'NIK already registered')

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
 * @param {import("../../../features/users/schema/users.schema").UpdateUser} update 
 */
export async function updateUserWithToken(token, update) {
  const currentUser = await requireUser(token)

  const updatedUser = {
    ...currentUser,
    ...update
  }

  await updateUser(updatedUser)

  return toUserSafe(updatedUser)
}

/**
 * @param {string} token 
 * @param {string} newEmail 
 */
export async function updateUserEmailWithToken(token, newEmail) {
  const normalizedNew = normalizeEmail(newEmail)
  const currentUser = await requireUser(token)
  const dupeFound = (await getAll()).find(u => u.email === normalizedNew && u.id !== currentUser.id)

  if (dupeFound)
    throw new FakeError(409, 'Email already registered')

  const updatedUser = {
    ...currentUser,
    email: normalizedNew
  }

  await updateUser(updatedUser)
  return toUserSafe(updatedUser)
}

/**
 * @param {string} token 
 * @param {string} newNIK 
 */
export async function updateUserNIKWithToken(token, newNIK) {
  const currentUser = await requireUser(token)
  const foundUser = await findUserByNIK(newNIK)

  if (foundUser && foundUser.id !== currentUser.id)
    throw new FakeError(409, 'NIK already registered')

  const updatedUser = {
    ...currentUser,
    nik: newNIK
  }

  await updateUser(updatedUser)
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
    user: {
      id: foundUser.id,
      email: foundUser.email,
      fullName: foundUser.fullName,
      role: foundUser.role
    }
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