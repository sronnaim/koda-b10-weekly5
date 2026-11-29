import { createEntityAdapter, createSlice } from "@reduxjs/toolkit";
import { userDeleted } from "../actions";

export const usersAdapter = createEntityAdapter();

const usersSlice = createSlice({
  name: 'users',
  initialState: usersAdapter.getInitialState(),
  reducers: {
    userAdded: usersAdapter.addOne,
    userUpdated: usersAdapter.updateOne,
    seeded: usersAdapter.setAll,
  }, extraReducers: builder =>
    builder
      .addCase(userDeleted, usersAdapter.removeOne)
})

export const {
  selectAll: selectAllUsers,
  selectById: selectUserById,
  selectTotal: selectUsersTotal,
} = usersAdapter.getSelectors(state => state.users)

export const selectUserByEmail = (state, email) => selectAllUsers(state).find(u => u.email === email)
export const selectUserByNIK = (state, nik) => selectAllUsers(state).find(u => u.nik === nik)

export const usersSliceActions = usersSlice.actions
export default usersSlice.reducer