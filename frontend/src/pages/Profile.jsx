import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../App'
import toast from 'react-hot-toast'
import './Profile.css'

export default function Profile() {
  const { user, listings, setListings } = useContext(AppContext)
  const navigate = useNavigate()
  const [deletingId, setDeletingId] = useState(null)

  if (!user) {
    return (
      <div className="profile-page">
        <div className="profile-header">
          <p>Please login to view profile</p>
        </div>
      </div>
    )
  }

  // Get user's listings
  const userListings = listings.filter(l => l.sellerId === user.id)
  const listingCount = userListings.length

  const handleDelete = async (listingId, e) => {
    e.stopPropagation()
    if (!window.confirm('Are you sure you want to delete this listing? This action cannot be undone.')) {
      return
    }

    setDeletingId(listingId)
    try {
      const response = await fetch(`http://localhost:5000/api/listings/${listingId}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        toast.success('Listing deleted successfully')
        setListings((prev) => prev.filter((l) => l.id !== listingId))
      } else {
        const error = await response.json()
        toast.error(error.error || 'Failed to delete listing')
      }
    } catch (error) {
      console.error('Error deleting listing:', error)
      toast.error('Failed to delete listing')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="profile-avatar">{user.username.charAt(0).toUpperCase()}</div>
        <h1 className="profile-name">{user.username}</h1>
        <p className="profile-role">{user.role === 'admin' ? '🔐 Admin' : '✨ Verified Seller'}</p>
      </div>

      <div className="profile-container">
        <div className="profile-layout">
          <div className="profile-listings">
            <h2>My Listings ({listingCount})</h2>
            {listingCount === 0 ? (
              <p>No listings yet. <a href="/listing/new" style={{ color: 'var(--primary)', textDecoration: 'underline' }}>Create your first listing!</a></p>
            ) : (
              <div className="listings-summary">
                {userListings.map(listing => (
                  <div key={listing.id} className="listing-item" onClick={() => navigate(`/listing/${listing.id}`)}>
                    <div className="listing-item-content">
                      <div className="listing-item-title">{listing.title}</div>
                      <div className="listing-item-price">₹{listing.price}</div>
                      <div className="listing-item-category">{listing.category}</div>
                    </div>
                    <button 
                      className="listing-delete-btn"
                      onClick={(e) => handleDelete(listing.id, e)}
                      disabled={deletingId === listing.id}
                    >
                      {deletingId === listing.id ? '⏳' : '🗑️'}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="seller-card">
            <h3>Profile Info</h3>
            <div className="seller-stats">
              <div className="stat">
                <span className="stat-label">Username</span>
                <span className="stat-value">{user.username}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Role</span>
                <span className="stat-value">{user.role.toUpperCase()}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Active Listings</span>
                <span className="stat-value">{listingCount}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Member ID</span>
                <span className="stat-value">{user.id}</span>
              </div>
            </div>
            <div className="profile-actions">
              <button className="action-btn" onClick={() => navigate('/listing/new')}>
                ➕ Add Listing
              </button>
              {user.role === 'admin' && (
                <button className="action-btn admin-btn" onClick={() => navigate('/admin')}>
                  🔐 Admin Dashboard
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
