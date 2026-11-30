import { createEntityAdapter, createSlice } from "@reduxjs/toolkit";

export const evidencesAdapter = createEntityAdapter()

export const evidencesSlice = createSlice({
  name: 'evidences',
  initialState: evidencesAdapter.getInitialState(),
})

