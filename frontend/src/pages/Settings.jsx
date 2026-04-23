import React, { useEffect, useState } from 'react'
import { Settings, Save, RefreshCw, Mail, Link2, CheckCircle2 } from 'lucide-react'
import { getSettings, postSettings, reconnectGmail, reconnectSlack } from '../api/mockApi'

const TIMEZONES = ['Asia/Karachi', 'UTC', 'America/New_York', 'Europe/London', 'Asia/Dubai']
const SUMMARY_LENGTHS = [
  { value: 'short',  label: 'Short (1 bullet)' },
  { value: 'medium', label: 'Medium (2–3 bullets)' },
  { value: 'long',   label: 'Long (4–5 bullets)' },
]

export default function SettingsPage() {
  const [settings, setSettings] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [reconnectingGmail, setReconnectingGmail] = useState(false)
  const [reconnectingSlack, setReconnectingSlack] = useState(false)

  useEffect(() => {
    getSettings().then((s) => { setSettings(s); setLoading(false) })
  }, [])

  const handleChange = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    setSaved(false)
    await postSettings(settings)
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const handleReconnectGmail = async () => {
    setReconnectingGmail(true)
    await reconnectGmail()
    setReconnectingGmail(false)
  }

  const handleReconnectSlack = async () => {
    setReconnectingSlack(true)
    await reconnectSlack()
    setReconnectingSlack(false)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-48">
        <RefreshCw size={22} className="text-brand-400 animate-spin" />
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <div>
        <h1 className="page-title">Settings</h1>
        <p className="text-muted mt-0.5">Configure your digest pipeline preferences.</p>
      </div>

      {saved && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-sm animate-slide-up">
          <CheckCircle2 size={15} />
          Settings saved successfully!
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-5">
        {/* Digest settings */}
        <div className="card space-y-4">
          <h3 className="section-title flex items-center gap-2">
            <Settings size={16} className="text-brand-400" /> Digest Configuration
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="digest-time" className="label">Digest Time</label>
              <input
                id="digest-time"
                type="time"
                value={settings.digestTime}
                onChange={(e) => handleChange('digestTime', e.target.value)}
                className="input-field"
              />
            </div>
            <div>
              <label htmlFor="max-emails" className="label">Max Emails</label>
              <input
                id="max-emails"
                type="number"
                min="1"
                max="50"
                value={settings.maxEmails}
                onChange={(e) => handleChange('maxEmails', Number(e.target.value))}
                className="input-field"
              />
            </div>
          </div>

          <div>
            <label htmlFor="timezone" className="label">Timezone</label>
            <select
              id="timezone"
              value={settings.timezone}
              onChange={(e) => handleChange('timezone', e.target.value)}
              className="input-field"
            >
              {TIMEZONES.map((tz) => (
                <option key={tz} value={tz}>{tz}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="summary-length" className="label">Summary Length</label>
            <select
              id="summary-length"
              value={settings.summaryLength}
              onChange={(e) => handleChange('summaryLength', e.target.value)}
              className="input-field"
            >
              {SUMMARY_LENGTHS.map(({ value, label }) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="slack-channel" className="label">Slack Channel</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">#</span>
              <input
                id="slack-channel"
                type="text"
                value={settings.slackChannel}
                onChange={(e) => handleChange('slackChannel', e.target.value)}
                className="input-field pl-7"
                placeholder="email-digest"
              />
            </div>
          </div>

          <div className="flex items-center justify-between py-2 border-t border-gray-800">
            <div>
              <p className="text-sm font-medium text-gray-200">Auto-run Digest</p>
              <p className="text-xs text-gray-500 mt-0.5">Run automatically at the configured time</p>
            </div>
            <button
              type="button"
              id="settings-automation-toggle"
              onClick={() => handleChange('automationEnabled', !settings.automationEnabled)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200
                ${settings.automationEnabled ? 'bg-brand-600' : 'bg-gray-700'}`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200
                ${settings.automationEnabled ? 'translate-x-6' : 'translate-x-1'}`}
              />
            </button>
          </div>
        </div>

        {/* Reconnect */}
        <div className="card space-y-3">
          <h3 className="section-title flex items-center gap-2">
            <Link2 size={16} className="text-sky-400" /> Service Connections
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              id="reconnect-gmail-btn"
              onClick={handleReconnectGmail}
              disabled={reconnectingGmail}
              className="btn-secondary justify-center"
            >
              <Mail size={15} className={reconnectingGmail ? 'animate-spin' : ''} />
              {reconnectingGmail ? 'Connecting…' : 'Reconnect Gmail'}
            </button>
            <button
              type="button"
              id="reconnect-slack-settings-btn"
              onClick={handleReconnectSlack}
              disabled={reconnectingSlack}
              className="btn-secondary justify-center"
            >
              <RefreshCw size={15} className={reconnectingSlack ? 'animate-spin' : ''} />
              {reconnectingSlack ? 'Connecting…' : 'Reconnect Slack'}
            </button>
          </div>
        </div>

        {/* Save */}
        <div className="flex justify-end">
          <button id="save-settings-btn" type="submit" disabled={saving} className="btn-primary px-6 py-2.5">
            {saving
              ? <><RefreshCw size={15} className="animate-spin" /> Saving…</>
              : <><Save size={15} /> Save Settings</>
            }
          </button>
        </div>
      </form>
    </div>
  )
}
