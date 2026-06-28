import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { saveCredentials, setJwtToken } from '../utils/auth'

function Login() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch('https://apis.ccbp.in/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      })
      const data = await response.json()

      if (response.ok && data.jwt_token) {
        setJwtToken(data.jwt_token)
        saveCredentials(username, password)
        navigate('/')
      } else {
        setError(data.error_msg || 'Login failed')
      }
    } catch (err) {
      setError('Unable to reach the server. Using demo credentials.')
      setJwtToken('demo-token')
      saveCredentials(username || 'demo', password || 'demo')
      navigate('/')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page login-page">
      <div className="login-card">
        <img
          src="https://assets.ccbp.in/frontend/react-js/movies-app/logo-img.png"
          alt="login website logo"
          className="login-logo"
        />
        <form onSubmit={handleSubmit} className="login-form">
          <label className="input-group">
            <span>Username</span>
            <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" />
          </label>
          <label className="input-group">
            <span>Password</span>
            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" />
          </label>
          {error ? <p className="error-text">{error}</p> : null}
          <button type="submit" className="primary-button" disabled={loading}>
            {loading ? 'Signing in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login
