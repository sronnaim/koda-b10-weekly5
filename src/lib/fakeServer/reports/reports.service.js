import { REPORT_STATUSES } from "../../../features/reports/schema/report.schema";
import { FakeError } from "../error";
import { addReportEvidences } from "../evidences/evidences.service";
import { requireUser } from "../sessions/sessions.service";
import { getUserPublic } from "../users/users.service";
import { createReport, deleteReport, getAllReports, getReportById, getReportsByUserId } from "./reports.repo";

/**
 * @param {string} token 
 * @param {import("../../../features/reports/schema/report.schema").CreateReport} reportData 
 */
export async function fileAReport(token, { evidences, ...reportData }) {
  const user = await requireUser(token)
  const createdReport = await createReport({
    ...reportData,
    status: REPORT_STATUSES.SUBMITTED,
    upvotes: 0,
    authorId: user.id,
  })

  try {
    await addReportEvidences(token, createdReport.id, evidences)
  } catch (err) {
    await deleteReport(createdReport.id)
    throw err
  }

  return createdReport
}

/**
 * @param {string} id 
 */
export async function getReport(id) {
  const foundReport = await getReportById(id)

  if (!foundReport) throw new FakeError(404, 'Report could not be found')

  const foundAuthor = foundReport.asAnon
    ? null
    : await getUserPublic(foundReport.authorId)

  const { authorId: _, ...report } = foundReport

  return {
    ...report,
    author: foundAuthor ? foundAuthor : null,
  }
}

export async function getReportsByToken(token) {
  const user = await requireUser(token)
  return await getReportsByUserId(user.id)
}

export async function getReports() {
  return await getAllReports()
}