import { object, string } from "yup";
import { UserSchema } from "../users/users.schema";

export const UserSessionSchema = UserSchema.pick(['id', 'email', 'fullName', 'role'])

export const SessionSchema = object({
  token: string()
    .required(),
  user: UserSessionSchema
})

/**
 * @typedef {import("yup").InferType<SessionSchema>} Session
 */