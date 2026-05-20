import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API_BASE from '../api'
import { clearAuthState, getAuthState, saveAuthState } from '../auth'

function LoginPage() {
  const navigate = useNavigate()
  const [mode, setMode] = useState('login')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [savedUser, setSavedUser] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    setSavedUser(getAuthState())
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()

    if (submitting) {
      return
    }

    if (!username.trim() || !password) {
      setMessage('Enter username and password')
      return
    }

    try {
      setSubmitting(true)

      if (mode === 'register') {
        const registerResponse = await fetch(`${API_BASE}/register`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            username: username.trim(),
            password,
          }),
        })

        if (!registerResponse.ok) {
          if (registerResponse.status === 409) {
            setMessage('Username already exists. Please choose a different username.')
            return
          }

          setMessage(`Register failed: ${registerResponse.status}`)
          return
        }

        setMessage('Registration successful. Switch to login and continue.')
        setPassword('')
        setMode('login')
        return
      }

      const token = btoa(`${username.trim()}:${password}`)
      const response = await fetch(`${API_BASE}/auth/check`, {
        headers: {
          Authorization: `Basic ${token}`,
        },
      })

      if (!response.ok) {
        let errorMessage = ''
        try {
          const errorBody = await response.json()
          errorMessage = errorBody?.message || ''
        } catch {
          errorMessage = ''
        }

        setMessage(errorMessage || `Login failed: ${response.status}`)
        return
      }

      const authState = saveAuthState(username.trim(), password)
      setSavedUser(authState)
      setMessage('Login successful and credentials stored locally')
      setPassword('')
      navigate('/endpoints')
    } catch {
      setMessage(mode === 'register'
        ? 'Unable to connect to backend register endpoint'
        : 'Unable to connect to backend login check')
    } finally {
      setSubmitting(false)
    }
  }

  function handleLogout() {
    clearAuthState()
    setSavedUser(null)
    setUsername('')
    setPassword('')
    setMessage('Saved credentials cleared')
  }

  return (
    <section className="page-wrap">
      <header className="hero login-hero">
        <p className="eyebrow">Auth</p>
        <h1>Register And Login</h1>
        <p className="subtitle">Create a user account and log in from this same page.</p>
      </header>

      <section className="login-panel">
        <div className="auth-switch" role="tablist" aria-label="Auth mode switch">
          <button
            type="button"
            className={mode === 'login' ? 'active' : ''}
            onClick={() => {
              setMode('login')
              setMessage('')
            }}
          >
            Login
          </button>
          <button
            type="button"
            className={mode === 'register' ? 'active' : ''}
            onClick={() => {
              setMode('register')
              setMessage('')
            }}
          >
            Register
          </button>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <button type="submit" disabled={submitting}>
            {submitting ? 'Please wait...' : mode === 'login' ? 'Login' : 'Register'}
          </button>
        </form>

        <div className="login-status">
          <p>{savedUser ? `Logged in as: ${savedUser.username}` : 'No user logged in yet.'}</p>
          <button type="button" className="ghost-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>

        {message && <p className="status">{message}</p>}
      </section>
    </section>
  )
}

export default LoginPage