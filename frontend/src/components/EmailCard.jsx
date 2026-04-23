import React, { useState } from 'react'
import { ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react'

const CATEGORY_COLORS = {
  Development:  'text-sky-400 bg-sky-400/10 border-sky-400/20',
  Finance:      'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  Productivity: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
  Security:     'text-red-400 bg-red-400/10 border-red-400/20',
  Newsletter:   'text-brand-400 bg-brand-400/10 border-brand-400/20',
  HR:           'text-pink-400 bg-pink-400/10 border-pink-400/20',
}

function formatRelative(isoStr) {
  const diff = (Date.now() - new Date(isoStr)) / 1000
  if (diff < 60) return 'Just now'
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
  return `${Math.floor(diff / 86400)}d ago`
}

function getInitials(name) {
  return name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
}

export default function EmailCard({ email }) {
  const [expanded, setExpanded] = useState(false)
  const catColor = CATEGORY_COLORS[email.category] ?? 'text-gray-400 bg-gray-400/10 border-gray-400/20'

  return (
    <div className={`card transition-all duration-200 hover:border-gray-700 ${expanded ? 'border-brand-600/30' : ''}`}>
      {/* Header row */}
      <div
        className="flex items-start gap-3 cursor-pointer"
        onClick={() => setExpanded((e) => !e)}
        id={`email-card-${email.id}`}
      >
        {/* Avatar */}
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-500/30 to-brand-700/30 border border-brand-600/20 flex items-center justify-center text-xs font-bold text-brand-400 shrink-0">
          {getInitials(email.senderName)}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5 flex-wrap">
            <span className="text-sm font-semibold text-gray-100 truncate">{email.senderName}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${catColor}`}>
              {email.category}
            </span>
            <span className="text-xs text-gray-500 ml-auto shrink-0">{formatRelative(email.receivedAt)}</span>
          </div>
          <p className="text-sm text-gray-300 font-medium truncate">{email.subject}</p>
          <p className="text-xs text-gray-500 truncate">{email.sender}</p>
        </div>

        {/* Expand toggle */}
        <button
          className="shrink-0 text-gray-500 hover:text-gray-300 transition-colors mt-0.5"
          aria-label={expanded ? 'Collapse' : 'Expand'}
        >
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      </div>

      {/* Expanded summary */}
      {expanded && (
        <div className="mt-4 pt-4 border-t border-gray-800 animate-slide-up">
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-2">AI Summary</p>
          <ul className="space-y-2">
            {email.summary.map((point, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                <CheckCircle2 size={14} className="text-brand-400 mt-0.5 shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 pt-3 border-t border-gray-800/60">
            <p className="text-xs text-gray-600 font-mono truncate">
              {new Date(email.receivedAt).toLocaleString('en-US', {
                weekday: 'short', month: 'short', day: 'numeric',
                hour: '2-digit', minute: '2-digit',
              })}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
