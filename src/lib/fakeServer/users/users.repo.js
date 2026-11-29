import { userDeleted } from "../redux/actions"
import { fakeReady } from "../redux/ready"
import { selectAllUsers, selectUserByEmail, selectUserById, selectUserByNIK, usersSliceActions } from "../redux/slices/users.slice"
import { fakeStore } from "../redux/store"

/**
 * @typedef {import("../../../features/users/schema/users.schema").User} User
 */

/**
 * @returns {Promise<User[]>}
 */
export async function getAll() {
  await fakeReady
  return selectAllUsers(fakeStore.getState()) ?? null
}

/**
 * @param {string} id 
 */
export async function findUserById(id) {
  await fakeReady
  return selectUserById(fakeStore.getState(), id) ?? null
}

/**
 * @param {string} email 
 */
export async function findUserByEmail(email) {
  await fakeReady
  return selectUserByEmail(fakeStore.getState(), email) ?? null
}

/**
 * @param {string} nik 
 */
export async function findUserByNIK(nik) {
  await fakeReady
  return selectUserByNIK(fakeStore.getState(), nik) ?? null
}

/**
 * @param {UserNotSafe} userData 
 */
export async function createUser(userData) {
  await fakeReady
  fakeStore.dispatch(usersSliceActions.userAdded(userData))
}

/**
 * @param {string} id 
 * @param {User} changes
 */
export async function updateUser(id, changes) {
  await fakeReady
  fakeStore.dispatch(usersSliceActions.userUpdated({ id, changes }))
  return selectUserById(fakeStore.getState(), id) ?? null
}

/**
 * @param {string} userId 
 */
export async function deleteUserAndDeps(userId) {
  await fakeReady
  fakeStore.dispatch(userDeleted(userId))
}