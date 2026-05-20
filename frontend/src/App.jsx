import { NavLink, Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import JobsPage from './pages/JobsPage'
import EndpointPage from './pages/EndpointPage'
import LoginPage from './pages/LoginPage'
import { clearAuthState, getAuthState } from './auth'
import './App.css'

function RequireAuth({ children }) {
  if (!getAuthState()) {
    return <Navigate to="/login" replace />
  }

  return children
}

function App() {
  const navigate = useNavigate()
  const isAuthenticated = Boolean(getAuthState())

  function handleLogout() {
    clearAuthState()
    navigate('/login')
  }

  return (
    <main className="app-shell">
      <nav className="top-nav" aria-label="Page navigation">
        <div className="nav-group">
          <span className="nav-label">Public</span>
          <NavLink to="/jobs" className={({ isActive }) => (isActive ? 'active' : '')}>
            Jobs
          </NavLink>
          <NavLink to="/auth" className={({ isActive }) => (isActive ? 'active' : '')}>
            Auth
          </NavLink>
        </div>

        <div className="nav-group">
          <span className="nav-label">Secured</span>
          <NavLink
            to={isAuthenticated ? '/endpoints' : '/auth'}
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            API Console
          </NavLink>
          {isAuthenticated && (
            <button type="button" className="nav-logout" onClick={handleLogout}>
              Logout
            </button>
          )}
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/jobs" replace />} />
        <Route path="/jobs" element={<JobsPage />} />
        <Route
          path="/endpoints"
          element={
            <RequireAuth>
              <EndpointPage />
            </RequireAuth>
          }
        />
        <Route path="/auth" element={<LoginPage />} />
        <Route path="/login" element={<Navigate to="/auth" replace />} />
        <Route path="/register" element={<Navigate to="/auth" replace />} />
      </Routes>
    </main>
  )
}

export default App
