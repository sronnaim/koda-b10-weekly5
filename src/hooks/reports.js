import { useDispatch, useSelector } from "react-redux"
import { selectAllReports, selectReportById } from "../entities/report/reports.slice"
import { useAsync } from "./useAsync"
import { PublicReportSchema } from "../entities/report/report.schema"
import { getOwnReports } from "../entities/report/reports.thunks"
import { selectAllEvidences, selectEvidencesByReportId } from "../entities/evidences/evidences.slice"

export function useReportsPublic() {
  const rs = useSelector(state => selectAllReports(state))
  const es = useSelector(state => selectAllEvidences(state))

  return rs.map(r => PublicReportSchema.cast({
    ...r,
    name: r.asAnon ? "Anon" : r.name,
    authorId: r.asAnon ? "" : r.authorId,
    evidences: es.filter(e => e.reportId === r.id)
  }, { stripUnknown: true }))
}

export function useReportPublic(id) {
  const r = useSelector(state => selectReportById(state, id))
  const e = useSelector(state => selectEvidencesByReportId(state, id))

  return PublicReportSchema.cast({
    ...r,
    name: r.asAnon ? "Anon" : r.name,
    authorId: r.asAnon ? "" : r.authorId,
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

export function useOwnReports() {
  const dispatch = useDispatch()

  const { value: reports, error, loading } = useAsync(async () => {
    return await dispatch(getOwnReports()).unwrap()
  }, [dispatch])

  return { reports, error, loading }
}