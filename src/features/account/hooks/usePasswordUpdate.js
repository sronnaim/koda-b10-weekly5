import { useDispatch } from "react-redux";
import { updatePasswordThunk } from "../../../entities/users/users.thunks";

export function usePasswordUpdate() {
  const dispatch = useDispatch()

  return async (update) => await dispatch(updatePasswordThunk(update)).unwrap()
}