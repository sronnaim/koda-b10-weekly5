import { useDispatch, useSelector } from "react-redux"
import { selectReportById } from "../entities/report/reports.slice"
import { useAsync } from "./useAsync"
import { PublicReportSchema } from "../entities/report/report.schema"
import { getOwnReports } from "../entities/report/reports.thunks"
import { selectEvidencesByReportId } from "../entities/evidences/evidences.slice"

export function useReportPublic(id) {
  const r = useSelector(state => selectReportById(state, id))
  const e = useSelector(state => selectEvidencesByReportId(state, id))

  return r && PublicReportSchema.cast({
    ...r,
    evidences: e
  }, { stripUnknown: true })
}

export function useOwnReport(id) {
  const dispatch = useDispatch()

  const { value: report, error, loading } = useAsync(async () => {
    return (await dispatch(getOwnReports()).unwrap()).find(r => r.id === id)
  }, [id, dispatch])

  return { report, error, loading }
}