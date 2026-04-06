import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider, useAuth } from './context/AuthContext'
import Layout from './components/Layout'
import Login        from './pages/Login'
import Register     from './pages/Register'
import Dashboard    from './pages/Dashboard'
import Projects     from './pages/Projects'
import Tasks        from './pages/Tasks'
import KanbanBoard  from './pages/KanbanBoard'
import Team         from './pages/Team'
import Profile      from './pages/Profile'
import Settings     from './pages/Settings'
import Tutorial     from './pages/Tutorial'
import About        from './pages/About'
import HiElavixChat from './components/HiElavixChat'

function ProtectedRoute({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" replace />
}

function PublicRoute({ children }) {
  const { user } = useAuth()
  return user ? <Navigate to="/dashboard" replace /> : children
}

function AppRoutes() {
  const { user } = useAuth()
  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/login"    element={<PublicRoute><Login /></PublicRoute>} />
        <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />

        <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route path="/dashboard"  element={<Dashboard />} />
          <Route path="/projects"   element={<Projects />} />
          <Route path="/tasks"      element={<Tasks />} />
          <Route path="/kanban"     element={<KanbanBoard />} />
          <Route path="/team"       element={<Team />} />
          <Route path="/profile"    element={<Profile />} />
          <Route path="/settings"   element={<Settings />} />
          <Route path="/tutorial"   element={<Tutorial />} />
          <Route path="/about"      element={<About />} />
        </Route>

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>

      {/* HiElavix chatbot — visible on all protected pages */}
      {user && <HiElavixChat />}
      <Toaster position="top-right" />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  )
}
