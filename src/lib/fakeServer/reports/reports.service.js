import { REPORT_STATUSES } from "../../../schemas/report";
import { FakeError } from "../error";
import { requireUser } from "../sessions/sessions.service";
import { getUserPublic } from "../users/users.service";
import { createReport, getAllReports, getReportById, getReportsByUserId } from "./reports.repo";

/**
 * @param {string} token 
 * @param {import("../../../schemas/report").CreateReport} reportData 
 */
export async function fileAReport(token, reportData) {
  const user = await requireUser(token)
  const createdReport = await createReport({
    ...reportData,
    status: REPORT_STATUSES.SUBMITTED,
    upvotes: 0,
    authorId: user.id,
  })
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