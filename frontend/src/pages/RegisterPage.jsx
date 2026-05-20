import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API_BASE from '../api'
import { clearAuthState, getAuthState, saveAuthState } from '../auth'

function RegisterPage() {
  const navigate = useNavigate()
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
      const response = await fetch(`${API_BASE}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: username.trim(),
          password,
        }),
      })

      if (!response.ok) {
        if (response.status === 409) {
          setMessage('Username already exists. Please choose a different username.')
          return
        }

        let errorMessage = ''
        try {
          const errorBody = await response.json()
          errorMessage = errorBody?.message || ''
        } catch {
          errorMessage = ''
        }

        setMessage(errorMessage || `Register failed: ${response.status}`)
        return
      }

      const savedUserFromDb = await response.json()
      const authState = saveAuthState(savedUserFromDb.username, password)
      setSavedUser(authState)
      setMessage('User registered in database and credentials stored locally')
      setPassword('')
      navigate('/login')
    } catch {
      setMessage('Unable to connect to backend register endpoint')
    } finally {
      setSubmitting(false)
    }
  }

  function handleClear() {
    clearAuthState()
    setSavedUser(null)
    setUsername('')
    setPassword('')
    setMessage('Saved credentials cleared')
  }

  return (
    <section className="page-wrap">
      <header className="hero login-hero">
        <p className="eyebrow">Register</p>
        <h1>Create User</h1>
        <p className="subtitle">Register a user in the database before logging in to secured APIs.</p>
      </header>

      <section className="login-panel">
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
            {submitting ? 'Registering...' : 'Register User'}
          </button>
        </form>

        <div className="login-status">
          <p>{savedUser ? `Registered user: ${savedUser.username}` : 'No user saved yet.'}</p>
          <button type="button" className="ghost-btn" onClick={handleClear}>
            Clear Saved Credentials
          </button>
        </div>

        {message && <p className="status">{message}</p>}
      </section>
    </section>
  )
}

export default RegisterPage