import { useState } from 'react'
import { STATUS_LIST } from '../utils/constants'

const EMPTY = {
  company: '',
  role: '',
  location: '',
  status: 'To Apply',
  referralContact: '',
  applyDate: '',
  jobLink: '',
  salary: '',
  notes: '',
}

export default function AddEditJobModal({ job, onSave, onClose }) {
  const isEdit = !!job
  const [form, setForm] = useState(isEdit ? { ...EMPTY, ...job } : { ...EMPTY })
  const [saving, setSaving] = useState(false)
  const [validationError, setValidationError] = useState('')

  const update = (key, val) => setForm((f) => ({ ...f, [key]: val }))

  const handleSave = async () => {
    if (!form.company.trim() || !form.role.trim()) {
      setValidationError('Company and Role are required.')
      return
    }
    setValidationError('')
    setSaving(true)
    try {
      await onSave(form)
      onClose()
    } catch {
      setValidationError('Something went wrong. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="bg-slate-800 border border-slate-700 rounded-lg w-full max-w-lg shadow-xl flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-700">
          <h2 className="text-slate-100 font-semibold text-base">{isEdit ? 'Edit Job' : 'Add Job'}</h2>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-300 text-xl leading-none">&times;</button>
        </div>

        <div className="overflow-y-auto px-5 py-4 flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Company *">
              <input value={form.company} onChange={(e) => update('company', e.target.value)} className={inputCls} />
            </Field>
            <Field label="Role *">
              <input value={form.role} onChange={(e) => update('role', e.target.value)} className={inputCls} />
            </Field>
            <Field label="Location">
              <input value={form.location} onChange={(e) => update('location', e.target.value)} className={inputCls} />
            </Field>
            <Field label="Status">
              <select value={form.status} onChange={(e) => update('status', e.target.value)} className={inputCls}>
                {STATUS_LIST.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </Field>
            <Field label="Referral Contact">
              <input value={form.referralContact} onChange={(e) => update('referralContact', e.target.value)} className={inputCls} />
            </Field>
            <Field label="Apply Date">
              <input type="date" value={form.applyDate} onChange={(e) => update('applyDate', e.target.value)} className={inputCls} />
            </Field>
            <Field label="Job Link">
              <input type="url" value={form.jobLink} onChange={(e) => update('jobLink', e.target.value)} className={inputCls} />
            </Field>
            <Field label="Salary">
              <input value={form.salary} onChange={(e) => update('salary', e.target.value)} className={inputCls} />
            </Field>
          </div>
          <Field label="Notes">
            <textarea
              rows={4}
              value={form.notes}
              onChange={(e) => update('notes', e.target.value)}
              className={`${inputCls} resize-none`}
            />
          </Field>

          {validationError && (
            <p className="text-red-400 text-sm">{validationError}</p>
          )}
        </div>

        <div className="flex justify-end gap-3 px-5 py-4 border-t border-slate-700">
          <button
            onClick={onClose}
            disabled={saving}
            className="px-4 py-2 text-sm rounded bg-slate-700 hover:bg-slate-600 text-slate-200 disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="px-4 py-2 text-sm rounded bg-indigo-600 hover:bg-indigo-500 text-white disabled:opacity-50 flex items-center gap-2"
          >
            {saving && <Spinner />}
            {saving ? 'Saving…' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs text-slate-400 font-medium">{label}</label>
      {children}
    </div>
  )
}

function Spinner() {
  return (
    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
    </svg>
  )
}

const inputCls = 'bg-slate-700 border border-slate-600 rounded px-3 py-1.5 text-sm text-slate-200 focus:outline-none focus:border-slate-400 w-full'
