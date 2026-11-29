import { useSelector } from "react-redux"

export const useCurrentUser = () => useSelector(state => state.session.user)
export const useSessionToken = () => useSelector(state => state.session.token)