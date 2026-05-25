import JobRow from './JobRow'

const HEADERS = ['#', 'Company', 'Role', 'Location', 'Status', 'Referral Contact', 'Apply Date', 'Salary', 'Notes', 'Actions']

export default function JobTable({ jobs, loading, error, filters, onEdit, onArchive, onDelete, onAddJob, onRetry }) {
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-3 text-slate-400">
        <svg className="animate-spin h-8 w-8 text-indigo-500" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
        </svg>
        <span className="text-sm">Fetching your jobs…</span>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4 text-slate-400">
        <p className="text-red-400 text-sm">
          {error === 'rate_limit'
            ? 'Too many requests. Wait a moment and try again.'
            : 'Failed to load jobs. Check your SheetDB URL in .env'}
        </p>
        <button onClick={onRetry} className="px-4 py-2 text-sm bg-slate-700 hover:bg-slate-600 rounded text-slate-200">
          Retry
        </button>
      </div>
    )
  }

  if (jobs.length === 0) {
    const hasFilters = filters.search || filters.status || filters.showArchived
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-3 text-slate-400 text-sm">
        {hasFilters ? 'No jobs match your filters.' : (
          <>
            <span>No jobs tracked yet.</span>
            <button onClick={onAddJob} className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded text-sm">
              + Add Job
            </button>
          </>
        )}
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-700 bg-slate-800/80">
            {HEADERS.map((h) => (
              <th key={h} className="px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wide whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {jobs.map((job, i) => (
            <JobRow
              key={job.id}
              job={job}
              index={i + 1}
              onEdit={onEdit}
              onArchive={onArchive}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}
