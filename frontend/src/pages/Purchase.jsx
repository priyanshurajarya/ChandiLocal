import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { AppContext } from '../App'
import toast from 'react-hot-toast'
import './Purchase.css'

export default function Purchase() {
  const { id } = useParams()
  const { user, listings } = useContext(AppContext)
  const navigate = useNavigate()
  const [contactOption, setContactOption] = useState('phone')
  const [priceOption, setPriceOption] = useState('listed')
  const [notes, setNotes] = useState('')
  const [customPrice, setCustomPrice] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [loading, setLoading] = useState(false)

  // Get real listing data from state
  const listing = listings.find(l => l.id === id) || {
    id,
    title: 'Listing not found',
    image: 'https://via.placeholder.com/400',
    price: 0,
    seller: 'Unknown'
  }

  const handleGoBack = () => {
    // Use history to go back to the previous page
    window.history.back()
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!user) {
      toast.error('Please login first')
      return
    }
    setLoading(true)

    try {
      const response = await fetch('http://localhost:5000/api/purchase-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          listingId: id,
          buyerId: user.id,
          buyerName: user.username,
          notes,
          contactOption,
          phoneNumber: contactOption === 'phone' ? phoneNumber.replace(/\D/g, '').slice(-10) : '',
          offeredPrice: priceOption === 'listed' ? listing.price : parseInt(customPrice),
        })
      })

      if (!response.ok) throw new Error('Failed to send request')

      toast.success('✅ Interest sent! Seller will contact you soon.')
      setTimeout(() => navigate('/'), 2000)
    } catch (error) {
      console.error(error)
      toast.error('❌ Failed to send interest')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="purchase-page">
      <div className="purchase-container">
        <button className="purchase-back-button" onClick={handleGoBack}>
          ← Back
        </button>

        <div className="purchase-header">
          <h1>Express Your Interest</h1>
          <p>Complete your request and the seller will contact you</p>
        </div>

        <div className="purchase-layout">
          <form onSubmit={handleSubmit} className="purchase-form-card">
            <div className="form-section">
              <h3>Your Message</h3>
              <div className="form-group">
                <label htmlFor="notes">Additional Notes (optional)</label>
                <textarea
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell the seller about your needs, delivery preferences, or any questions..."
                />
              </div>
            </div>

            <div className="form-section">
              <h3>Preferred Contact Method</h3>
              <div className="contact-options">
                <div
                  className={`contact-option ${contactOption === 'phone' ? 'active' : ''}`}
                  onClick={() => setContactOption('phone')}
                >
                  <div className="contact-option-icon">📱</div>
                  <div className="contact-option-label">Call</div>
                </div>
                <div
                  className={`contact-option ${contactOption === 'sms' ? 'active' : ''}`}
                  onClick={() => setContactOption('sms')}
                >
                  <div className="contact-option-icon">💬</div>
                  <div className="contact-option-label">SMS</div>
                </div>
                <div
                  className={`contact-option ${contactOption === 'email' ? 'active' : ''}`}
                  onClick={() => setContactOption('email')}
                >
                  <div className="contact-option-icon">✉️</div>
                  <div className="contact-option-label">Email</div>
                </div>
              </div>
              {contactOption === 'phone' && (
                <div className="form-group" style={{ marginTop: 'var(--space-4)' }}>
                  <label htmlFor="phoneNumber">Your Phone Number *</label>
                  <input
                    type="tel"
                    id="phoneNumber"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="Enter your 10-digit phone number (e.g., 9876543210)"
                    required
                    pattern="[0-9]{10}"
                    minLength={10}
                    maxLength={10}
                  />
                </div>
              )}
            </div>

            <div className="form-section">
              <h3>Price Agreement</h3>
              <div className="price-options">
                <div
                  className={`price-option ${priceOption === 'listed' ? 'active' : ''}`}
                  onClick={() => setPriceOption('listed')}
                >
                  <div className="price-option-label">Listed Price</div>
                  <div className="price-option-value">₹{listing.price}</div>
                </div>
                <div
                  className={`price-option ${priceOption === 'custom' ? 'active' : ''}`}
                  onClick={() => setPriceOption('custom')}
                >
                  <div className="price-option-label">My Offer</div>
                  <div className="price-option-value">
                    {customPrice ? `₹${customPrice}` : '—'}
                  </div>
                </div>
              </div>
              {priceOption === 'custom' && (
                <div className="form-group" style={{ marginTop: 'var(--space-4)' }}>
                  <label htmlFor="customPrice">Your Offer (₹)</label>
                  <input
                    type="number"
                    id="customPrice"
                    value={customPrice}
                    onChange={(e) => setCustomPrice(e.target.value)}
                    placeholder="Enter your offer"
                    min={listing.price * 0.5}
                    max={listing.price * 1.5}
                  />
                </div>
              )}
            </div>

            <button type="submit" className="submit-button" disabled={loading || (priceOption === 'custom' && !customPrice) || (contactOption === 'phone' && !phoneNumber)}>
              {loading ? 'Sending...' : 'Send Interest'}
            </button>

            <div className="info-box">
              <span>ℹ️</span>
              <span>The seller and admin will receive your request and contact you within 24 hours.</span>
            </div>
          </form>

          <div className="order-summary">
            <h3>Order Summary</h3>
            <img src={listing.image} alt={listing.title} className="order-image" />
            <div className="summary-item">
              <span className="summary-label">Item</span>
              <span className="summary-value">{listing.title}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Listed Price</span>
              <span className="summary-value">₹{listing.price}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Your Offer</span>
              <span className="summary-value">
                {priceOption === 'custom' && customPrice ? `₹${customPrice}` : `₹{listing.price}`}
              </span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Seller</span>
              <span className="summary-value">{listing.seller}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Contact Via</span>
              <span className="summary-value">{contactOption.toUpperCase()}</span>
            </div>
            {contactOption === 'phone' && phoneNumber && (
              <div className="summary-item">
                <span className="summary-label">Phone Number</span>
                <span className="summary-value">{phoneNumber}</span>
              </div>
            )}
            {user && (
              <div className="summary-item">
                <span className="summary-label">Your Name</span>
                <span className="summary-value">{user.username}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
