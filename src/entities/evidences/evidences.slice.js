import { createEntityAdapter, createSelector, createSlice } from "@reduxjs/toolkit";
import { addReportThunk } from "../report/reports.thunks";
import { v4 } from "uuid";
import { getUnixTime } from "date-fns";

const evidencesAdapter = createEntityAdapter()

export const evidencesSlice = createSlice({
  name: "evidences",
  initialState: evidencesAdapter.getInitialState(),
  reducers: {},
  extraReducers: builder =>
    builder
      .addCase(addReportThunk.fulfilled, (state, { payload: { id, evidences, authorId } }) => {
        evidencesAdapter.addMany(state, evidences.map(e => {
          return ({
            ...e,
            id: v4(),
            reportId: id,
            authorId,
            createdAt: getUnixTime(new Date())
          })
        }))
      })
})

export const {
  selectAll: selectAllEvidences,
  selectById: selectEvidenceById,
  selectTotal: selectTotalEvidences
} = evidencesAdapter.getSelectors(state => state.evidences)
export const selectEvidencesByReportId = createSelector(
  [
    selectAllEvidences,
    (_, reportId) => reportId
  ],
  (evidences, reportId) => evidences.filter(e => e.reportId === reportId)
)
export const evidencesReducer = evidencesSlice.reducer