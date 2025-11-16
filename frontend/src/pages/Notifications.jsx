import React, { useContext, useState } from 'react'
import { AppContext } from '../App'
import './Notifications.css'

export default function Notifications() {
  const { notifications } = useContext(AppContext)
  const [filter, setFilter] = useState('all')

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
              <div key={notif.id} className="notification-card">
                <div className="notification-header">
                  <span className="notification-type">{notif.type}</span>
                  <span className="notification-time">
                    {new Date(notif.createdAt).toLocaleString()}
                  </span>
                </div>
                <h3 className="notification-title">{notif.title}</h3>
                <p className="notification-message">{notif.message}</p>
                {notif.meta && <p className="notification-meta">💰 Offered: ₹{notif.meta.offeredPrice}</p>}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
