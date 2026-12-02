import { Link, useOutletContext } from "react-router"
import StatusBadge from "../../../components/ui/StatusBadge"
import { format, fromUnixTime } from "date-fns"
import { getCurrentUserReport } from "../../reports/reports.api"
import useAsync from "../../../hooks/useAsync"
import { paths } from "../../../app/paths"

function MyComplaints() {
  const { token } = useOutletContext()
  const { value: reports } = useAsync(async () => await getCurrentUserReport(token), [token])

  return (
    <div id="complaints">
      {reports && reports.length > 0
        ? <>
          <span className="text-xs flex justify-between items-center my-8">
            <h2 className="font-mono uppercase text-on-surface-low">Your Tracked Record (2)</h2>
            <Link className="font-semibold px-4 py-2 bg-primary text-on-primary rounded-full" to={paths.newReport}>+ File new
              complaint</Link>
          </span>
          <div className="border border-outline rounded-2xl overflow-x-auto">
            <table className="border-collapse w-full">
              <thead className="bg-surface">
                <tr>
                  <th scope="col" className="p-3 text-left text-2xs font-mono uppercase">Case ID
                  </th>
                  <th scope="col" className="p-3 text-left text-2xs font-mono uppercase">Title /
                    Location</th>
                  <th scope="col" className="p-3 text-left text-2xs font-mono uppercase">Agency</th>
                  <th scope="col" className="p-3 text-left text-2xs font-mono uppercase">Status</th>
                  <th scope="col" className="p-3 text-left text-2xs font-mono uppercase">SLA Target</th>
                  <th scope="col" className="p-3 text-left text-2xs font-mono uppercase">Last Update
                  </th>
                </tr>
              </thead>
              <tbody
                className="text-xs bg-surface-container divide-y divide-outline [&_th]:text-primary [&_th]:text-start [&_th,&_td]:px-3 [&_th,&_td]:py-4">
                {reports && reports.length > 0 && reports.map(report => (
                  <tr key={`report-${report.id}`}>
                    <th scope="row">{report.id}</th>
                    <td className="font-semibold">
                      <div className="flex flex-col">
                        <span className="text-secondary">{report.id}
                        </span>
                        <span className="text-on-surface-low">{report.address}</span>
                      </div>
                    </td>
                    <td>AGENCY PLACEHOLDER</td>
                    <td>
                      <StatusBadge status={report.status} />
                    </td>
                    <td className="font-mono">{report.status}</td>
                    <td className="font-mono text-on-surface-low">{format(fromUnixTime(report.createdAt), 'MMM d')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
        : <span className="text-xs flex justify-between items-center my-8">
          <h2 className="font-mono uppercase text-on-surface-low">You have not filed any report</h2>
        </span>
      }
    </div>
  )
}

export default MyComplaints