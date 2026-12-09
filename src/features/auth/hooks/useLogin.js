import { useDispatch } from "react-redux"
import { loginThunk } from "../../../entities/session/sessions.thunks"

export const useLogin = () => {
  const dispatch = useDispatch()

  return (email, password) =>
    dispatch(loginThunk({ email, password })).unwrap()
}