import { cva } from 'class-variance-authority'
import { LuArchive, LuCircleAlert, LuCircleCheckBig, LuClock, LuInbox, LuSearch, LuUserCheck } from 'react-icons/lu'
import { cn } from '../../utils/cn'

const ICONS = {
  "submitted": LuClock,
  "received": LuInbox,
  "in-review": LuSearch,
  "assigned": LuUserCheck,
  "awaiting-info": LuCircleAlert,
  "resolved": LuCircleCheckBig,
  "closed": LuArchive,
}

const TEXTS = {
  "submitted": 'Submitted',
  "received": 'Received',
  "in-review": "In review",
  "assigned": "Assigned",
  "awaiting-info": "Awaiting your info",
  "resolved": "Resolved",
  "closed": "Closed",
}

const variants = cva(
  "inline-flex items-center border font-semibold rounded-full",
  {
    variants: {
      variant: {
        submitted: 'text-on-surface bg-surface border-outline',
        received: 'text-on-success-container bg-success-container border-on-success-container/25',
        "in-review": "text-on-warning-container bg-warning-container border-on-warning-container/25",
        assigned: "text-on-info-container bg-info-container border-on-info-container/25",
        "awaiting-info": "text-on-warning-container bg-warning-container border-on-warning-container/25",
        resolved: 'text-on-success-container bg-success-container border-on-success-container/25',
        closed: 'text-on-surface bg-surface border-outline',
      },
      size: {
        sm: 'text-2xs px-2 py-0.5 gap-1',
        md: 'text-xs px-3 py-1 gap-1.5',
        lg: 'text-sm px-4 py-2 gap-2',
      }
    },
    defaultVariants: {
      variant: 'submitted',
      size: 'md'
    }
  }
)

/**
 * @typedef {Object} StatusBadgeProps
 * @property {'submitted' | 'received' | 'in-review' | 'assigned' | 'awaiting-info' | 'resolved' | 'closed'} [status] 
 * @property {'sm'| 'md' | 'lg'} [size]
 * @property {string} [className]
 */


/**
 * @param {StatusBadgeProps} props
 */
function StatusBadge({ status, size, className }) {
  const Icon = ICONS[status]

  return (
    <span className={cn(variants({ variant: status, size }), className)}>
      <Icon />
      {TEXTS[status]}
    </span>
  )
}

export default StatusBadge