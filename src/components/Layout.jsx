import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

const GRADIENT = 'linear-gradient(135deg, #2563eb 0%, #7c3aed 50%, #dc2626 100%)'

const navItems = [
  { to: '/dashboard', label: 'Dashboard',  icon: '▦' },
  { to: '/projects',  label: 'Projects',   icon: '◫' },
  { to: '/tasks',     label: 'Tasks',      icon: '✓' },
  { to: '/kanban',    label: 'Kanban',     icon: '⊞' },
  { to: '/team',      label: 'Team',       icon: '◎', managerOnly: true },
  { to: '/tutorial',  label: 'Tutorial',   icon: '▷' },
  { to: '/settings',  label: 'Settings',   icon: '⚙' },
  { to: '/profile',   label: 'Profile',    icon: '◉' },
  { to: '/about',     label: 'About',      icon: 'ℹ' },
]

export default function Layout() {
  const { user, logout, isManager } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    toast.success('Logged out successfully')
    navigate('/login')
  }

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Sidebar */}
      <aside className="w-56 flex-shrink-0 flex flex-col" style={{ background: '#0f172a' }}>
        {/* Logo */}
        <div className="px-5 py-5 border-b border-slate-800">
          <span className="text-lg font-bold" style={{ background: GRADIENT, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            elavixHub
          </span>
          <p className="text-xs text-slate-500 mt-0.5">Work Management</p>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {navItems.filter(item => !item.managerOnly || isManager).map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  isActive
                    ? 'bg-slate-700 text-white font-medium'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`
              }
            >
              <span className="text-base w-5 text-center">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* User + logout */}
        <div className="px-4 py-4 border-t border-slate-800">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0" style={{ background: GRADIENT }}>
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-sm text-white font-medium truncate">{user?.name}</p>
              <p className="text-xs text-slate-400 capitalize">{user?.role}</p>
            </div>
          </div>
          <button onClick={handleLogout} className="w-full text-xs text-slate-400 hover:text-red-400 text-left transition-colors py-1">
            Sign out →
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  )
}
