import { createEntityAdapter, createSelector, createSlice } from "@reduxjs/toolkit";
import { updateProfileThunk } from "./users.thunks";

const usersAdapter = createEntityAdapter()

export const usersSlice = createSlice({
  name: "users",
  initialState: usersAdapter.getInitialState(),
  reducers: {
    userAdded: usersAdapter.addOne,
    userUpdated: usersAdapter.updateOne,
    userDeleted: usersAdapter.removeOne,
    seeded: usersAdapter.setAll
  },
  extraReducers: builder => builder
    .addCase(updateProfileThunk.fulfilled, (state, { payload }) => {
      usersAdapter.updateOne(state, { id: payload.id, changes: payload })
    })
})


export const usersActions = usersSlice.actions
export const usersReducer = usersSlice.reducer

export const {
  selectAll: selectAllUsers,
  selectById: selectUserById,
  selectTotal: selectTotalUsers,
} = usersAdapter.getSelectors(state => state.users)

export const selectUserByEmail = createSelector(
  [
    selectAllUsers,
    (_, email) => email.toLowerCase().trim(),
  ],
  (users, email) => users.filter(u => u.email === email)[0]
)

export const selectUserByNIK = createSelector(
  [
    selectAllUsers,
    (_, nik) => nik?.trim(),
  ],
  (users, nik) => users.filter(u => u.nik === nik)[0]
)