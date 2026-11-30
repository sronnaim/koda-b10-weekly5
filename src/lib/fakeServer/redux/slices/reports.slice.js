import { createEntityAdapter, createSlice } from "@reduxjs/toolkit";

export const reportsAdapter = createEntityAdapter({
  sortComparer(a, b) {
    return b.createdAt - a.createdAt
  }
})

export const reportsSlice = createSlice({
  name: 'reports',
  initialState: reportsAdapter.getInitialState(),
  reducers: {
    reportFiled: reportsAdapter.addOne,
    reportUpdated: reportsAdapter.updateOne,
    reportDeleted: reportsAdapter.removeOne
  },
})

export const reportsActions = reportsSlice.actions

export const {
  selectAll: selectAllReports,
  selectById: selectReportById,
  selectByIds: selectReportsByIds,
  selectTotal: selectReportsTotal
} = reportsAdapter.getSelectors(state => state.reports)

export const selectReportByUserId = (state, userId) => selectAllReports(state).filter(r => r.authorId === userId)
export default reportsSlice.reducer