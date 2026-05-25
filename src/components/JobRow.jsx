import { useState } from 'react'
import StatusBadge from './StatusBadge'
import ConfirmDialog from './ConfirmDialog'
import { formatDate, truncate } from '../utils/helpers'

export default function JobRow({ job, index, onEdit, onArchive, onDelete }) {
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [archiving, setArchiving] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const isArchived = job.archived === 'true'

  const handleArchive = async () => {
    setArchiving(true)
    try { await onArchive(job.id) } finally { setArchiving(false) }
  }

  const handleDelete = async () => {
    setDeleting(true)
    try { await onDelete(job.id) } finally { setDeleting(false) }
  }

  return (
    <>
      <tr className={`border-b border-slate-800 hover:bg-slate-800/50 transition-colors ${isArchived ? 'opacity-50' : ''}`}>
        <td className="px-3 py-2 text-slate-500 text-xs tabular-nums">{index}</td>
        <td className="px-3 py-2 font-medium text-slate-100 text-sm">
          {job.jobLink ? (
            <a href={job.jobLink} target="_blank" rel="noopener noreferrer" className="hover:text-indigo-400 underline underline-offset-2">
              {job.company}
            </a>
          ) : job.company}
        </td>
        <td className="px-3 py-2 text-sm text-slate-200">{job.role}</td>
        <td className="px-3 py-2 text-sm text-slate-400">{job.location || '—'}</td>
        <td className="px-3 py-2"><StatusBadge status={job.status} /></td>
        <td className="px-3 py-2 text-sm text-slate-300">{truncate(job.referralContact, 25)}</td>
        <td className="px-3 py-2 text-sm text-slate-400 whitespace-nowrap">{formatDate(job.applyDate)}</td>
        <td className="px-3 py-2 text-sm text-slate-400">{job.salary || '—'}</td>
        <td className="px-3 py-2 text-sm text-slate-400 max-w-xs" title={job.notes}>{truncate(job.notes, 60)}</td>
        <td className="px-3 py-2">
          <div className="flex items-center gap-1">
            <ActionBtn onClick={() => onEdit(job)} title="Edit" disabled={false}>✏️</ActionBtn>
            <ActionBtn onClick={handleArchive} title="Archive" disabled={archiving || isArchived}>
              {archiving ? <MiniSpinner /> : '📦'}
            </ActionBtn>
            <ActionBtn onClick={() => setConfirmDelete(true)} title="Delete" disabled={deleting}>🗑️</ActionBtn>
          </div>
        </td>
      </tr>

      {confirmDelete && (
        <ConfirmDialog
          message={`Delete "${job.company} — ${job.role}"? This cannot be undone.`}
          loading={deleting}
          onConfirm={handleDelete}
          onCancel={() => setConfirmDelete(false)}
        />
      )}
    </>
  )
}

function ActionBtn({ onClick, title, disabled, children }) {
  return (
    <button
      onClick={onClick}
      title={title}
      disabled={disabled}
      className="p-1 rounded hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-base leading-none"
    >
      {children}
    </button>
  )
}

function MiniSpinner() {
  return (
    <svg className="animate-spin h-3 w-3 text-slate-400" viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
    </svg>
  )
}
