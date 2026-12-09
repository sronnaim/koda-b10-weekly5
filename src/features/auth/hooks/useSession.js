import { useSelector } from "react-redux";
import { selectSession } from "../../../entities/session/session.slice";

export function useSession() {
  const session = useSelector(selectSession)

  return session
}