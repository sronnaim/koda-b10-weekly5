import { LuBuilding, LuDroplet, LuSun, LuTrash2, LuTriangleAlert, LuVolume2 } from 'react-icons/lu'
import { array, boolean, mixed, number, object, string } from 'yup'
import { paths } from '../../app/paths'
import { EvidenceSchema } from '../evidences/evidence.schema'

const EVIDENCE_MAX_SIZE = 10 * 1024 * 1024

export const REPORT_CATEGORIES = {
  'cat-1': {
    label: "Roads & Transit",
    Icon: LuTriangleAlert,
    sla: '48h',
    short: 'Pothole / Sidewalk (Trotoar)',
    long: 'Potholes, broken sidewalk slabs, damaged drainage grates'
  },
  'cat-2': {
    label: "Water & Sewage",
    Icon: LuDroplet,
    sla: '24h',
    short: 'Water Burst / Pipa Bocor',
    long: 'Pipeline bursts, flooding tap leaks, dry taps'
  },
  'cat-3': {
    label: "Street Lighting",
    Icon: LuSun,
    sla: '72h',
    short: 'Dark Street / PJU Padam',
    long: 'Dark street lamps (PJU), damaged base poles, broken traffic signals'
  },
  'cat-4': {
    label: "Sanitation & Waste",
    Icon: LuTrash2,
    sla: '36h',
    short: 'Trash Pile / Sampah Liar',
    long: 'Illegal dump spots in alleys, overflowing TPS bins, river refuse'
  },
  'cat-5': {
    label: "Public Parks & Trees",
    Icon: LuTrash2,
    sla: '48h',
    short: 'Hazardous Tree / Rawan Tumbang',
    long: 'Falling branches (pohon rawan tumbang), RPTRA playground hazards'
  },
  'cat-6': {
    label: "Noise & Disturbance",
    Icon: LuVolume2,
    sla: '48h',
    short: 'Late-night Noise / Ketertiban',
    long: 'Nocturnal construction past 22:00 WIB, sidewalk encroachment'
  },
  'cat-7': {
    label: "Building & Zoning",
    Icon: LuBuilding,
    sla: '72h',
    short: 'Unsafe Construction / Bangunan',
    long: 'Unsafe scaffolding, structural hazards, building boundary violations'
  }
}

export const REPORT_CATEGORY_IDS = Object.entries(REPORT_CATEGORIES).map(([key]) => key)

export const REPORT_STATUSES = Object.freeze({
  SUBMITTED: 'submitted',
  RECEIVED: 'received',
  IN_REVIEW: 'in-review',
  ASSIGNED: 'assigned',
  AWAITING_INFO: 'awaiting-info',
  RESOLVED: 'resolved',
  CLOSED: 'closed'
})

/**
 * @typedef {typeof REPORT_STATUSES[keyof typeof REPORT_STATUSES]} ReportStatus
 */

const PHONE = /^(\+62|62|0)8\d{8,11}$/

export const ReportSchema = object({
  id: string().required(),
  status: string().oneOf(Object.values(REPORT_STATUSES)).default('submitted'),

  cat: string()
    .oneOf(REPORT_CATEGORY_IDS, 'Select a category')
    .required('Select a category'),


  area: string().required('Select an area'),
  address: string().trim().min(5, 'Be more specific').required('Address or landmark required'),

  evidences: array()
    .ensure()
    .of(EvidenceSchema)
    .min(1)
    .max(2),

  title: string().trim().min(5, 'Title too short').max(100, 'Max 100 characters').required('Title required'),
  details: string()
    .trim()
    .min(15, 'At least 15 characters')
    .max(100, 'Max 100 characters')
    .required('Details required'),
  asAnon: boolean().default(false),
  name: string().trim().min(2, 'Name too short').required('Name required'),
  email: string()
    .trim()
    .lowercase()
    .email('Not a valid email')
    .required('Email required'),
  phone: string()
    .transform((v) => (v ? v.replace(/[\s-]/g, '') : null))
    .matches(PHONE, { message: 'Not a valid Indonesian number', excludeEmptyString: true })
    .nullable()
    .when('alertSms', {
      is: true,
      then: (s) => s.required('Phone required for SMS alerts'),
    }),
  alertEmail: boolean().default(false),
  alertSms: boolean().default(false),
  confirmation: boolean().isTrue('You must confirm to submit').required('You must confirm to submit'),

  createdAt: number().required(),
  upvotes: number().default(0),
  authorId: string().required(),
})

export const PublicReportSchema = ReportSchema.omit(["phone", "email", "alertEmail", "alertSms", "confirmation", "asAnon"])

export const CreateReportEvidencesSchema = array()
  .transform(v => v instanceof FileList ? Array(v) : v)
  .of(
    mixed()
      .test('is-image', 'An evidence must be an image', f => f.type.startsWith('image/'))
      .test('size', `Image too large, max ${EVIDENCE_MAX_SIZE / (1024 * 1024).toFixed(1)} MB`, f => f.size <= EVIDENCE_MAX_SIZE)
  )
  .min(1, 'Please upload at least 1 evidence')
  .max(2, 'You can upload up to 2 evidences')
  .default([])

/**
 * @typedef {import('yup').InferType<typeof ReportSchema>} Report
 */

export const CreateReportSchema = ReportSchema.pick(['cat', 'area', 'address', 'title', 'details', 'asAnon', 'name', 'email', 'phone', 'alertEmail', 'alertSms', 'confirmation']).shape({
  evidences: CreateReportEvidencesSchema
})

/**
 * @typedef {import('yup').InferType<typeof CreateReportSchema>} CreateReport
 */

/** @type {{ [K in keyof import("yup").InferType<typeof CreateReportSchema>]: K }} */
export const REPORT_FIELDS = Object.fromEntries(
  Object.keys(CreateReportSchema.fields).map((key) => [key, key])
)

export const FILE_REPORT_STEPS = Object.freeze({
  cat: {
    handle: 'cat',
    label: 'Topic',
    title: 'What needs fixing?',
    desc: 'Select the municipal service category that best matches the issue observed.',
    path: paths.newReport,
    fields: [REPORT_FIELDS.cat]
  },
  location: {
    handle: 'location',
    label: 'Location',
    title: 'Where is it located?',
    desc: 'Provide street address, RT/RW, or notable landmark for inspection crews.',
    path: paths.newReportLocation,
    fields: [REPORT_FIELDS.area, REPORT_FIELDS.address]
  },
  evidence: {
    handle: 'evidence',
    label: 'Proof',
    title: 'Attach evidence',
    desc: 'Reports with photographic proof or audio notes are prioritized by field dispatchers.',
    path: paths.newReportEvidence,
    fields: [REPORT_FIELDS.evidences]
  },
  details: {
    handle: 'details',
    label: 'Review & Send',
    title: 'Report summary & declaration',
    desc: 'Review the report and choose notifications before final submission.',
    path: paths.newReportDetails,
    fields: [REPORT_FIELDS.title, REPORT_FIELDS.details, REPORT_FIELDS.asAnon, REPORT_FIELDS.name, REPORT_FIELDS.email, REPORT_FIELDS.phone, REPORT_FIELDS.alertEmail, REPORT_FIELDS.alertSms, REPORT_FIELDS.confirmation]
  }
})