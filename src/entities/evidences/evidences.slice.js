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
      .addCase(addReportThunk.fulfilled, (state, { payload: { id: rId, evidences, authorId } }) => {
        evidencesAdapter.addMany(state, evidences.map(e => {
          const id = v4()
          return ({
            ...e,
            id,
            reportId: rId,
            authorId,
            url: `https://picsum.photos/seed/${id}/800/450`,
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