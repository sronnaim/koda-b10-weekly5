import { number, object, string } from "yup";

export const EVIDENCE_MAX_SIZE = 10 * 1024 * 1024

export const EvidenceSchema = object({
  id: string()
    .required(),
  fileName: string()
    .required(),
  url: string()
    .url()
    .required(),
  size: number()
    .required(),
  type: string()
    .required(),
  reportId: string()
    .uuid()
    .required(),
  authorId: string()
    .uuid()
    .required(),
  createdAt: number()
    .required()
})

/**
 * @typedef {import("yup").InferType<typeof EvidenceSchema>} Evidence
 */