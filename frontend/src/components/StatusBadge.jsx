import React from 'react'

const VARIANTS = {
  idle:         { dot: 'bg-gray-400',                  text: 'text-gray-400',    bg: 'bg-gray-400/10 border-gray-400/20',    label: 'Idle' },
  running:      { dot: 'bg-amber-400 animate-pulse',   text: 'text-amber-400',   bg: 'bg-amber-400/10 border-amber-400/20',  label: 'Running' },
  success:      { dot: 'bg-emerald-400',               text: 'text-emerald-400', bg: 'bg-emerald-400/10 border-emerald-400/20', label: 'Success' },
  error:        { dot: 'bg-red-400 animate-pulse',     text: 'text-red-400',     bg: 'bg-red-400/10 border-red-400/20',      label: 'Error' },
  connected:    { dot: 'bg-emerald-400 animate-pulse-dot', text: 'text-emerald-400', bg: 'bg-emerald-400/10 border-emerald-400/20', label: 'Connected' },
  disconnected: { dot: 'bg-red-400',                  text: 'text-red-400',     bg: 'bg-red-400/10 border-red-400/20',      label: 'Disconnected' },
  enabled:      { dot: 'bg-brand-400 animate-pulse-dot',  text: 'text-brand-400',   bg: 'bg-brand-400/10 border-brand-400/20',  label: 'Enabled' },
  disabled:     { dot: 'bg-gray-500',                  text: 'text-gray-400',    bg: 'bg-gray-500/10 border-gray-500/20',    label: 'Disabled' },
}

export default function StatusBadge({ status, label, size = 'md' }) {
  const v = VARIANTS[status] ?? VARIANTS.idle
  const sz = size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-xs px-2.5 py-1'
  return (
    <span className={`inline-flex items-center gap-1.5 font-medium rounded-full border ${v.bg} ${v.text} ${sz}`}>
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${v.dot}`} />
      {label ?? v.label}
    </span>
  )
}
