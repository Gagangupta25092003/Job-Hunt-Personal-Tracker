import { useState, useEffect, useCallback } from 'react'
import { generateId, now } from '../utils/helpers'

const BASE_URL = import.meta.env.VITE_SHEETDB_URL

async function apiFetch(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (res.status === 429) {
    const err = new Error('rate_limit')
    err.status = 429
    throw err
  }
  if (!res.ok) {
    const err = new Error('api_error')
    err.status = res.status
    throw err
  }
  const text = await res.text()
  return text ? JSON.parse(text) : null
}

export function useJobs() {
  const [allJobs, setAllJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    showArchived: false,
    sortBy: 'createdAt',
    sortDir: 'desc',
  })

  const fetchJobs = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await apiFetch(`${BASE_URL}?sheet=jobs`)
      setAllJobs(Array.isArray(data) ? data : [])
    } catch (e) {
      setError(e.status === 429 ? 'rate_limit' : 'fetch_error')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchJobs()
  }, [fetchJobs])

  const addJob = useCallback(async (jobData) => {
    const job = {
      id: generateId(),
      company: '',
      role: '',
      location: '',
      status: 'To Apply',
      referralContact: '',
      applyDate: '',
      jobLink: '',
      salary: '',
      notes: '',
      archived: 'false',
      createdAt: now(),
      updatedAt: now(),
      ...jobData,
    }
    await apiFetch(BASE_URL, {
      method: 'POST',
      body: JSON.stringify({ data: job }),
    })
    await fetchJobs()
    return job
  }, [fetchJobs])

  const updateJob = useCallback(async (id, jobData) => {
    const updated = { ...jobData, updatedAt: now() }
    await apiFetch(`${BASE_URL}/id/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ data: updated }),
    })
    await fetchJobs()
  }, [fetchJobs])

  const deleteJob = useCallback(async (id) => {
    await apiFetch(`${BASE_URL}/id/${id}`, { method: 'DELETE' })
    await fetchJobs()
  }, [fetchJobs])

  const archiveJob = useCallback(async (id) => {
    await apiFetch(`${BASE_URL}/id/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ data: { archived: 'true', status: 'Archived', updatedAt: now() } }),
    })
    await fetchJobs()
  }, [fetchJobs])

  const jobs = allJobs
    .filter((j) => {
      if (!filters.showArchived && j.archived === 'true') return false
      if (filters.status && j.status !== filters.status) return false
      if (filters.search) {
        const q = filters.search.toLowerCase()
        if (
          !j.company?.toLowerCase().includes(q) &&
          !j.role?.toLowerCase().includes(q)
        ) return false
      }
      return true
    })
    .sort((a, b) => {
      const dir = filters.sortDir === 'asc' ? 1 : -1
      const key = filters.sortBy
      const av = a[key] || ''
      const bv = b[key] || ''
      return av < bv ? -dir : av > bv ? dir : 0
    })

  return { jobs, loading, error, addJob, updateJob, deleteJob, archiveJob, filters, setFilters, refetch: fetchJobs }
}
