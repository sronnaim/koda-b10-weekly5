import { useDispatch } from "react-redux";
import { addReportThunk } from "../../../entities/report/reports.thunks";

export function useCreateReport() {
  const dispatch = useDispatch()

  return async (payload) => await dispatch(addReportThunk(payload)).unwrap()
}