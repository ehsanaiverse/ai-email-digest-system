import React, { useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { Menu } from 'lucide-react'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import EmailsView from './pages/EmailsView'
import Controls from './pages/Controls'
import SlackStatus from './pages/SlackStatus'
import SettingsPage from './pages/Settings'

const PAGE_LABELS = {
  '/':         'Dashboard',
  '/emails':   'Emails',
  '/controls': 'Controls',
  '/slack':    'Slack Status',
  '/settings': 'Settings',
}

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const pageLabel = PAGE_LABELS[location.pathname] ?? 'Email Digest Agent'

  return (
    <div className="flex h-screen bg-gray-950 overflow-hidden">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar — fixed on mobile, static on desktop */}
      <div className={`
        fixed inset-y-0 left-0 z-30 transform transition-transform duration-300 ease-in-out
        lg:relative lg:translate-x-0 lg:flex lg:shrink-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <Sidebar onClose={() => setSidebarOpen(false)} />
      </div>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="flex items-center gap-4 px-5 py-3.5 border-b border-gray-800 bg-gray-900/60 backdrop-blur-sm shrink-0">
          <button
            id="sidebar-toggle"
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden text-gray-400 hover:text-gray-200 transition-colors p-1"
          >
            <Menu size={20} />
          </button>
          <div>
            <h2 className="text-sm font-semibold text-gray-100">{pageLabel}</h2>
            <p className="text-xs text-gray-500">
              {new Date().toLocaleDateString('en-US', {
                weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
              })}
            </p>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <span className="text-xs text-gray-500 hidden sm:block">Gmail → Groq → Slack</span>
            <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse-dot" />
              Live
            </span>
          </div>
        </header>

        {/* Page */}
        <main className="flex-1 overflow-y-auto p-5 lg:p-6 animate-fade-in">
          <Routes>
            <Route path="/"         element={<Dashboard />} />
            <Route path="/emails"   element={<EmailsView />} />
            <Route path="/controls" element={<Controls />} />
            <Route path="/slack"    element={<SlackStatus />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
