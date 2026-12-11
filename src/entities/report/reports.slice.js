import { createEntityAdapter, createSelector, createSlice } from "@reduxjs/toolkit";
import { addReportThunk } from "./reports.thunks";

const reportsAdapter = createEntityAdapter()

const reportsSlice = createSlice({
  name: "reports",
  initialState: reportsAdapter.getInitialState(),
  reducers: {},
  extraReducers: builder =>
    builder
      .addCase(addReportThunk.fulfilled, (state, { payload: { evidences: _, ...payload } }) => {
        reportsAdapter.addOne(state, payload)
      })
})

export const {
  selectAll: selectAllReports,
  selectById: selectReportById,
  selectTotal: selectTotalReports,
} = reportsAdapter.getSelectors(state => state.reports)
export const selectReportsByUserId = createSelector(
  [
    selectAllReports,
    (_, userId) => userId
  ],
  (reports, userId) => reports.filter(r => r.authorId === userId)
)
export const reportsReducer = reportsSlice.reducer