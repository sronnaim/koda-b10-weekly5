import { FakeError } from "../../lib/fakeServer/error";
import { fileAReport, getReport, getReports, getReportsByToken } from "../../lib/fakeServer/reports/reports.service";

/**
 * @param {import("./schema/report.schema").CreateReport} reportData 
 */
export async function fileReport(token, reportData) {
  return await fileAReport(token, reportData)
}

/**
 * @param {string} id 
 */
export async function getReportById(id) {
  const foundReport = await getReport(id)

  if (!foundReport)
    throw new FakeError(404, 'Report could not be found')

  return foundReport
}

export async function getCurrentUserReport(token) {
  return await getReportsByToken(token)
}
export async function getLatestReports() {
  return await getReports()
}