import React, { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import io from 'socket.io-client'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Login from './pages/Login'
import AddListing from './pages/AddListing'
import ListingDetail from './pages/ListingDetail'
import Purchase from './pages/Purchase'
import Admin from './pages/Admin'
import Notifications from './pages/Notifications'
import Profile from './pages/Profile'
import Settings from './pages/Settings'

const socket = io(import.meta.env.VITE_API_URL || 'http://localhost:5000')

export const AppContext = React.createContext()

function AppRoutes() {
  const [user, setUser] = useState(null)
  const [listings, setListings] = useState([])
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const location = useLocation()

  // Load user from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  // Fetch initial listings from backend
  useEffect(() => {
    const fetchListings = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/listings')
        const data = await response.json()
        setListings(data)
      } catch (error) {
        console.error('Error fetching listings:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchListings()
  }, [])

  // Fetch initial notifications from backend
  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/notifications')
        const data = await response.json()
        setNotifications(data)
      } catch (error) {
        console.error('Error fetching notifications:', error)
      }
    }

    fetchNotifications()
  }, [])

  // Real-time socket updates
  useEffect(() => {
    socket.on('new-listing', (listing) => {
      setListings((prev) => [listing, ...prev])
    })

    socket.on('notification', (notification) => {
      setNotifications((prev) => [notification, ...prev])
    })

    socket.on('listing-updated', (listing) => {
      setListings((prev) =>
        prev.map((l) => (l.id === listing.id ? listing : l))
      )
    })

    socket.on('listing-deleted', ({ id }) => {
      setListings((prev) => prev.filter((l) => l.id !== id))
    })

    socket.on('broadcast', (notification) => {
      setNotifications((prev) => [notification, ...prev])
    })

    socket.on('purchase-request-deleted', ({ id }) => {
      setNotifications((prev) => prev.filter((n) => 
        !(n.type === 'purchase-request' && (n.meta?.id === id || n.id === id))
      ))
    })

    socket.on('notification-deleted', ({ id }) => {
      setNotifications((prev) => prev.filter((n) => n.id !== id))
    })

    return () => {
      socket.off('new-listing')
      socket.off('notification')
      socket.off('listing-updated')
      socket.off('listing-deleted')
      socket.off('broadcast')
      socket.off('purchase-request-deleted')
      socket.off('notification-deleted')
    }
  }, [])

  // Handle back navigation on mobile
  useEffect(() => {
    const handlePopState = (e) => {
      // Always navigate to home when using back button
      navigate('/')
    }

    window.addEventListener('popstate', handlePopState)
    return () => {
      window.removeEventListener('popstate', handlePopState)
    }
  }, [navigate])

  return (
    <AppContext.Provider value={{ user, setUser, listings, setListings, notifications, setNotifications, loading }}>
      <div className="app-container">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/listing/new" element={<AddListing />} />
            <Route path="/listing/:id" element={<ListingDetail />} />
            <Route path="/buy/:id" element={<Purchase />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/profile/:userId" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
        <Footer />
        <Toaster position="top-right" />
      </div>
    </AppContext.Provider>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
