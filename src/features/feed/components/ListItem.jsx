import { LuFileText, LuMapPin, LuThumbsUp } from 'react-icons/lu'
import StatusBadge from '../../../components/ui/StatusBadge'
import { generatePath, Link } from 'react-router'
import { format, fromUnixTime } from 'date-fns'
import { REPORT_CATEGORIES } from '../../../entities/report/model/report.schema'
import { paths } from '../../../app/paths'

/**
 * @typedef {Object} FeedListItemProps
 * @property {Report} report
 */

/**
 * 
 * @param {FeedListItemProps} props 
 * @returns 
 */
function FeedListItem({ report }) {
  const cat = REPORT_CATEGORIES[report.cat]

  return (
    <li className="flex items-center gap-4 p-4">
      <div className="max-w-19 aspect-square rounded-xl overflow-hidden *:aspect-square *:object-cover">
        <img src={report.evidences[0].url || '/placehold.jpg'} alt='Report thumbnail' />
      </div>
      <div className="flex flex-col gap-2 grow">
        <div className="flex flex-wrap items-center gap-1">
          <StatusBadge size='sm' status={report.status} />
          <span className="font-mono text-xs uppercase text-on-surface-low">
            {report.id}
          </span>
          <span className="font-mono text-xs uppercase text-on-surface-low">
            ·
          </span>
          <span className="font-semibold text-xs text-secondary">
            AGENCY PLACEHOLDER
          </span>
        </div>
        <div className="flex flex-wrap gap-2 items-center justify-between">
          <div className="flex flex-col gap-2">
            <h2 className="text-sm font-semibold text-secondary">{report.title}</h2>
            <p className="flex items-center text-xs gap-2 text-on-surface-low">
              <span className="flex">
                <LuMapPin />
                {report.address}
              </span>
              <span className="font-mono text-xs uppercase text-on-surface-low">
                ·
              </span>
              <span>
                {cat.label}
              </span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 font-mono [&_svg]:text-primary text-xs">
            <button
              className="flex items-center gap-2 font-mono border text-xs border-outline rounded-full px-2 py-1">
              <LuThumbsUp />
              <span className="sr-only">Give a like</span>
              <span className="sr-only">Liked by {report.upvotes} citizens</span>
              <span aria-hidden="true" className="text-on-surface">{report.upvotes}</span>
            </button>
            <span className="flex items-center gap-1">
              <LuFileText />
              <span>{report.evidences && report.evidences.length > 0 ? `${report.evidences.length} proof${report.evidences.length > 1 ? 's' : ''}` : 'No proof provided'}</span>
            </span>
            <span>{format(fromUnixTime(report.createdAt), 'MMM E')}</span>
            <Link to={generatePath(paths.reportDetail, { id: report.id })} className="text-primary font-semibold font-sans">Track
              → </Link>
          </div>
        </div>
      </div>
    </li>
  )
}

export default FeedListItem