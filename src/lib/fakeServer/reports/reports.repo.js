import { getUnixTime } from "date-fns";
import { generateId } from "../../../utils/generateReportId";
import { fakeReady } from "../redux/ready";
import { reportsActions, selectAllReports, selectReportById, selectReportByUserId } from "../redux/slices/reports.slice";
import { fakeStore } from "../redux/store";

/**
 * 
 * @param {Omit<import("../../../features/reports/schema/report.schema").CreateReport, 'evidences'>} data
 * @return {Promise<import("../../../features/reports/schema/report.schema").Report>}
 */
export async function createReport(data) {
  await fakeReady
  let id = generateId()

  while (true) {
    if (!selectReportById(fakeStore.getState(), id))
      break

    id = generateId()
  }

  const newReport = {
    ...data,
    id,
    createdAt: getUnixTime(new Date())
  }

  fakeStore.dispatch(reportsActions.reportFiled(newReport))

  return newReport
}

/**
 * @param {string} id 
 * @returns {Promise<import("../../../features/reports/schema/report.schema").Report>}
 */
export async function findReportById(id) {
  await fakeReady
  return selectReportById(fakeStore.getState(), id)
}

export async function getReportsByUserId(userId) {
  await fakeReady
  return selectReportByUserId(fakeStore.getState(), userId)
}

export async function getAllReports() {
  await fakeReady
  return selectAllReports(fakeStore.getState())
}

export async function deleteReport(id) {
  await fakeReady
  fakeStore.dispatch(reportsActions.reportDeleted(id))
  return id
}