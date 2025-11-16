import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../App'
import toast from 'react-hot-toast'
import './Admin.css'

export default function Admin() {
  const { user, listings, notifications, setListings, setNotifications } = useContext(AppContext)
  const navigate = useNavigate()
  const [selectedNotification, setSelectedNotification] = useState(null)
  const [deletingId, setDeletingId] = useState(null)
  const [selectedRequest, setSelectedRequest] = useState(null)
  const [showBroadcastModal, setShowBroadcastModal] = useState(false)
  const [showSettingsModal, setShowSettingsModal] = useState(false)
  const [broadcastMessage, setBroadcastMessage] = useState('')
  const [broadcastTitle, setBroadcastTitle] = useState('')
  const [broadcasting, setBroadcasting] = useState(false)
  const [deletingRequestId, setDeletingRequestId] = useState(null)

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
      id: n.meta?.id || n.id,
      listing: n.title,
      buyer: n.meta?.buyerName || 'Unknown',
      price: n.meta?.offeredPrice || 0,
      status: 'pending',
      date: new Date(n.createdAt).toLocaleDateString(),
      contactOption: n.meta?.contactOption || '',
      phoneNumber: n.meta?.phoneNumber || '',
      notes: n.meta?.notes || ''
    }))

  const handleDeleteListing = async (listingId) => {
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

  const handleBroadcast = async () => {
    if (!broadcastTitle.trim() || !broadcastMessage.trim()) {
      toast.error('Please enter both title and message')
      return
    }

    setBroadcasting(true)
    try {
      // Create a broadcast notification
      const response = await fetch('http://localhost:5000/api/broadcast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: broadcastTitle,
          message: broadcastMessage,
          fromUserId: user.id,
          fromUserName: user.username
        })
      })

      if (response.ok) {
        toast.success('Message broadcasted successfully!')
        setBroadcastTitle('')
        setBroadcastMessage('')
        setShowBroadcastModal(false)
      } else {
        const error = await response.json()
        toast.error(error.error || 'Failed to broadcast message')
      }
    } catch (error) {
      console.error('Error broadcasting message:', error)
      toast.error('Failed to broadcast message')
    } finally {
      setBroadcasting(false)
    }
  }

  const handleDeletePurchaseRequest = async (requestId) => {
    if (!window.confirm('Are you sure you want to delete this purchase request? This will also delete the associated notification.')) {
      return
    }

    setDeletingRequestId(requestId)
    try {
      const response = await fetch(`http://localhost:5000/api/purchase-requests/${requestId}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        toast.success('Purchase request deleted successfully')
        // Remove from notifications
        setNotifications((prev) => prev.filter((n) => 
          !(n.type === 'purchase-request' && (n.meta?.id === requestId || n.id === requestId))
        ))
        // Close modal if this request was selected
        if (selectedRequest?.id === requestId) {
          setSelectedRequest(null)
        }
      } else {
        const error = await response.json()
        toast.error(error.error || 'Failed to delete purchase request')
      }
    } catch (error) {
      console.error('Error deleting purchase request:', error)
      toast.error('Failed to delete purchase request')
    } finally {
      setDeletingRequestId(null)
    }
  }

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
                    {notif.meta?.phoneNumber && notif.meta.phoneNumber.length > 0 && (
                      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--primary)', fontWeight: 600, marginTop: 'var(--space-1)' }}>
                        📞 {notif.meta.phoneNumber}
                      </p>
                    )}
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
            <button className="action-button secondary" onClick={() => setShowBroadcastModal(true)}>
              📢 Broadcast Message
            </button>
            <button className="action-button secondary" onClick={() => setShowSettingsModal(true)}>
              ⚙️ Manage Settings
            </button>
          </div>
        </div>

        <div className="all-listings-section">
          <h2>All Listings ({listings.length})</h2>
          {listings.length === 0 ? (
            <p className="text-secondary">No listings available</p>
          ) : (
            <div className="admin-listings-grid">
              {listings.map((listing) => (
                <div key={listing.id} className="admin-listing-card">
                  <div className="admin-listing-content" onClick={() => navigate(`/listing/${listing.id}`)}>
                    <img
                      src={listing.images?.[0] || 'https://via.placeholder.com/200x150'}
                      alt={listing.title}
                      className="admin-listing-image"
                    />
                    <div className="admin-listing-info">
                      <h4>{listing.title}</h4>
                      <p className="admin-listing-price">₹{listing.price}</p>
                      <p className="admin-listing-category">{listing.category}</p>
                      <p className="admin-listing-location">📍 {listing.location}</p>
                    </div>
                  </div>
                  <button
                    className="admin-delete-btn"
                    onClick={() => handleDeleteListing(listing.id)}
                    disabled={deletingId === listing.id}
                  >
                    {deletingId === listing.id ? '⏳ Deleting...' : '🗑️ Delete'}
                  </button>
                </div>
              ))}
            </div>
          )}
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
                      <div className="request-actions">
                        <button 
                          className="view-request-btn"
                          onClick={() => setSelectedRequest(request)}
                        >
                          View →
                        </button>
                        {request.contactOption === 'phone' && request.phoneNumber && (
                          <a 
                            href={`tel:${request.phoneNumber}`}
                            className="call-request-btn"
                            onClick={(e) => {
                              e.stopPropagation()
                              e.preventDefault()
                              window.location.href = `tel:${request.phoneNumber}`
                            }}
                          >
                            📞 Call
                          </a>
                        )}
                        <button
                          className="delete-request-btn"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleDeletePurchaseRequest(request.id)
                          }}
                          disabled={deletingRequestId === request.id}
                        >
                          {deletingRequestId === request.id ? '⏳' : '🗑️'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedRequest && (
        <div className="request-modal-overlay" onClick={() => setSelectedRequest(null)}>
          <div className="request-modal" onClick={(e) => e.stopPropagation()}>
            <div className="request-modal-header">
              <h2>Purchase Request Details</h2>
              <button className="close-modal-btn" onClick={() => setSelectedRequest(null)}>×</button>
            </div>
            <div className="request-modal-content">
              <div className="request-detail-item">
                <span className="request-detail-label">Listing:</span>
                <span className="request-detail-value">{selectedRequest.listing}</span>
              </div>
              <div className="request-detail-item">
                <span className="request-detail-label">Buyer:</span>
                <span className="request-detail-value">{selectedRequest.buyer}</span>
              </div>
              <div className="request-detail-item">
                <span className="request-detail-label">Offered Price:</span>
                <span className="request-detail-value">₹{selectedRequest.price}</span>
              </div>
              <div className="request-detail-item">
                <span className="request-detail-label">Status:</span>
                <span className={`request-status status-${selectedRequest.status}`}>
                  {selectedRequest.status.charAt(0).toUpperCase() + selectedRequest.status.slice(1)}
                </span>
              </div>
              <div className="request-detail-item">
                <span className="request-detail-label">Date:</span>
                <span className="request-detail-value">{selectedRequest.date}</span>
              </div>
              <div className="request-detail-item">
                <span className="request-detail-label">Contact Method:</span>
                <span className="request-detail-value">{selectedRequest.contactOption?.toUpperCase() || 'N/A'}</span>
              </div>
              {selectedRequest.phoneNumber ? (
                <div className="request-detail-item">
                  <span className="request-detail-label">Phone Number:</span>
                  <span className="request-detail-value">
                        <span className="phone-number-display">{selectedRequest.phoneNumber}</span>
                        <a 
                          href={`tel:${selectedRequest.phoneNumber}`}
                          className="call-link-btn"
                          onClick={(e) => {
                            e.preventDefault()
                            window.location.href = `tel:${selectedRequest.phoneNumber}`
                          }}
                        >
                          📞 Call Now
                        </a>
                  </span>
                </div>
              ) : selectedRequest.contactOption === 'phone' ? (
                <div className="request-detail-item">
                  <span className="request-detail-label">Phone Number:</span>
                  <span className="request-detail-value" style={{ color: 'var(--text-tertiary)', fontStyle: 'italic' }}>
                    Phone number not provided
                  </span>
                </div>
              ) : null}
              {selectedRequest.notes && (
                <div className="request-detail-item">
                  <span className="request-detail-label">Notes:</span>
                  <span className="request-detail-value">{selectedRequest.notes}</span>
                </div>
              )}
            </div>
            <div className="request-modal-footer">
              <button 
                className="delete-request-modal-btn"
                onClick={() => {
                  if (selectedRequest) {
                    handleDeletePurchaseRequest(selectedRequest.id)
                  }
                }}
                disabled={deletingRequestId === selectedRequest?.id}
              >
                {deletingRequestId === selectedRequest?.id ? '⏳ Deleting...' : '🗑️ Delete Request'}
              </button>
              <button className="close-btn" onClick={() => setSelectedRequest(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Broadcast Message Modal */}
      {showBroadcastModal && (
        <div className="modal-overlay" onClick={() => setShowBroadcastModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>📢 Broadcast Message</h2>
              <button className="close-modal-btn" onClick={() => setShowBroadcastModal(false)}>×</button>
            </div>
            <div className="modal-content">
              <p className="modal-description">Send a message to all users on the platform</p>
              <div className="form-group">
                <label htmlFor="broadcast-title">Message Title *</label>
                <input
                  type="text"
                  id="broadcast-title"
                  value={broadcastTitle}
                  onChange={(e) => setBroadcastTitle(e.target.value)}
                  placeholder="Enter message title"
                  maxLength={100}
                />
              </div>
              <div className="form-group">
                <label htmlFor="broadcast-message">Message Content *</label>
                <textarea
                  id="broadcast-message"
                  value={broadcastMessage}
                  onChange={(e) => setBroadcastMessage(e.target.value)}
                  placeholder="Enter your broadcast message..."
                  rows={6}
                  maxLength={500}
                />
                <div className="char-count">{broadcastMessage.length}/500</div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="cancel-btn" onClick={() => setShowBroadcastModal(false)}>
                Cancel
              </button>
              <button 
                className="submit-btn" 
                onClick={handleBroadcast}
                disabled={broadcasting || !broadcastTitle.trim() || !broadcastMessage.trim()}
              >
                {broadcasting ? 'Broadcasting...' : '📢 Broadcast'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {showSettingsModal && (
        <div className="modal-overlay" onClick={() => setShowSettingsModal(false)}>
          <div className="modal settings-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>⚙️ Manage Settings</h2>
              <button className="close-modal-btn" onClick={() => setShowSettingsModal(false)}>×</button>
            </div>
            <div className="modal-content">
              <div className="settings-section">
                <h3>Platform Settings</h3>
                <div className="setting-item">
                  <div className="setting-info">
                    <label>Platform Name</label>
                    <p>Chandi Local</p>
                  </div>
                  <button className="edit-btn">Edit</button>
                </div>
                <div className="setting-item">
                  <div className="setting-info">
                    <label>Maintenance Mode</label>
                    <p>Disabled</p>
                  </div>
                  <label className="toggle-switch">
                    <input type="checkbox" />
                    <span className="slider"></span>
                  </label>
                </div>
                <div className="setting-item">
                  <div className="setting-info">
                    <label>Auto-approve Listings</label>
                    <p>Enabled - New listings are automatically approved</p>
                  </div>
                  <label className="toggle-switch">
                    <input type="checkbox" defaultChecked />
                    <span className="slider"></span>
                  </label>
                </div>
              </div>

              <div className="settings-section">
                <h3>Notification Settings</h3>
                <div className="setting-item">
                  <div className="setting-info">
                    <label>Email Notifications</label>
                    <p>Send email notifications for new purchase requests</p>
                  </div>
                  <label className="toggle-switch">
                    <input type="checkbox" defaultChecked />
                    <span className="slider"></span>
                  </label>
                </div>
                <div className="setting-item">
                  <div className="setting-info">
                    <label>Push Notifications</label>
                    <p>Enable browser push notifications</p>
                  </div>
                  <label className="toggle-switch">
                    <input type="checkbox" />
                    <span className="slider"></span>
                  </label>
                </div>
              </div>

              <div className="settings-section">
                <h3>System Information</h3>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">Total Users</span>
                    <span className="info-value">{new Set(listings.map(l => l.sellerId)).size}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Total Listings</span>
                    <span className="info-value">{listings.length}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Active Requests</span>
                    <span className="info-value">{purchaseRequests.length}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">System Status</span>
                    <span className="info-value status-online">Online</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="cancel-btn" onClick={() => setShowSettingsModal(false)}>
                Close
              </button>
              <button className="save-btn" onClick={() => {
                toast.success('Settings saved successfully!')
                setShowSettingsModal(false)
              }}>
                💾 Save Settings
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Notification Details Modal (Admin) */}
      {selectedNotification && (
        <div className="request-modal-overlay" onClick={() => setSelectedNotification(null)}>
          <div className="request-modal" onClick={(e) => e.stopPropagation()}>
            <div className="request-modal-header">
              <h2>Notification Details</h2>
              <button className="close-modal-btn" onClick={() => setSelectedNotification(null)}>×</button>
            </div>
            <div className="request-modal-content">
              <div className="request-detail-item">
                <span className="request-detail-label">Type:</span>
                <span className="request-detail-value">{selectedNotification.type}</span>
              </div>
              <div className="request-detail-item">
                <span className="request-detail-label">Title:</span>
                <span className="request-detail-value">{selectedNotification.title}</span>
              </div>
              <div className="request-detail-item">
                <span className="request-detail-label">Message:</span>
                <span className="request-detail-value">{selectedNotification.message}</span>
              </div>
              <div className="request-detail-item">
                <span className="request-detail-label">Date:</span>
                <span className="request-detail-value">
                  {new Date(selectedNotification.createdAt).toLocaleString()}
                </span>
              </div>
              
              {selectedNotification.meta && (
                <>
                  {selectedNotification.meta.buyerName && (
                    <div className="request-detail-item">
                      <span className="request-detail-label">Buyer:</span>
                      <span className="request-detail-value">{selectedNotification.meta.buyerName}</span>
                    </div>
                  )}
                  {selectedNotification.meta.offeredPrice && (
                    <div className="request-detail-item">
                      <span className="request-detail-label">Offered Price:</span>
                      <span className="request-detail-value">₹{selectedNotification.meta.offeredPrice}</span>
                    </div>
                  )}
                  {selectedNotification.meta.contactOption && (
                    <div className="request-detail-item">
                      <span className="request-detail-label">Contact Method:</span>
                      <span className="request-detail-value">
                        {selectedNotification.meta.contactOption.toUpperCase()}
                      </span>
                    </div>
                  )}
                  {selectedNotification.meta.phoneNumber ? (
                    <div className="request-detail-item">
                      <span className="request-detail-label">Phone Number:</span>
                      <span className="request-detail-value">
                        <span className="phone-number-display">{selectedNotification.meta.phoneNumber}</span>
                        <a 
                          href={`tel:${selectedNotification.meta.phoneNumber}`}
                          className="call-link-btn"
                          onClick={(e) => {
                            e.preventDefault()
                            window.location.href = `tel:${selectedNotification.meta.phoneNumber}`
                          }}
                        >
                          📞 Call Now
                        </a>
                      </span>
                    </div>
                  ) : selectedNotification.meta.contactOption === 'phone' ? (
                    <div className="request-detail-item">
                      <span className="request-detail-label">Phone Number:</span>
                      <span className="request-detail-value" style={{ color: 'var(--text-tertiary)', fontStyle: 'italic' }}>
                        Phone number not provided
                      </span>
                    </div>
                  ) : null}
                  {selectedNotification.meta.notes && (
                    <div className="request-detail-item">
                      <span className="request-detail-label">Notes:</span>
                      <span className="request-detail-value">{selectedNotification.meta.notes}</span>
                    </div>
                  )}
                </>
              )}
            </div>
            <div className="request-modal-footer">
              <button className="close-btn" onClick={() => setSelectedNotification(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
