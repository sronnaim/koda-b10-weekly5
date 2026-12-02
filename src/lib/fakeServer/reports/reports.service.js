import { REPORT_STATUSES } from "../../../features/reports/schema/report.schema";
import { FakeError } from "../error";
import { getAllEvidences, getEvidencesByReportId } from "../evidences/evidences.repo";
import { addReportEvidences } from "../evidences/evidences.service";
import { requireUser } from "../sessions/sessions.service";
import { getUserPublic } from "../users/users.service";
import { createReport, deleteReport, getAllReports, findReportById, getReportsByUserId } from "./reports.repo";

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
export async function getReportById(id) {
  const foundReport = await findReportById(id)

  if (!foundReport) throw new FakeError(404, 'Report not found', 'It may have been moved or deleted permanently')

  const evidences = await getEvidencesByReportId(foundReport.id)

  const foundAuthor = foundReport.asAnon
    ? null
    : await getUserPublic(foundReport.authorId)

  const { authorId: _, ...report } = foundReport

  return {
    ...report,
    evidences,
    author: foundAuthor ? foundAuthor : null,
  }
}

export async function getReceipt(token, reportId) {
  const user = await requireUser(token)
  const report = await findReportById(reportId)

  if (report.authorId !== user.id)
    throw new FakeError(403, 'Unauthorized', "Report receipts can only be seen by their authors")

  return report
}

export async function getReportsByToken(token) {
  const user = await requireUser(token)
  return await getReportsByUserId(user.id)
}

export async function getReports() {
  const [reports, evidences] = await Promise.all([getAllReports(), getAllEvidences()])

  const byReport = {}
  for (const e of evidences)
    (byReport[e.reportId] ??= []).push({
      ...e,
    })

  return reports.map(r => ({ ...r, evidences: byReport[r.id] ?? [] }))
}