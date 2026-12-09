import { useDispatch } from "react-redux";
import { logoutThunk } from "../../../entities/session/sessions.thunks";

export function useLogout() {
  const dispatch = useDispatch()

  return () => dispatch(logoutThunk()).unwrap()
}