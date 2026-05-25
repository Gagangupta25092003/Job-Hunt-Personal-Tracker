import { STATUS_LIST, SORT_OPTIONS } from '../utils/constants'

export default function FilterBar({ filters, setFilters, onAddJob }) {
  const update = (key, val) => setFilters((f) => ({ ...f, [key]: val }))

  return (
    <div className="flex flex-wrap items-center gap-2 px-4 py-3 bg-slate-800 border-b border-slate-700">
      <input
        type="text"
        placeholder="Search company or role…"
        value={filters.search}
        onChange={(e) => update('search', e.target.value)}
        className="bg-slate-700 border border-slate-600 rounded px-3 py-1.5 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-slate-400 w-48"
      />

      <select
        value={filters.status}
        onChange={(e) => update('status', e.target.value)}
        className="bg-slate-700 border border-slate-600 rounded px-3 py-1.5 text-sm text-slate-200 focus:outline-none focus:border-slate-400"
      >
        <option value="">All Statuses</option>
        {STATUS_LIST.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>

      <label className="flex items-center gap-2 text-sm text-slate-400 cursor-pointer select-none">
        <div
          onClick={() => update('showArchived', !filters.showArchived)}
          className={`relative w-9 h-5 rounded-full transition-colors ${filters.showArchived ? 'bg-indigo-600' : 'bg-slate-600'}`}
        >
          <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${filters.showArchived ? 'translate-x-4' : 'translate-x-0'}`} />
        </div>
        Show Archived
      </label>

      <select
        value={filters.sortBy}
        onChange={(e) => update('sortBy', e.target.value)}
        className="bg-slate-700 border border-slate-600 rounded px-3 py-1.5 text-sm text-slate-200 focus:outline-none focus:border-slate-400"
      >
        {SORT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>

      <button
        onClick={() => update('sortDir', filters.sortDir === 'asc' ? 'desc' : 'asc')}
        className="bg-slate-700 border border-slate-600 rounded px-2 py-1.5 text-slate-300 hover:bg-slate-600 text-sm"
        title="Toggle sort direction"
      >
        {filters.sortDir === 'asc' ? '↑' : '↓'}
      </button>

      <div className="ml-auto">
        <button
          onClick={onAddJob}
          className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-4 py-1.5 rounded flex items-center gap-1"
        >
          + Add Job
        </button>
      </div>
    </div>
  )
}
