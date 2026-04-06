import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

const SECTIONS = ['Account', 'Notifications', 'Appearance', 'Security']

export default function Settings() {
  const { user } = useAuth()
  const [active, setActive] = useState('Account')
  const [notifications, setNotifications] = useState({ taskAssigned: true, projectUpdates: true, teamActivity: false })
  const [darkMode, setDarkMode] = useState(false)

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Settings</h1>

      <div className="grid grid-cols-4 gap-6">
        {/* Menu */}
        <div className="card p-0 overflow-hidden h-fit">
          {SECTIONS.map(s => (
            <button key={s} onClick={() => setActive(s)}
              className={`w-full text-left px-4 py-3 text-sm border-b border-slate-100 last:border-0 transition-colors ${
                active === s ? 'bg-blue-50 text-blue-700 font-medium' : 'text-slate-600 hover:bg-slate-50'
              }`}>{s}</button>
          ))}
        </div>

        {/* Content */}
        <div className="col-span-3 card">
          {active === 'Account' && (
            <div>
              <h2 className="font-semibold text-slate-800 mb-4">Account Information</h2>
              <div className="space-y-3">
                {[['Name', user?.name], ['Email', user?.email], ['Role', user?.role], ['Member since', new Date().getFullYear()]].map(([label, val]) => (
                  <div key={label} className="flex justify-between py-2 border-b border-slate-100 last:border-0">
                    <span className="text-sm text-slate-500">{label}</span>
                    <span className="text-sm font-medium text-slate-700 capitalize">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {active === 'Notifications' && (
            <div>
              <h2 className="font-semibold text-slate-800 mb-4">Notification Preferences</h2>
              <div className="space-y-4">
                {Object.entries(notifications).map(([key, val]) => (
                  <div key={key} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-700 capitalize">{key.replace(/([A-Z])/g, ' $1')}</p>
                      <p className="text-xs text-slate-400">Receive alerts for this event</p>
                    </div>
                    <button onClick={() => setNotifications(n => ({ ...n, [key]: !n[key] }))}
                      className={`w-10 h-6 rounded-full relative transition-colors ${val ? 'bg-blue-600' : 'bg-slate-200'}`}>
                      <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${val ? 'right-1' : 'left-1'}`} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {active === 'Appearance' && (
            <div>
              <h2 className="font-semibold text-slate-800 mb-4">Appearance</h2>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-700">Dark Mode</p>
                  <p className="text-xs text-slate-400">Toggle dark theme (coming soon)</p>
                </div>
                <button onClick={() => setDarkMode(d => !d)}
                  className={`w-10 h-6 rounded-full relative transition-colors ${darkMode ? 'bg-blue-600' : 'bg-slate-200'}`}>
                  <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${darkMode ? 'right-1' : 'left-1'}`} />
                </button>
              </div>
            </div>
          )}

          {active === 'Security' && (
            <div>
              <h2 className="font-semibold text-slate-800 mb-4">Security</h2>
              <div className="space-y-3">
                <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm text-green-700 font-medium">✓ Your account is secured</p>
                  <p className="text-xs text-green-600 mt-1">Token-based authentication is active via Laravel Sanctum.</p>
                </div>
                <p className="text-sm text-slate-500">To change your password, go to the <strong>Profile</strong> page.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
