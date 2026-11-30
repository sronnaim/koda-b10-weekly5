import { registerUser as registUserFakeServer } from "../../lib/fakeServer/users/users.service";

/**
 * 
 * @param {import("./schema/users.schema").CreateUser} registerData 
 */
export async function registerUser(registerData) {
  return await registUserFakeServer(registerData)
}
