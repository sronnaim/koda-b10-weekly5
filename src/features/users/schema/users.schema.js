import { array, mixed, number, object, ref, string } from "yup";

const AVATAR_MAX_SIZE = 1 * 1024 * 1024 // 2 MB

export const ALERT_OPTIONS = Object.freeze({
  STATUS_UPDATE: "status-update",
  URGENT_SMS: "urgent-sms",
  WEEKLY_DIGEST: "weekly-digest"
})

export const USER_ROLES = Object.freeze({
  ADMIN: 'admin',
  CITIZEN: 'citizen'
})

export const UserSchema = object({
  id: string()
    .required(),
  email: string()
    .lowercase()
    .email((i) => `${i.value} not a valid Email`)
    .required('Email required'),
  fullName: string()
    .required("Full name required"),
  password: string()
    .required("Password required")
    .min(8, 'Use at least 8 characters'),
  phone: string()
    .transform((v) => (v ? v.replace(/[\s-]/g, '') : null))
    .matches(/^(\+62|62|0)?8\d{8,11}$/, "Not a valid Indonesian phone number")
    .required("Phone number required"),
  nik: string()
    .transform(nik => nik === '' ? null : nik)
    .matches(/^\d{16}$/, 'NIK must be 16 digits')
    .nullable(),
  role: string()
    .oneOf(Object.values(USER_ROLES))
    .required(),
  alerts: array()
    .of(string()
      .oneOf(Object.values(ALERT_OPTIONS)))
    .default([]),
  avatar: string()
    .matches(/^data:image\/(png|jpeg|webp);base64,/, 'Invalid image')
    .nullable()
    .default(null),
  createdAt: number()
    .required()
})

export const CreateUserSchema = UserSchema.pick(['email', 'fullName', 'password', 'phone', 'nik'])


export const AvatarFileSchema = mixed()
  .transform(value => value instanceof FileList ? value.item(0) : value)
  .test('is-file', 'Not a file', f => !f || f instanceof File)
  .test('is-image', 'Only images are allowed', f => !f || f.type.startsWith('image/'))
  .test('size', `Image too large, max ${AVATAR_MAX_SIZE / (1024 * 1024).toFixed(1)} MB`, f => !f || f.size <= AVATAR_MAX_SIZE)
  .nullable()

export const UpdateProfileSchema = UserSchema
  .pick(['email', 'fullName', 'nik', 'phone'])
  .shape({ avatar: AvatarFileSchema })
export const UpdateAlertsSchema = UserSchema.pick(['alerts'])

export const UpdatePasswordSchema = object({
  currentPassword: string().required("Enter your current password"),
  newPassword: string().required("Password required").min(8, 'Use at least 8 characters'),
  confirm: string().oneOf([ref('newPassword')], 'New password does not match').required('Confirm your new password')
})

/**
 * @typedef {import("yup").InferType<typeof UpdateProfileSchema>} UpdateProfile
 */

/**
 * @typedef {typeof ALERT_OPTIONS[keyof ALERT_OPTIONS]} AlertOption
 */

/**
 * @typedef {typeof USER_ROLES[keyof USER_ROLES]} UserRole
 */

/** 
 * @typedef {import("yup").InferType<typeof UserSchema>} User
*/

/**
 * @typedef {import("yup").InferType<typeof CreateUserSchema>} CreateUser
 */

/**
 * @typedef {Pick<User, 'id' | 'email' | 'fullName' | 'role' | 'createdAt'>} UserPublic
 */