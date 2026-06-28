import { NavLink, useNavigate } from 'react-router-dom'
import { HiOutlineSearch } from 'react-icons/hi'
import { isAuthenticated } from '../utils/auth'

function Header() {
  const navigate = useNavigate()
  const authenticated = isAuthenticated()

  if (!authenticated) {
    return null
  }

  return (
    <header className="app-header">
      <div className="brand-block">
        <img
          src="https://assets.ccbp.in/frontend/react-js/movies-app/logo-img.png"
          alt="website logo"
          className="brand-logo"
        />
        <nav className="nav-links" aria-label="Primary navigation">
          <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            Home
          </NavLink>
          <NavLink to="/popular" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            Popular
          </NavLink>
          <NavLink to="/account" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            Account
          </NavLink>
        </nav>
      </div>
      <div className="header-actions">
        <button
          type="button"
          className="icon-button"
          data-testid="searchButton"
          onClick={() => navigate('/search')}
          aria-label="Search movies"
        >
          <HiOutlineSearch size={22} />
        </button>
        <button type="button" className="profile-button" onClick={() => navigate('/account')}>
          <img
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&q=80"
            alt="profile"
          />
        </button>
      </div>
    </header>
  )
}

export default Header
