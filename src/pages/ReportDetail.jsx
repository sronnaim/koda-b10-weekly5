import { LuArrowLeft, LuShare, LuSearch, LuClock, LuThumbsUp, LuUser, LuCpu, LuShieldCheck, LuInbox } from 'react-icons/lu'
import { Link, useParams } from 'react-router'
import StatusBadge from '../components/ui/StatusBadge'
import { format, fromUnixTime } from 'date-fns'
import { paths } from '../app/paths'
import { REPORT_CATEGORIES } from '../entities/report/model/report.schema'


function ReportDetailPage() {
  const { id } = useParams()


  // if (loading)
  return (
    <main>Loading...</main>
  )

  // if (error?.status === 404)
  //   return (
  //     <main className="grow flex items-center justify-center">
  //       <div className="grid gap-4 p-4">
  //         <h1 className="text-4xl font-semibold font-serif text-secondary">
  //           Report not found!
  //         </h1>
  //         <p className="text-sm max-w-[30ch]">It may have been moved or deleted permanently.</p>
  //         <Link to={paths.home} className="text-primary font-medium text-xs">Go back home</Link>
  //       </div>
  //     </main>
  //   )
  // else if (error instanceof Error)
  //   throw error

  // return (
  //   <main className="max-w-272 mx-auto px-4">
  //     <div className="mt-10 md:mt-16 grid md:grid-cols-[1fr_auto] gap-6">
  //       <span className="flex justify-between items-center w-full md:col-span-2">
  //         <Link to={paths.feed} className="text-sm inline-flex items-center text-primary font-semibold">
  //           <LuArrowLeft />
  //           Back to Live Feed
  //         </Link>
  //         <button className="text-xs px-3 gap-1 font-semibold text-secondary border bg-surface-container border-outline rounded-full py-2 inline-flex items-center">
  //           <LuShare />
  //           Share
  //         </button>
  //       </span>
  //       <div className="flex flex-col gap-6">
  //         <div className="bg-surface-container border border-outline p-7 rounded-2xl flex flex-col gap-4">
  //           <div className="flex flex-wrap gap-4">
  //             <StatusBadge size='lg' status={report.status} />
  //             <span className="font-mono text-xs inline-flex items-center gap-2 grow">
  //               <LuClock />
  //               <time dateTime="">18h 59h</time>left</span>
  //             <button className="font-semibold px-4 py-3 border border-outline rounded-full inline-flex items-center gap-1 text-xs">
  //               <LuThumbsUp className='text-primary' />
  //               <span className="text-on-surface">Upvote</span>
  //               <span className="sr-only">Give a like</span>
  //               <span className="sr-only">Liked by {report.upvotes} citizens</span>
  //               <span aria-hidden="true" className="text-secondary font-mono">({report.upvotes})</span>
  //             </button>
  //           </div>
  //           <h1 className="font-serif text-3xl font-bold text-secondary">{report.title}</h1>
  //           <p className="font-body text-sm">{report.details}</p>
  //           <h2 className="border-t pt-6 border-outline uppercase font-mono font-medium text-on-surface-low text-xs">
  //             Resolution
  //             Pipeline</h2>
  //           <ol
  //             className="grid text-2xs text-primary sm:grid-cols-2 gap-4 md:grid-cols-4 *:border *:gap-2 *:text-center *:justify-center *:bg-success-container *:border-on-surface *:flex *:rounded-xl *:flex-col *:items-center *:p-2 [&>*_span]:font-mono [&>*_span]:font-normal *:font-semibold">
  //             <li>
  //               <span>01</span>
  //               Submitted
  //             </li>
  //             <li>
  //               <span>02</span>
  //               Verified by WargaReport
  //             </li>
  //             <li>
  //               <span>03</span>
  //               Dispatched to Agency
  //             </li>
  //             <li>
  //               <span>04</span>
  //               Fixed and Verified
  //             </li>
  //           </ol>
  //         </div>
  //         <hgroup>
  //           <h2 className="font-serif text-secondary text-xl font-bold">
  //             Evidence on File
  //           </h2>
  //           <p className="text-on-surface-low text-xs">{
  //             report.evidences.length > 0
  //               ? `${report.evidences.length} attachments (tap to expand)`
  //               : `No evidences provided`
  //           }</p>
  //         </hgroup>
  //         {
  //           report.evidences.length > 0
  //           && <ul
  //             className="grid gap-4 md:grid-cols-2 *:bg-surface-container *:rounded-2xl *:flex *:flex-col *:overflow-hidden *:border *:border-outline">
  //             {report.evidences.map(e =>
  //               <li key={e.id}>
  //                 <Link to={e.url}>
  //                   <div className="h-fit w-full">
  //                     <img className="w-full aspect-[1.78/1] object-cover" src={e.url}
  //                       alt={e.fileName} />
  //                   </div>
  //                   <div className="p-3 flex flex-col gap-1">
  //                     <span>
  //                       <h3 className="text-xs text-secondary font-semibold">{e.fileName}</h3>
  //                     </span>
  //                     <span className="text-2xs uppercase">
  //                       {`${e.type} · ${(e.size / (1024 * 1024)).toFixed(2)} MB`}
  //                     </span>
  //                     {/* <span className="truncate text-xs">Photographed live on-site by resident camera.</span> */}
  //                   </div>
  //                 </Link>
  //               </li>
  //             )}
  //           </ul>
  //         }
  //         <hgroup>
  //           <h2 className="font-serif text-secondary text-xl font-bold">Action History</h2>
  //           <p className="text-on-surface-low text-xs">Chronological updates from intake router and field teams</p>
  //         </hgroup>
  //         <ol>
  //           <li className="grid grid-cols-[auto_1fr] grid-rows-[auto_auto_auto]">
  //             <div className="max-w-fit row-span-3 mr-1 relative text-primary">
  //               <span className="inline-flex p-1 aspect-square border border-outline bg-surface-container rounded-full">
  //                 <LuUser />
  //               </span>
  //               <div className="bg-outline absolute w-px -z-1 mx-auto h-full translate-y-2 inset-0 transform"
  //                 aria-hidden="true"></div>
  //             </div>
  //             <hgroup className="flex gap-2 text-xs items-center">
  //               <h3 className="font-semibold text-secondary text-sm">Report submitted via WargaReport intake</h3>
  //               <span
  //                 className="inline-flex gap-1 items-center border border-outline px-2 py-1 rounded-full font-semibold">
  //                 <LuClock />

  //                 Submitted
  //               </span>
  //             </hgroup>
  //             <span className="flex text-xs flex-wrap font-semibold gap-1">{report.author?.fullName || 'Anon'}<time
  //               className="font-mono text-on-surface-low font-normal"
  //               dateTime={fromUnixTime(report.createdAt).toISOString()}>· {format(fromUnixTime(report.createdAt), 'MMM d, h:mm a')}</time></span>
  //             <span className="text-xs my-2 border border-outline p-4 rounded-2xl">Citizen attached evidences.</span>
  //           </li>
  //           <li className="grid grid-cols-[auto_1fr] grid-rows-[auto_auto_auto]">
  //             <div className="max-w-fit row-span-3 mr-1 relative text-primary">
  //               <span className="inline-flex p-1 aspect-square border border-outline bg-surface-container rounded-full">
  //                 <LuCpu />
  //               </span>
  //               <div className="bg-outline absolute w-px -z-1 mx-auto h-full inset-0 transform"
  //                 aria-hidden="true"></div>
  //             </div>
  //             <hgroup className="flex gap-2 text-xs items-center">
  //               <h3 className="font-semibold text-secondary text-sm">Verified by WargaReport & dispatched to Perumda PAM
  //                 JAYA</h3>
  //               <span
  //                 className="inline-flex gap-1 items-center border px-2 py-1 rounded-full font-semibold bg-success-container text-on-success-container border-on-success-container/25">
  //                 <LuInbox />
  //                 Received
  //               </span>
  //             </hgroup>
  //             <span className="flex text-xs flex-wrap font-semibold gap-1">WargaReport Civic Router <time dateTime="2026-11-06"
  //               className="font-mono text-on-surface-low font-normal">· Nov
  //               6, 05:12 PM GMT+7</time></span>
  //             <span className="text-xs my-2 border border-outline p-4 rounded-2xl">Priority: High. Clean water conservation
  //               target. 24h statutory countdown initiated.</span>
  //           </li>
  //           <li className="grid grid-cols-[auto_1fr] grid-rows-[auto_auto_auto]">
  //             <div className="max-w-fit row-span-3 mr-1 relative text-primary">
  //               <span className="inline-flex p-1 aspect-square border border-outline bg-surface-container rounded-full">
  //                 <LuShieldCheck />
  //               </span>
  //               <div className="bg-outline absolute w-px -z-1 mx-auto h-[90%] -translate-y-2 inset-0 transform"
  //                 aria-hidden="true" />
  //             </div>
  //             <hgroup className="flex gap-2 text-xs items-center">
  //               <h3 className="font-semibold text-secondary text-sm">Case accepted by Duty Triage Coordinator</h3>
  //               <span
  //                 className="inline-flex gap-1 items-center border px-2 py-1 rounded-full font-semibold bg-warning-container text-on-warning-container border-on-warning-container/25">
  //                 <LuSearch />
  //                 In review
  //               </span>
  //             </hgroup>
  //             <span className="flex text-xs flex-wrap font-semibold gap-1">Hendra Kurniawan <time dateTime="2026-11-06"
  //               className="font-mono text-on-surface-low font-normal">· Nov
  //               6, 06:39 PM GMT+7</time></span>
  //             <span className="text-xs my-2 border border-outline p-4 rounded-2xl">Dispatched secondary valve isolation
  //               team
  //               from Cilandak
  //               maintenance station.</span>
  //           </li>
  //         </ol>
  //       </div>
  //       <div className="mx-auto max-w-86">
  //         <aside className="bg-surface-container p-6 rounded-2xl border border-outline">
  //           <hgroup className="font-mono uppercase flex flex-col gap-2 pb-4 border-b border-outline">
  //             <span className="text-on-surface-low text-xs font-medium">Tracking Code</span>
  //             <h2 className="text-xl font-semibold text-primary">{report.id}</h2>
  //           </hgroup>
  //           <ul
  //             className="flex flex-col gap-4 pt-4 [&_h3]:text-2xs [&_h3]:font-mono [&_h3]:text-on-surface-low [&_h3]:uppercase [&_p]:text-secondary [&_p]:text-xs [&_p]:font-semibold">
  //             <li>
  //               <h3>Assigned Authority</h3>
  //               <p>AGENCY PLACEHOLDER</p>
  //             </li>
  //             <li>
  //               <h3>Category</h3>
  //               <p>{REPORT_CATEGORIES[report.cat].label}</p>
  //             </li>
  //             <li>
  //               <h3>Location</h3>
  //               <p>
  //                 {`${report.address}`} · <span className='capitalize'>{report.area}</span>
  //               </p>
  //             </li>
  //             <li>
  //               <h3>Reported</h3>
  //               <p>{format(fromUnixTime(report.createdAt), 'MMM d, yyyy')}</p>
  //             </li>
  //             <li>
  //               <h3>Reported By</h3>
  //               <p>{report.author?.fullName || 'Anon'}</p>
  //             </li>
  //             <li>
  //               <h3>Field Officer</h3>
  //               <p className="flex flex-col gap-2">
  //                 <span>
  //                   Hendra Kurniawan
  //                 </span>
  //                 <span className="font-mono text-on-surface-low text-2xs font-normal">
  //                   Tim Reaksi AGENCY
  //                 </span>
  //               </p>
  //             </li>
  //           </ul>
  //           <div className="flex mt-6 pt-4 border-t border-outline h-fit">
  //             <Link to={paths.newReport}
  //               className="bg-primary text-xs text-on-primary rounded-full md:w-full text-center px-4 py-2 font-semibold">Report
  //               similar issue
  //               nearby
  //             </Link>
  //           </div>
  //         </aside>
  //       </div>
  //     </div>
  //   </main>
  // )
}

export default ReportDetailPage