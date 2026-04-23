import React, { useEffect, useState } from 'react'
import { Hash, MessageSquare, Clock, Send, RefreshCw, Link2, CheckCircle2, AlertTriangle } from 'lucide-react'
import { getSlackStatus, reconnectSlack } from '../api/mockApi'
import StatusBadge from '../components/StatusBadge'
import StatCard from '../components/StatCard'

function formatTime(iso) {
  if (!iso) return '—'
  return new Date(iso).toLocaleString('en-US', {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
  })
}

export default function SlackStatus() {
  const [slack, setSlack] = useState(null)
  const [loading, setLoading] = useState(true)
  const [reconnecting, setReconnecting] = useState(false)
  const [reconnected, setReconnected] = useState(false)

  useEffect(() => {
    getSlackStatus().then((s) => {
      setSlack(s)
      setLoading(false)
    })
  }, [])

  const handleReconnect = async () => {
    setReconnecting(true)
    setReconnected(false)
    await reconnectSlack()
    const s = await getSlackStatus()
    setSlack(s)
    setReconnecting(false)
    setReconnected(true)
    setTimeout(() => setReconnected(false), 3000)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-48">
        <RefreshCw size={22} className="text-brand-400 animate-spin" />
      </div>
    )
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="page-title">Slack Status</h1>
        <p className="text-muted mt-0.5">Monitor your Slack integration and digest delivery.</p>
      </div>

      {/* Reconnect success */}
      {reconnected && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-sm animate-slide-up">
          <CheckCircle2 size={15} />
          Slack reconnected successfully!
        </div>
      )}

      {/* Connection card */}
      <div className="card">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-4">
            {/* Slack logo placeholder */}
            <div className="w-12 h-12 rounded-xl bg-[#4a154b]/30 border border-[#4a154b]/50 flex items-center justify-center">
              <Hash size={22} className="text-[#e01e5a]" />
            </div>
            <div>
              <h3 className="section-title">{slack.workspace}</h3>
              <p className="text-sm text-gray-400">{slack.channel}</p>
              <div className="mt-1">
                <StatusBadge status={slack.connected ? 'connected' : 'disconnected'} />
              </div>
            </div>
          </div>
          <button
            id="reconnect-slack-btn"
            onClick={handleReconnect}
            disabled={reconnecting}
            className="btn-secondary"
          >
            <Link2 size={15} className={reconnecting ? 'animate-spin' : ''} />
            {reconnecting ? 'Reconnecting…' : 'Reconnect'}
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard icon={Send}          label="Messages Sent"  value={slack.messagesSent}     color="brand" />
        <StatCard icon={Clock}         label="Last Posted"    value={formatTime(slack.lastPosted).split(',')[0]} sub={formatTime(slack.lastPosted)} color="emerald" />
        <StatCard icon={MessageSquare} label="Channel"        value={slack.channel}           color="sky" />
      </div>

      {/* Details table */}
      <div className="card">
        <h3 className="section-title mb-4">Connection Details</h3>
        <div className="space-y-0 divide-y divide-gray-800">
          {[
            { label: 'Workspace',       value: slack.workspace },
            { label: 'Channel',         value: slack.channel },
            { label: 'Connection',      value: <StatusBadge status={slack.connected ? 'connected' : 'disconnected'} /> },
            { label: 'Last Post Time',  value: formatTime(slack.lastPosted) },
            { label: 'Messages Sent',   value: `${slack.messagesSent} total` },
          ].map(({ label, value }) => (
            <div key={label} className="flex items-center justify-between py-3 gap-4">
              <span className="text-sm text-gray-500">{label}</span>
              <span className="text-sm text-gray-200 font-medium text-right">{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Not connected warning */}
      {!slack.connected && (
        <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-300 text-sm">
          <AlertTriangle size={17} className="shrink-0 mt-0.5" />
          <div>
            <p className="font-medium">Slack is disconnected</p>
            <p className="text-amber-400/70 text-xs mt-0.5">Digests will not be delivered until you reconnect.</p>
          </div>
        </div>
      )}
    </div>
  )
}
