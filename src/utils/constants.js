export const STATUS_LIST = [
  'To Apply',
  'Find Referrals',
  'Applied',
  'Interview Call',
  'Archived',
]

export const STATUS_COLORS = {
  'To Apply': 'bg-blue-900 text-blue-300 border border-blue-700',
  'Find Referrals': 'bg-purple-900 text-purple-300 border border-purple-700',
  'Applied': 'bg-amber-900 text-amber-300 border border-amber-700',
  'Interview Call': 'bg-green-900 text-green-300 border border-green-700',
  'Archived': 'bg-slate-700 text-slate-400 border border-slate-600',
}

export const SORT_OPTIONS = [
  { value: 'createdAt', label: 'Date Added' },
  { value: 'applyDate', label: 'Apply Date' },
  { value: 'company', label: 'Company (A–Z)' },
]
