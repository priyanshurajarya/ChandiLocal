import React, { useContext, useState } from 'react'
import { AppContext } from '../App'
import './Notifications.css'

export default function Notifications() {
  const { notifications } = useContext(AppContext)
  const [filter, setFilter] = useState('all')
  const [selectedNotification, setSelectedNotification] = useState(null)

  const filteredNotifications = filter === 'all' 
    ? notifications 
    : notifications.filter(n => n.type === filter)

  return (
    <div className="notifications-page">
      <div className="notifications-header">
        <h1>Notifications Center</h1>
        <p>Stay updated with your listings and purchase requests</p>
      </div>

      <div className="notifications-container">
        <div className="notifications-filters">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button
            className={`filter-btn ${filter === 'purchase-request' ? 'active' : ''}`}
            onClick={() => setFilter('purchase-request')}
          >
            Purchase Requests
          </button>
          <button
            className={`filter-btn ${filter === 'new-listing' ? 'active' : ''}`}
            onClick={() => setFilter('new-listing')}
          >
            Listings
          </button>
        </div>

        <div className="notifications-list">
          {filteredNotifications.length === 0 ? (
            <div style={{ padding: '40px', textAlign: 'center', color: '#999' }}>
              <p>No notifications yet. When someone requests your listing, you'll see it here.</p>
            </div>
          ) : (
            filteredNotifications.map((notif) => (
              <div 
                key={notif.id} 
                className="notification-card"
                onClick={() => setSelectedNotification(notif)}
              >
                <div className="notification-header">
                  <span className="notification-type">{notif.type}</span>
                  <span className="notification-time">
                    {new Date(notif.createdAt).toLocaleString()}
                  </span>
                </div>
                <h3 className="notification-title">{notif.title}</h3>
                <p className="notification-message">{notif.message}</p>
                {notif.meta && (
                  <>
                    <p className="notification-meta">💰 Offered: ₹{notif.meta.offeredPrice}</p>
                    {notif.meta.phoneNumber && notif.meta.phoneNumber.length > 0 && (
                      <p className="notification-meta" style={{ color: 'var(--primary)', fontWeight: 600 }}>📞 Phone: {notif.meta.phoneNumber}</p>
                    )}
                    {notif.meta.contactOption && (
                      <p className="notification-meta">📧 Contact: {notif.meta.contactOption.toUpperCase()}</p>
                    )}
                  </>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Notification Details Modal */}
      {selectedNotification && (
        <div className="notification-modal-overlay" onClick={() => setSelectedNotification(null)}>
          <div className="notification-modal" onClick={(e) => e.stopPropagation()}>
            <div className="notification-modal-header">
              <h2>Notification Details</h2>
              <button className="close-modal-btn" onClick={() => setSelectedNotification(null)}>×</button>
            </div>
            <div className="notification-modal-content">
              <div className="notification-detail-item">
                <span className="notification-detail-label">Type:</span>
                <span className="notification-detail-value">{selectedNotification.type}</span>
              </div>
              <div className="notification-detail-item">
                <span className="notification-detail-label">Title:</span>
                <span className="notification-detail-value">{selectedNotification.title}</span>
              </div>
              <div className="notification-detail-item">
                <span className="notification-detail-label">Message:</span>
                <span className="notification-detail-value">{selectedNotification.message}</span>
              </div>
              <div className="notification-detail-item">
                <span className="notification-detail-label">Date:</span>
                <span className="notification-detail-value">
                  {new Date(selectedNotification.createdAt).toLocaleString()}
                </span>
              </div>
              
              {selectedNotification.meta && (
                <>
                  {selectedNotification.meta.buyerName && (
                    <div className="notification-detail-item">
                      <span className="notification-detail-label">Buyer:</span>
                      <span className="notification-detail-value">{selectedNotification.meta.buyerName}</span>
                    </div>
                  )}
                  {selectedNotification.meta.offeredPrice && (
                    <div className="notification-detail-item">
                      <span className="notification-detail-label">Offered Price:</span>
                      <span className="notification-detail-value">₹{selectedNotification.meta.offeredPrice}</span>
                    </div>
                  )}
                  {selectedNotification.meta.contactOption && (
                    <div className="notification-detail-item">
                      <span className="notification-detail-label">Contact Method:</span>
                      <span className="notification-detail-value">
                        {selectedNotification.meta.contactOption.toUpperCase()}
                      </span>
                    </div>
                  )}
                  {selectedNotification.meta.phoneNumber ? (
                    <div className="notification-detail-item">
                      <span className="notification-detail-label">Phone Number:</span>
                      <span className="notification-detail-value">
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
                    <div className="notification-detail-item">
                      <span className="notification-detail-label">Phone Number:</span>
                      <span className="notification-detail-value" style={{ color: 'var(--text-tertiary)', fontStyle: 'italic' }}>
                        Phone number not provided
                      </span>
                    </div>
                  ) : null}
                  {selectedNotification.meta.notes && (
                    <div className="notification-detail-item">
                      <span className="notification-detail-label">Notes:</span>
                      <span className="notification-detail-value">{selectedNotification.meta.notes}</span>
                    </div>
                  )}
                </>
              )}
            </div>
            <div className="notification-modal-footer">
              <button className="close-btn" onClick={() => setSelectedNotification(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
