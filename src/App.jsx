import { useState, useEffect, useCallback } from 'react'
import { useJobs } from './hooks/useJobs'
import FilterBar from './components/FilterBar'
import JobTable from './components/JobTable'
import AddEditJobModal from './components/AddEditJobModal'

export default function App() {
  const { jobs, loading, error, addJob, updateJob, deleteJob, archiveJob, filters, setFilters, refetch } = useJobs()
  const [modal, setModal] = useState(null) // null | { mode: 'add' } | { mode: 'edit', job }
  const [toasts, setToasts] = useState([])

  const toast = useCallback((msg, type = 'success') => {
    const id = Date.now()
    setToasts((t) => [...t, { id, msg, type }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3000)
  }, [])

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'n' || e.key === 'N') {
        const tag = document.activeElement?.tagName
        if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
          setModal({ mode: 'add' })
        }
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  const handleSave = async (formData) => {
    if (modal.mode === 'add') {
      await addJob(formData)
      toast('Job added')
    } else {
      await updateJob(modal.job.id, formData)
      toast('Job updated')
    }
  }

  const handleArchive = async (id) => {
    await archiveJob(id)
    toast('Job archived')
  }

  const handleDelete = async (id) => {
    await deleteJob(id)
    toast('Job deleted')
  }

  return (
    <div className="min-h-screen bg-slate-900 font-sans">
      <header className="px-4 py-3 border-b border-slate-700 flex items-center justify-between bg-slate-800/60">
        <h1 className="text-slate-100 font-semibold text-lg tracking-tight">Job Tracker</h1>
        <span className="text-xs text-slate-500">{jobs.length} job{jobs.length !== 1 ? 's' : ''} shown</span>
      </header>

      <FilterBar
        filters={filters}
        setFilters={setFilters}
        onAddJob={() => setModal({ mode: 'add' })}
      />

      <JobTable
        jobs={jobs}
        loading={loading}
        error={error}
        filters={filters}
        onEdit={(job) => setModal({ mode: 'edit', job })}
        onArchive={handleArchive}
        onDelete={handleDelete}
        onAddJob={() => setModal({ mode: 'add' })}
        onRetry={refetch}
      />

      {modal && (
        <AddEditJobModal
          job={modal.mode === 'edit' ? modal.job : null}
          onSave={handleSave}
          onClose={() => setModal(null)}
        />
      )}

      <div className="fixed bottom-4 right-4 flex flex-col gap-2 z-50">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`px-4 py-2 rounded shadow-lg text-sm font-medium ${
              t.type === 'error' ? 'bg-red-700 text-white' : 'bg-slate-700 text-slate-100 border border-slate-600'
            }`}
          >
            {t.msg}
          </div>
        ))}
      </div>
    </div>
  )
}
