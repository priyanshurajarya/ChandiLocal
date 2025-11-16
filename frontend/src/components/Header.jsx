import React, { useState, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AppContext } from '../App'
import './Header.css'

export default function Header() {
  const { user, setUser, notifications } = useContext(AppContext)
  const navigate = useNavigate()
  const [showDropdown, setShowDropdown] = useState(false)

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('user')
    navigate('/')
  }

  return (
    <header>
      <div className="header-container">
        <Link to="/" className="logo">
          <span className="logo-icon">🏘️</span>
          <span className="logo-text">Chandi Local</span>
        </Link>

        <nav>
          <Link to="/">Home</Link>
          {user && (user.role === 'seller' || user.role === 'admin') && (
            <Link to="/listing/new">Add Listing</Link>
          )}
          {user?.role === 'admin' && (
            <Link to="/admin">Admin</Link>
          )}
        </nav>

        <div className="header-actions">
          <Link to="/notifications" className="notification-bell">
            🔔
            {notifications.length > 0 && <span className="badge">{notifications.length}</span>}
          </Link>

          {user ? (
            <div className="user-menu dropdown">
              <div
                className="user-avatar"
                onClick={() => setShowDropdown(!showDropdown)}
              >
                {user.username.charAt(0).toUpperCase()}
              </div>
              {showDropdown && (
                <div className="dropdown-menu">
                  <Link to={`/profile/${user.id}`} onClick={() => setShowDropdown(false)}>
                    👤 My Profile
                  </Link>
                  {user.role === 'admin' && (
                    <Link to="/admin" onClick={() => setShowDropdown(false)}>
                      🔐 Admin Dashboard
                    </Link>
                  )}
                  <Link to="/settings" onClick={() => setShowDropdown(false)}>
                    ⚙️ Settings
                  </Link>
                  <a href="#" onClick={(e) => { e.preventDefault(); handleLogout(); setShowDropdown(false); }}>
                    🚪 Logout
                  </a>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="auth-btn">Login</Link>
          )}
        </div>
      </div>
    </header>
  )
}
