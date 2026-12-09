import { useDispatch, useSelector } from "react-redux"
import { fetchMe } from "../../../entities/session/sessions.thunks"
import { useAsync } from "../../../hooks/useAsync"
import { selectSessionToken } from "../../../entities/session/session.slice"

export function useCurrentUser() {
  const dispatch = useDispatch()
  const token = useSelector(selectSessionToken)

  const { value: user, loading, error } = useAsync(
    () => dispatch(fetchMe()).unwrap(),
    [dispatch, token]
  )

  return { user, loading, error }
}