import { fakeReady } from "../redux/ready"
import { evidencesActions, selectAllEvidences, selectAllReportEvidences, selectEvidenceById } from "../redux/slices/evidences.slice"
import { fakeStore } from "../redux/store"

export async function findEvidenceById(id) {
  await fakeReady
  return selectEvidenceById(fakeStore.getState(), id)
}

/**
 * @param {import("../../../features/evidences/schema/evidence.schema").Evidence[]} evidences
 * @returns 
 */
export async function addEvidences(evidences) {
  await fakeReady
  fakeStore.dispatch(evidencesActions.evidencesAdded(evidences))
  return evidences
}

export async function getEvidencesByReportId(reportId) {
  await fakeReady
  return selectAllReportEvidences(fakeStore.getState(), reportId)
}

export async function getAllEvidences() {
  await fakeReady
  return selectAllEvidences(fakeStore.getState())
}