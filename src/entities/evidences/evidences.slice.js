import { createEntityAdapter, createSlice } from "@reduxjs/toolkit";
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
      .addCase(addReportThunk.fulfilled, (state, { payload: { id, evidences, userId } }) => {
        evidencesAdapter.addMany(state, evidences.map(e => {
          return ({
            ...e,
            id: v4(),
            reportId: id,
            authorId: userId,
            uploadedAt: getUnixTime(new Date())
          })
        }))
      })
})

export const {
  selectAll: selectAllEvidences,
  selectById: selectEvidenceById,
  selectTotal: selectTotalEvidences
} = evidencesAdapter.getSelectors(state => state.evidences)
export const evidencesReducer = evidencesSlice.reducer