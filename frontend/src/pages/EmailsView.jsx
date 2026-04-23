import React, { useEffect, useState } from 'react'
import { Search, RefreshCw, Mail } from 'lucide-react'
import EmailCard from '../components/EmailCard'
import { getEmails, refreshEmails } from '../api/mockApi'

const CATEGORIES = ['All', 'Development', 'Finance', 'Productivity', 'Security', 'Newsletter', 'HR']

export default function EmailsView() {
  const [emails, setEmails] = useState([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    getEmails().then(({ emails }) => {
      setEmails(emails)
      setLoading(false)
    })
  }, [])

  const handleRefresh = async () => {
    setRefreshing(true)
    const { emails } = await refreshEmails()
    setEmails(emails)
    setRefreshing(false)
  }

  const filtered = emails.filter((e) => {
    const matchSearch =
      e.subject.toLowerCase().includes(search.toLowerCase()) ||
      e.senderName.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'All' || e.category === filter
    return matchSearch && matchFilter
  })

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="page-title">Emails</h1>
          <p className="text-muted mt-0.5">{emails.length} summarized emails from last fetch</p>
        </div>
        <button
          id="refresh-emails-btn"
          onClick={handleRefresh}
          disabled={refreshing}
          className="btn-secondary"
        >
          <RefreshCw size={15} className={refreshing ? 'animate-spin' : ''} />
          {refreshing ? 'Refreshing…' : 'Refresh'}
        </button>
      </div>

      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            id="email-search"
            type="text"
            placeholder="Search by subject or sender…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-9"
          />
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150
                ${filter === cat
                  ? 'bg-brand-600 text-white shadow-sm shadow-brand-600/30'
                  : 'bg-gray-800 text-gray-400 hover:text-gray-200 hover:bg-gray-700 border border-gray-700'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Email list */}
      {loading ? (
        <div className="flex items-center justify-center h-48">
          <RefreshCw size={22} className="text-brand-400 animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="card flex flex-col items-center justify-center py-16 text-center">
          <Mail size={36} className="text-gray-700 mb-3" />
          <p className="text-gray-400 font-medium">No emails found</p>
          <p className="text-xs text-gray-600 mt-1">Try adjusting your search or filter</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((email) => (
            <EmailCard key={email.id} email={email} />
          ))}
        </div>
      )}
    </div>
  )
}
