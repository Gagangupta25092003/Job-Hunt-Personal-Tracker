import { STATUS_COLORS } from '../utils/constants'

export default function StatusBadge({ status }) {
  const cls = STATUS_COLORS[status] || 'bg-slate-700 text-slate-400 border border-slate-600'
  return (
    <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium whitespace-nowrap ${cls}`}>
      {status}
    </span>
  )
}
