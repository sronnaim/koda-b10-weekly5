import { useDispatch, useSelector } from "react-redux"
import { fetchMe } from "../../../entities/session/sessions.thunks"
import { useAsync } from "../../../hooks/useAsync"
import { selectSession } from "../../../entities/session/session.slice"

export function useCurrentUser() {
  const dispatch = useDispatch()
  const session = useSelector(selectSession)

  const { value: user, loading, error } = useAsync(
    () => dispatch(fetchMe()).unwrap(),
    [dispatch, session]
  )

  return { user, loading, error }
}