import React, { useEffect, useState } from 'react'
import { PlayCircle, RefreshCw, CheckCircle2, XCircle, AlertCircle, ToggleLeft, ToggleRight, Loader2 } from 'lucide-react'
import { getStatus, runDigest, refreshEmails } from '../api/mockApi'
import StatusBadge from '../components/StatusBadge'

function formatTime(iso) {
  if (!iso) return '—'
  return new Date(iso).toLocaleString('en-US', {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
  })
}

export default function Controls() {
  const [status, setStatus] = useState(null)
  const [running, setRunning] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const [runResult, setRunResult] = useState(null) // { success, message }
  const [automation, setAutomation] = useState(true)

  useEffect(() => {
    getStatus().then((s) => {
      setStatus(s)
      setAutomation(s.automationEnabled)
    })
  }, [])

  const handleRun = async () => {
    setRunning(true)
    setRunResult(null)
    try {
      const result = await runDigest()
      setRunResult({ success: true, message: result.message })
      const s = await getStatus()
      setStatus(s)
    } catch {
      setRunResult({ success: false, message: 'Something went wrong. Please try again.' })
    } finally {
      setRunning(false)
    }
  }

  const handleRefresh = async () => {
    setRefreshing(true)
    await refreshEmails()
    setRefreshing(false)
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="page-title">Controls</h1>
        <p className="text-muted mt-0.5">Trigger pipeline runs and manage automation settings.</p>
      </div>

      {/* Run result banner */}
      {runResult && (
        <div className={`flex items-start gap-3 p-4 rounded-xl border text-sm animate-slide-up
          ${runResult.success
            ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300'
            : 'bg-red-500/10 border-red-500/25 text-red-300'
          }`}
        >
          {runResult.success
            ? <CheckCircle2 size={17} className="shrink-0 mt-0.5" />
            : <XCircle size={17} className="shrink-0 mt-0.5" />
          }
          <span>{runResult.message}</span>
          <button onClick={() => setRunResult(null)} className="ml-auto text-gray-500 hover:text-gray-300">
            <XCircle size={15} />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Run Digest */}
        <div className="card space-y-4">
          <div>
            <h3 className="section-title flex items-center gap-2">
              <PlayCircle size={17} className="text-brand-400" /> Run Digest Now
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              Fetch unread Gmail emails, summarize via Groq, and post to Slack.
            </p>
          </div>

          <div className="bg-gray-950 border border-gray-800 rounded-lg p-4 space-y-2 text-xs text-gray-400 font-mono">
            <div className="flex items-center gap-2">
              <span className="text-brand-400">①</span> Fetch unread emails from Gmail
            </div>
            <div className="flex items-center gap-2">
              <span className="text-brand-400">②</span> Summarize with Groq (LangChain)
            </div>
            <div className="flex items-center gap-2">
              <span className="text-brand-400">③</span> Post digest to #email-digest (Slack)
            </div>
          </div>

          <button
            id="run-digest-btn"
            onClick={handleRun}
            disabled={running}
            className="btn-primary w-full justify-center py-3"
          >
            {running
              ? <><Loader2 size={16} className="animate-spin" /> Running Pipeline…</>
              : <><PlayCircle size={16} /> Run Digest Now</>
            }
          </button>

          {running && (
            <div className="flex items-center gap-2 text-xs text-amber-400 animate-pulse">
              <AlertCircle size={13} />
              Summarizing emails with Groq… this may take a moment
            </div>
          )}
        </div>

        {/* Status + Refresh */}
        <div className="space-y-5">
          <div className="card space-y-4">
            <h3 className="section-title flex items-center gap-2">
              <RefreshCw size={17} className="text-sky-400" /> Refresh Emails
            </h3>
            <p className="text-xs text-gray-500">Re-fetch unread emails from Gmail without running the full pipeline.</p>
            <button
              id="refresh-emails-ctrl-btn"
              onClick={handleRefresh}
              disabled={refreshing}
              className="btn-secondary w-full justify-center"
            >
              <RefreshCw size={15} className={refreshing ? 'animate-spin' : ''} />
              {refreshing ? 'Refreshing…' : 'Refresh Emails'}
            </button>
          </div>

          {/* Automation toggle */}
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="section-title text-sm">Automation</h3>
                <p className="text-xs text-gray-500 mt-0.5">Run digest automatically on schedule</p>
              </div>
              <button
                id="automation-toggle"
                onClick={() => setAutomation((a) => !a)}
                className="transition-colors duration-200"
              >
                {automation
                  ? <ToggleRight size={36} className="text-brand-500" />
                  : <ToggleLeft size={36} className="text-gray-600" />
                }
              </button>
            </div>
            <div className="mt-3 pt-3 border-t border-gray-800">
              <StatusBadge status={automation ? 'enabled' : 'disabled'} />
            </div>
          </div>
        </div>
      </div>

      {/* Current status */}
      {status && (
        <div className="card">
          <h3 className="section-title mb-4">Pipeline Status</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Status', value: <StatusBadge status={status.status} /> },
              { label: 'Last Run', value: formatTime(status.lastRun) },
              { label: 'Processed', value: `${status.processedEmails} emails` },
              { label: 'Automation', value: <StatusBadge status={status.automationEnabled ? 'enabled' : 'disabled'} size="sm" /> },
            ].map(({ label, value }) => (
              <div key={label} className="bg-gray-950 rounded-lg p-3 border border-gray-800">
                <p className="text-xs text-gray-500 mb-1.5">{label}</p>
                <div className="text-sm text-gray-200 font-medium">{value}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
