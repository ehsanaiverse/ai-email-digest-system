import React from 'react'
import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Mail, PlayCircle, Hash, Settings, X, Zap, ChevronRight } from 'lucide-react'

const NAV_ITEMS = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { path: '/emails', label: 'Emails', icon: Mail },
  { path: '/controls', label: 'Controls', icon: PlayCircle },
  { path: '/slack', label: 'Slack Status', icon: Hash },
  { path: '/settings', label: 'Settings', icon: Settings },
]

export default function Sidebar({ onClose }) {
  return (
    <aside className="w-64 bg-gray-900 border-r border-gray-800 flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-800">
        <div className="w-9 h-9 bg-gradient-to-br from-brand-500 to-brand-700 rounded-lg flex items-center justify-center shadow-lg shadow-brand-600/30 shrink-0">
          <Zap size={17} className="text-white" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-gray-100 truncate">Email Digest</p>
          <p className="text-xs text-gray-500">AI-Powered Agent</p>
        </div>
        {onClose && (
          <button onClick={onClose} className="ml-auto text-gray-500 hover:text-gray-300 transition-colors lg:hidden">
            <X size={17} />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {NAV_ITEMS.map(({ path, label, icon: Icon, exact }) => (
          <NavLink
            key={path}
            to={path}
            end={exact}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 group
              ${isActive
                ? 'bg-brand-600/15 text-brand-400 border border-brand-600/25'
                : 'text-gray-400 hover:text-gray-100 hover:bg-gray-800 border border-transparent'
              }`
            }
          >
            <Icon size={16} className="shrink-0" />
            <span className="flex-1">{label}</span>
            <ChevronRight size={13} className="opacity-0 group-hover:opacity-50 transition-opacity" />
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-gray-800">
        <div className="flex items-center gap-1.5 mb-1">
          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse-dot" />
          <span className="text-xs text-emerald-400 font-medium">Pipeline Active</span>
        </div>
        <p className="text-xs text-gray-600">Gmail → Groq → Slack</p>
      </div>
    </aside>
  )
}
