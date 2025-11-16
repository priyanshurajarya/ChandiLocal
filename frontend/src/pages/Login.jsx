import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { AppContext } from '../App'
import './Login.css'

export default function Login() {
  const [activeTab, setActiveTab] = useState('seller')
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    email: '',
    rememberMe: false
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { setUser } = useContext(AppContext)
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // Validate seller login
      if (activeTab === 'seller') {
        if (!formData.username || !formData.password) {
          setError('Please enter your username and password')
        } else {
          const userData = {
            id: '1',
            username: formData.username,
            role: 'seller',
            contact: ''
          }
          setUser(userData)
          localStorage.setItem('user', JSON.stringify(userData))
          navigate('/')
          return
        }
      } else {
        // Admin login - in production, this would validate against a secure backend
        if (formData.username && formData.password) {
          const userData = {
            id: '2',
            username: formData.username,
            role: 'admin',
            contact: formData.email
          }
          setUser(userData)
          localStorage.setItem('user', JSON.stringify(userData))
          navigate('/admin')
          return
        } else {
          setError('Please enter admin credentials')
        }
      }
    } catch (err) {
      setError('Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <h1>Chandi Local</h1>
          <p>Sign in to your account</p>
        </div>

        <div className="login-tabs">
          <button
            className={`login-tab ${activeTab === 'seller' ? 'active' : ''}`}
            onClick={() => { setActiveTab('seller'); setError('') }}
          >
            Seller
          </button>
          <button
            className={`login-tab ${activeTab === 'admin' ? 'active' : ''}`}
            onClick={() => { setActiveTab('admin'); setError('') }}
          >
            Admin
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Username"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="password-wrapper">
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                required
              />
            </div>
          </div>

          {activeTab === 'admin' && (
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
              />
            </div>
          )}

          <label className="remember-me">
            <input
              type="checkbox"
              name="rememberMe"
              checked={formData.rememberMe}
              onChange={handleChange}
            />
            <span>Remember me</span>
          </label>

          <button type="submit" className="login-button" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        {activeTab === 'seller' && (
          <div className="signup-link">
            <p>Don't have an account?</p>
            <p>Contact us to register as a seller</p>
          </div>
        )}
      </div>
    </div>
  )
}
