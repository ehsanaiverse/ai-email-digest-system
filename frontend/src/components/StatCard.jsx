import React from 'react'

export default function StatCard({ icon: Icon, label, value, sub, color = 'brand' }) {
  const colors = {
    brand:   { icon: 'text-brand-400',   bg: 'bg-brand-500/10',   border: 'border-brand-500/20' },
    emerald: { icon: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
    amber:   { icon: 'text-amber-400',   bg: 'bg-amber-500/10',   border: 'border-amber-500/20' },
    red:     { icon: 'text-red-400',     bg: 'bg-red-500/10',     border: 'border-red-500/20' },
    sky:     { icon: 'text-sky-400',     bg: 'bg-sky-500/10',     border: 'border-sky-500/20' },
  }
  const c = colors[color] ?? colors.brand

  return (
    <div className="card flex items-start gap-4 transition-all duration-200 hover:border-gray-700">
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${c.bg} border ${c.border}`}>
        <Icon size={18} className={c.icon} />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-0.5">{label}</p>
        <p className="text-2xl font-bold text-gray-100 leading-tight">{value}</p>
        {sub && <p className="text-xs text-gray-500 mt-0.5">{sub}</p>}
      </div>
    </div>
  )
}
