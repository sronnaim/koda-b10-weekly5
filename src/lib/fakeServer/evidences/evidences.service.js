import { getUnixTime } from "date-fns"
import { FakeError } from "../error"
import { requireUser } from "../sessions/sessions.service"
import { addEvidences, getEvidencesByReportId } from "./evidences.repo"

/**
 * @param {string} token 
 * @param {string} reportId 
 * @param {FileList} files
 * @returns {Promise<import("../../../features/evidences/schema/evidence.schema").Evidence[]>} 
 */
export async function addReportEvidences(token, reportId, files) {
  const user = await requireUser(token)

  if (!files?.length)
    throw new FakeError(400, 'Files were not provided')

  const evidences = Array.from(files).map(file => {
    const id = window.crypto.randomUUID()
    return {
      id,
      fileName: file.name,
      size: file.size,
      type: 'image',
      url: generateUrl(id, '530/300'),
      reportId,
      authorId: user.id,
      createdAt: getUnixTime(new Date()),
    }
  })

  await addEvidences(evidences)
  return evidences
}

function generateUrl(evidenceId, sizeString) {
  return `https://picsum.photos/seed/${evidenceId}/${sizeString}`
}

/**
 * @param {string} reportId 
 * @returns {Promise<import("../../../features/evidences/schema/evidence.schema").Evidence[]>}
 */
export async function getReportEvidences(reportId) {
  return await getEvidencesByReportId(reportId)
}