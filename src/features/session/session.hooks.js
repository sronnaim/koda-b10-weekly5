import { useSelector } from "react-redux"
import { selectToken, selectUser } from "../../app/redux/slices/session.slice"

export const useCurrentUser = () => useSelector(selectUser)
export const useSessionToken = () => useSelector(selectToken)