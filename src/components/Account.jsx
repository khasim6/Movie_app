import { useNavigate } from 'react-router-dom'
import { clearAuth, getMaskedPassword, getStoredPassword, getStoredUsername } from '../utils/auth'

function Account() {
  const navigate = useNavigate()
  const username = getStoredUsername()
  const password = getStoredPassword()

  const handleLogout = () => {
    clearAuth()
    navigate('/login')
  }

  return (
    <div className="page account-page">
      <div className="account-card">
        <h1>Account</h1>
        <p>
          <strong>Username:</strong> {username}
        </p>
        <p>
          <strong>Password:</strong> {getMaskedPassword(password)}
        </p>
        <p>
          <strong>Plan:</strong> Premium
        </p>
        <button type="button" className="primary-button" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  )
}

export default Account
