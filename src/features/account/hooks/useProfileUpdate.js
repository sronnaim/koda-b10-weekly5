import { useDispatch } from "react-redux";
import { updateProfileThunk } from "../../../entities/users/users.thunks";

export function useProfileUpdate() {
  const dispatch = useDispatch()

  return async (update) => await dispatch(updateProfileThunk(update)).unwrap()
}