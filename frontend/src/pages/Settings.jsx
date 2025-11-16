import React, { useState } from 'react'
import './Settings.css'

export default function Settings() {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    broadcastAlerts: true
  })

  const toggleSetting = (key) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  return (
    <div className="settings-page">
      <div className="settings-header">
        <h1>Settings</h1>
        <p>Manage your preferences and notifications</p>
      </div>

      <div className="settings-container">
        <div className="settings-card">
          <h3>Notification Preferences</h3>
          <div className="setting-item">
            <div>
              <p className="setting-label">Email Notifications</p>
              <p className="setting-description">Receive email for new purchase requests</p>
            </div>
            <div
              className={`toggle ${settings.emailNotifications ? 'active' : ''}`}
              onClick={() => toggleSetting('emailNotifications')}
            >
              <div className="toggle-slider"></div>
            </div>
          </div>
          <div className="setting-item">
            <div>
              <p className="setting-label">SMS Notifications</p>
              <p className="setting-description">Get SMS alerts for urgent updates</p>
            </div>
            <div
              className={`toggle ${settings.smsNotifications ? 'active' : ''}`}
              onClick={() => toggleSetting('smsNotifications')}
            >
              <div className="toggle-slider"></div>
            </div>
          </div>
          <div className="setting-item">
            <div>
              <p className="setting-label">Broadcast Alerts</p>
              <p className="setting-description">Notifications for site-wide announcements</p>
            </div>
            <div
              className={`toggle ${settings.broadcastAlerts ? 'active' : ''}`}
              onClick={() => toggleSetting('broadcastAlerts')}
            >
              <div className="toggle-slider"></div>
            </div>
          </div>
        </div>

        <div className="settings-card">
          <h3>Account Settings</h3>
          <div className="setting-item">
            <div>
              <p className="setting-label">Account Type</p>
              <p className="setting-description">Your current role</p>
            </div>
            <p className="setting-value">Admin</p>
          </div>
          <div className="setting-item">
            <div>
              <p className="setting-label">Member Since</p>
              <p className="setting-description">Account creation date</p>
            </div>
            <p className="setting-value">January 2024</p>
          </div>
        </div>
      </div>
    </div>
  )
}
