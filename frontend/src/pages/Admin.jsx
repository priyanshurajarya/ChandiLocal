import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../App'
import './Admin.css'

export default function Admin() {
  const { user, listings, notifications } = useContext(AppContext)
  const navigate = useNavigate()
  const [selectedNotification, setSelectedNotification] = useState(null)

  if (!user || user.role !== 'admin') {
    return (
      <div className="admin-page">
        <div className="admin-header">
          <h1>Access Denied</h1>
        </div>
        <div className="admin-container">
          <p>You must be logged in as admin to access this page.</p>
        </div>
      </div>
    )
  }

  // Get real purchase requests from notifications
  const purchaseRequests = notifications
    .filter(n => n.type === 'purchase-request')
    .map(n => ({
      id: n.id,
      listing: n.title,
      buyer: n.meta?.buyerName || 'Unknown',
      price: n.meta?.offeredPrice || 0,
      status: 'pending',
      date: new Date(n.createdAt).toLocaleDateString(),
      contactOption: n.meta?.contactOption,
      notes: n.meta?.notes
    }))

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <p>Manage listings, notifications, and purchase requests</p>
      </div>

      <div className="admin-container">
        <div className="metrics-grid">
          <div className="metric-card">
            <div className="metric-label">Total Listings</div>
            <div className="metric-value">{listings.length}</div>
            <div className="metric-subtext">Active on platform</div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Pending Requests</div>
            <div className="metric-value">{purchaseRequests.length}</div>
            <div className="metric-subtext">Awaiting response</div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Notifications</div>
            <div className="metric-value">{notifications.length}</div>
            <div className="metric-subtext">Unread messages</div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Sellers</div>
            <div className="metric-value">{new Set(listings.map(l => l.sellerId)).size}</div>
            <div className="metric-subtext">Active sellers</div>
          </div>
        </div>

        <div className="admin-layout">
          <div className="notifications-section">
            <h2>Recent Notifications</h2>
            {notifications.length === 0 ? (
              <p className="text-secondary">No new notifications</p>
            ) : (
              <div className="notification-list">
                {notifications.slice(0, 5).map((notif) => (
                  <div
                    key={notif.id}
                    className={`notification-item ${notif.read ? 'read' : ''}`}
                    onClick={() => setSelectedNotification(notif)}
                  >
                    <div><strong>{notif.title}</strong></div>
                    <p>{notif.message}</p>
                    <div className="notification-time">
                      {new Date(notif.createdAt).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="admin-actions">
            <button className="action-button primary" onClick={() => navigate('/listing/new')}>
              ➕ Add Listing
            </button>
            <button className="action-button primary" onClick={() => navigate('/notifications')}>
              📬 View All Notifications
            </button>
            <button className="action-button secondary">
              📢 Broadcast Message
            </button>
            <button className="action-button secondary">
              ⚙️ Manage Settings
            </button>
          </div>
        </div>

        <div className="purchase-requests">
          <h2>Purchase Requests</h2>
          <table className="request-table">
            <thead>
              <tr>
                <th>Listing</th>
                <th>Buyer</th>
                <th>Price</th>
                <th>Status</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {purchaseRequests.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '20px', color: '#999' }}>
                    No purchase requests yet
                  </td>
                </tr>
              ) : (
                purchaseRequests.map((request) => (
                  <tr key={request.id}>
                    <td>{request.listing}</td>
                    <td>{request.buyer}</td>
                    <td>₹{request.price}</td>
                    <td>
                      <span className={`request-status status-${request.status}`}>
                        {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                      </span>
                    </td>
                    <td>{request.date}</td>
                    <td>
                      <button style={{ cursor: 'pointer', color: 'var(--primary)', border: 'none', background: 'none' }}>
                        View →
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
