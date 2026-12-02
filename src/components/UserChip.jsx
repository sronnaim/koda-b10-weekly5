/**
 * @typedef {Object} UserChipProps
 * @property {any} user
 */

import { LuChevronDown, LuChevronUp, LuLogOut, LuUser } from "react-icons/lu"
import { Link, useNavigate } from "react-router"
import { paths } from "../app/paths"
import { useState } from "react"
import { logout } from "../features/session/session.api"
import { useCurrentUser, useSessionToken } from "../features/session/session.hooks"
import { flip, useFloating } from "@floating-ui/react"

/**
 * 
 * @param {UserChipProps} props 
 */
function UserChip() {
  const user = useCurrentUser()
  const token = useSessionToken()
  const navigate = useNavigate()

  const [expanded, setExpanded] = useState(false)

  const initial = user.fullName.split(' ').length > 1 ? user.fullName.split(' ').splice(0, 2).reduce((prev, c) => `${prev}${c[0]}`, '') : user.fullName[0]
  const ava = user.avatar

  function handleExpand() {
    setExpanded(!expanded)
  }

  async function handleLogout() {
    try {
      await logout(token)
      window.alert("You've been logged out!")
    } catch (err) {
      console.error(err)
      window.alert('Whoops, something happened!')
      window.alert("You've been logged out anyway.")
    } finally {
      navigate('/')
    }
  }

  function handleBlur(e) {
    if (!e.currentTarget.contains(e.relatedTarget)) setExpanded(false)
  }

  const { refs, floatingStyles } = useFloating({
    middleware: [flip()]
  })

  return (
    <div onBlur={handleBlur}>
      <button ref={refs.setReference} className='text-2xs flex justify-between gap-2 items-center px-1.5 py-0.5 border border-outline rounded-full' onClick={handleExpand}>
        {ava
          ? <img src={ava} alt="Profile image preview" className="h-6 w-6 rounded-full object-cover overflow-hidden" />
          : <span className='w-6 h-6 flex items-center justify-center row-span-2 bg-success-container text-on-success-container border border-on-succes-container/25 rounded-full font-semibold uppercase'>{initial}</span>
        }
        <span className='flex flex-col items-start justify-center'>
          <span className='font-semibold text-secondary'>{user.fullName}</span>
          <span className='capitalize text-primary font-mono text-start'>{user.role}</span>
        </span>
        {expanded ? <LuChevronUp size={8} /> : <LuChevronDown size={8} />}
      </button>
      {
        expanded &&
        <div ref={refs.setFloating} style={floatingStyles} id='chip-menu' className='grid px-3 *:not-last:border-b *:not-last:border-outline *:py-2 overflow-hidden text-2xs rounded-lg border border-outline bg-surface-container'>
          <div className='grid'>
            <span className='font-semibold text-secondary'>{user.fullName}</span>
            <span className='font-mono text-on-surface-low'>{user.email}</span>
          </div>
          <div className='flex gap-2 items-center'>
            <LuUser size={10} />
            <Link to={paths.myComplaints}>My Filed Reports</Link>
          </div>
          <div className='flex gap-2 items-center text-danger'>
            <LuLogOut size={10} />
            <Link to={paths.home} onClick={handleLogout}>Sign Out</Link>
          </div>
        </div>
      }
    </div>
  )
}

export default UserChip