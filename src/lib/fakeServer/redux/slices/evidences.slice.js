import { createEntityAdapter, createSlice } from "@reduxjs/toolkit";

export const evidencesAdapter = createEntityAdapter()

export const evidencesSlice = createSlice({
  name: 'evidences',
  initialState: evidencesAdapter.getInitialState(),
  reducers: {
    evidencesAdded: evidencesAdapter.addMany,
    evidenceDeleted: evidencesAdapter.removeOne
  }
})

export const {
  selectAll: selectAllEvidences,
  selectById: selectEvidenceById,
} = evidencesAdapter.getSelectors(state => state.evidences)

export const selectAllReportEvidences = (state, reportId) => selectAllEvidences(state).filter(e => e.reportId === reportId)

export const evidencesActions = evidencesSlice.actions
export default evidencesSlice.reducer