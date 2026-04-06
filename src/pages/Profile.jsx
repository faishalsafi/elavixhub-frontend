import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import api from '../api/axios'
import toast from 'react-hot-toast'

const GRADIENT = 'linear-gradient(135deg, #2563eb 0%, #7c3aed 50%, #dc2626 100%)'

export default function Profile() {
  const { user }  = useAuth()
  const [form, setForm]     = useState({ name: user?.name || '', email: user?.email || '' })
  const [pwForm, setPwForm] = useState({ current_password: '', password: '', password_confirmation: '' })
  const [loading, setLoading] = useState(false)
  const [pwLoading, setPwLoading] = useState(false)

  async function handleProfile(e) {
    e.preventDefault()
    setLoading(true)
    try {
      await api.put('/profile', form)
      toast.success('Profile updated!')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error updating profile')
    } finally { setLoading(false) }
  }

  async function handlePassword(e) {
    e.preventDefault()
    setPwLoading(true)
    try {
      await api.put('/password', pwForm)
      toast.success('Password updated!')
      setPwForm({ current_password: '', password: '', password_confirmation: '' })
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error updating password')
    } finally { setPwLoading(false) }
  }

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Profile</h1>

      {/* Avatar */}
      <div className="card flex items-center gap-5 mb-6">
        <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white flex-shrink-0"
          style={{ background: GRADIENT }}>{user?.name?.[0]?.toUpperCase()}</div>
        <div>
          <p className="font-semibold text-slate-800 text-lg">{user?.name}</p>
          <p className="text-slate-400 text-sm">{user?.email}</p>
          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full capitalize mt-1 inline-block">{user?.role}</span>
        </div>
      </div>

      {/* Edit profile */}
      <div className="card mb-4">
        <h2 className="font-semibold text-slate-700 mb-4">Edit Profile</h2>
        <form onSubmit={handleProfile} className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Full name</label>
            <input className="input" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
            <input className="input" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />
          </div>
          <button type="submit" className="btn-primary" disabled={loading}>{loading ? 'Saving...' : 'Save Changes'}</button>
        </form>
      </div>

      {/* Change password */}
      <div className="card">
        <h2 className="font-semibold text-slate-700 mb-4">Change Password</h2>
        <form onSubmit={handlePassword} className="space-y-3">
          <input className="input" type="password" placeholder="Current password" value={pwForm.current_password}
            onChange={e => setPwForm(f => ({ ...f, current_password: e.target.value }))} required />
          <input className="input" type="password" placeholder="New password (min 6)" value={pwForm.password}
            onChange={e => setPwForm(f => ({ ...f, password: e.target.value }))} required />
          <input className="input" type="password" placeholder="Confirm new password" value={pwForm.password_confirmation}
            onChange={e => setPwForm(f => ({ ...f, password_confirmation: e.target.value }))} required />
          <button type="submit" className="btn-primary" disabled={pwLoading}>{pwLoading ? 'Updating...' : 'Update Password'}</button>
        </form>
      </div>
    </div>
  )
}
