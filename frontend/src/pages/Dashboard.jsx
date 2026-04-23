import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, CheckCircle2, Clock, Zap, ArrowRight, RefreshCw } from 'lucide-react'
import StatCard from '../components/StatCard'
import StatusBadge from '../components/StatusBadge'
import { getStatus, getDigest, getEmails } from '../api/mockApi'

function formatTime(iso) {
  if (!iso) return '—'
  return new Date(iso).toLocaleString('en-US', {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
  })
}

export default function Dashboard() {
  const [status, setStatus] = useState(null)
  const [digest, setDigest] = useState(null)
  const [emailCount, setEmailCount] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getStatus(), getDigest(), getEmails()]).then(([s, d, e]) => {
      setStatus(s)
      setDigest(d)
      setEmailCount(e.total)
      setLoading(false)
    })
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex flex-col items-center gap-3">
          <RefreshCw size={24} className="text-brand-400 animate-spin" />
          <p className="text-sm text-gray-500">Loading dashboard…</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page header */}
      <div>
        <h1 className="page-title">Dashboard</h1>
        <p className="text-muted mt-1">Monitor your email digest pipeline at a glance.</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          icon={Zap}
          label="System Status"
          value={status?.status === 'idle' ? 'Idle' : status?.status === 'running' ? 'Running' : 'Error'}
          sub="Pipeline status"
          color={status?.status === 'running' ? 'amber' : 'brand'}
        />
        <StatCard
          icon={Mail}
          label="Emails Processed"
          value={status?.processedEmails ?? 0}
          sub="Last run"
          color="sky"
        />
        <StatCard
          icon={CheckCircle2}
          label="Total Fetched"
          value={emailCount}
          sub="In current batch"
          color="emerald"
        />
        <StatCard
          icon={Clock}
          label="Last Run"
          value={status?.lastRun ? new Date(status.lastRun).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) : '—'}
          sub={formatTime(status?.lastRun)}
          color="amber"
        />
      </div>

      {/* Status bar */}
      <div className="card flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-400">Pipeline:</span>
          <StatusBadge status={status?.status ?? 'idle'} />
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-400">Automation:</span>
          <StatusBadge status={status?.automationEnabled ? 'enabled' : 'disabled'} />
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-400">Last run:</span>
          <span className="text-sm text-gray-300">{formatTime(status?.lastRun)}</span>
        </div>
        <Link to="/controls" className="ml-auto btn-primary text-xs py-2 px-3">
          Run Digest <ArrowRight size={13} />
        </Link>
      </div>

      {/* Latest digest preview */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="section-title">Latest Digest Preview</h3>
          <span className="text-xs text-gray-500">
            {digest?.generatedAt ? formatTime(digest.generatedAt) : '—'}
          </span>
        </div>
        <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 max-h-72 overflow-y-auto">
          <pre className="text-sm text-gray-300 whitespace-pre-wrap font-mono leading-relaxed">
            {digest?.digest ?? 'No digest available yet.'}
          </pre>
        </div>
        <div className="mt-4 flex justify-end">
          <Link to="/emails" className="btn-secondary text-xs py-1.5 px-3">
            View All Emails <ArrowRight size={13} />
          </Link>
        </div>
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { to: '/emails',   label: 'View Emails',    desc: 'Browse summarized emails',   icon: Mail },
          { to: '/controls', label: 'Run Controls',   desc: 'Trigger and manage digests', icon: Zap },
          { to: '/slack',    label: 'Slack Status',   desc: 'Check channel & last post',  icon: CheckCircle2 },
        ].map(({ to, label, desc, icon: Icon }) => (
          <Link key={to} to={to} className="card-hover group flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-brand-500/10 border border-brand-500/20 flex items-center justify-center shrink-0">
              <Icon size={15} className="text-brand-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-200 group-hover:text-brand-400 transition-colors">{label}</p>
              <p className="text-xs text-gray-500 mt-0.5">{desc}</p>
            </div>
            <ArrowRight size={14} className="ml-auto text-gray-600 group-hover:text-brand-400 transition-colors mt-0.5" />
          </Link>
        ))}
      </div>
    </div>
  )
}
