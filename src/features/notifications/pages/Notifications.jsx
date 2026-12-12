import { Link } from "react-router"
import StatusBadge from "../../../components/ui/StatusBadge"
import { paths } from "../../../app/paths"
import { LuArrowRight, LuCheck } from "react-icons/lu"

function Notifications() {
  return (
    <main className="max-w-272 mt-10 md:mt-16 container grow mx-auto px-4">
      <div>
        <div className="flex flex-col gap-4 pb-4 border-b border-outline">
          <div className="flex justify-between flex-wrap items-center">
            <hgroup
              className="grid md:grid-cols-[1fr_auto] gap-4 *:first:text-xs sm:*:first:col-span-2 *:first:text-on-surface-low *:first:font-mono *:first:font-medium *:first:uppercase">
              <p>Alerts & Activity</p>
              <h1 className="font-serif text-secondary font-semibold text-4xl truncate">Notifications</h1>
            </hgroup>
            <button className="text-sm font-semibold text-primary inline-flex items-center gap-2"><LuCheck />Mark all as read</button>
          </div>
          <h2 className="sr-only">Notifications</h2>
          <form className="flex flex-wrap items-center gap-2">
            <legend className="text-sm uppercase font-mono text-on-surface-low text-medium">Filter:</legend>
            <div className="text-xs font-medium *:px-2.5 *:py-1.5 *:has-checked:bg-primary *:has-checked:text-on-primary *:border *:border-outline *:text-on-surface *:bg-surface-container *:rounded-full flex flex-wrap gap-2">
              <label className="has-focus-visible:outline-2 has-focus-visible:outline-primary">
                All
                <input type="radio" className="sr-only" name="filter" value={"all"} defaultChecked />
              </label>
              <label className="has-focus-visible:outline-2 has-focus-visible:outline-primary">
                Unread
                <input type="radio" className="sr-only" name="filter" value={"unread"} />
              </label>
              <label className="has-focus-visible:outline-2 has-focus-visible:outline-primary">
                Status
                <input type="radio" className="sr-only" name="filter" value={"status"} />
              </label>
              <label className="has-focus-visible:outline-2 has-focus-visible:outline-primary">
                Replies
                <input type="radio" className="sr-only" name="filter" value={"replies"} />
              </label>
            </div>
          </form>
        </div>
        <div className="grid gap-4 sm:grid-cols-[2fr_3fr] py-6">
          <ol className="text-sm bg-surface-container rounded-2xl border border-outline h-72 overflow-scroll" tabIndex={-1}>
            <li className="relative h-24 has-checked:bg-success-container group before:content-[' '] before:absolute before:h-full before:w-1 has-focus-visible:before:bg-primary has-checked:before:bg-primary ">
              <label className="cursor-pointer">
                <div className="grid p-4">
                  <span className="flex justify-between font-mono">
                    <span className="text-primary truncate">CMP-2026-9472</span>
                    <span className="truncate">04:41 PM</span>
                  </span>
                  <span className="font-semibold text-secondary truncate">Report received — verification pending</span>
                  <span className="text-on-surface-low truncate">Status Change</span>
                  <input className="sr-only" type="radio" name="notif" value={"1"} />
                </div>
              </label>
            </li>
            <li className="relative h-24 has-checked:bg-success-container group before:content-[' '] before:absolute before:h-full before:w-1 has-focus-visible:before:bg-primary has-checked:before:bg-primary ">
              <label className="cursor-pointer">
                <div className="grid p-4">
                  <span className="flex justify-between font-mono">
                    <span className="text-primary truncate">CMP-2026-9472</span>
                    <span className="truncate">04:41 PM</span>
                  </span>
                  <span className="font-semibold text-secondary truncate">Report received — verification pending</span>
                  <span className="text-on-surface-low truncate">Status Change</span>
                  <input className="sr-only" type="radio" name="notif" value={"2"} />
                </div>
              </label>
            </li>
            <li className="relative h-24 has-checked:bg-success-container group before:content-[' '] before:absolute before:h-full before:w-1 has-focus-visible:before:bg-primary has-checked:before:bg-primary ">
              <label className="cursor-pointer">
                <div className="grid p-4">
                  <span className="flex justify-between font-mono">
                    <span className="text-primary truncate">CMP-2026-9472</span>
                    <span className="truncate">04:41 PM</span>
                  </span>
                  <span className="font-semibold text-secondary truncate ">Report received — verification pending</span>
                  <span className="text-on-surface-low truncate">Status Change</span>
                  <input className="sr-only" type="radio" name="notif" value={"3"} />
                </div>
              </label>
            </li>
            <li className="relative h-24 has-checked:bg-success-container group before:content-[' '] before:absolute before:h-full before:w-1 has-focus-visible:before:bg-primary has-checked:before:bg-primary ">
              <label className="cursor-pointer">
                <div className="grid p-4">
                  <span className="flex justify-between font-mono">
                    <span className="text-primary truncate">CMP-2026-9472</span>
                    <span className="truncate">04:41 PM</span>
                  </span>
                  <span className="font-semibold text-secondary truncate ">Report received — verification pending</span>
                  <span className="text-on-surface-low truncate">Status Change</span>
                  <input className="sr-only" type="radio" name="notif" value={"4"} />
                </div>
              </label>
            </li>
          </ol>
          <article className="bg-surface-container rounded-2xl border border-outline p-6 grid gap-4">
            <hgroup className="border-b border-outline pb-4">
              <span className="flex flex-wrap justify-between">
                <span className="font-mono font-font-medium text-xs uppercase">Incident Reference</span>
                <StatusBadge status="submitted" />
              </span>
              <h3 className="font-semibold font-mono text-primary text-lg">
                CMP-2026-9472
              </h3>
            </hgroup>
            <div className="text-sm">
              <h4 className="text-xl font-serif text-secondary font-semibold">Report received - verification pending</h4>
              <time className="font-mono text-on-surface-low" dateTime="">Dispatched Oct 30, 04:41 PM GMT+7</time>
              <p className="bg-surface p-4 rounded-xl border border-outline mt-4 text-secondary">Your report CMP-2026-9472 is queued for WargaReport evidence verification. Proposed
                bureau: Dinas Pertamanan dan Hutan Kota DKI Jakarta. The SLA countdown starts once
                the report is routed.</p>
            </div>
            <Link to={paths.home} className="inline-flex gap-2 items-center w-fit bg-primary text-xs font-semibold rounded-full text-on-primary py-2 px-4">Open complaint tracking record <LuArrowRight /></Link>
          </article>
        </div>
      </div>
    </main>
  )
}

export default Notifications