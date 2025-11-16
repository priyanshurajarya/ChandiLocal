import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import './ListingDetail.css'

export default function ListingDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [selectedImage, setSelectedImage] = useState(0)
  const [listing, setListing] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchListing = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/listings/${id}`)
        if (response.ok) {
          const data = await response.json()
          setListing(data)
        }
      } catch (error) {
        console.error('Error fetching listing:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchListing()
  }, [id])

  if (loading) {
    return (
      <div className="listing-detail-page">
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <p>Loading listing...</p>
        </div>
      </div>
    )
  }

  if (!listing) {
    return (
      <div className="listing-detail-page">
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <p>Listing not found</p>
        </div>
      </div>
    )
  }

  const handleBuyClick = () => {
    navigate(`/buy/${id}`)
  }

  return (
    <div className="listing-detail-page">
      {listing.images && listing.images.length > 0 && (
        <img
          src={listing.images[selectedImage]}
          alt={listing.title}
          className="listing-hero"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/800x400?text=Image+Error'
          }}
        />
      )}

      <div className="listing-detail-container">
        <div className="listing-content">
          <div className="listing-header">
            <span className="listing-category-badge">{listing.category}</span>
            <h1 className="listing-title">{listing.title}</h1>
            <div className="listing-meta">
              <span>📍 {listing.location}</span>
              <span>✓ {listing.status === 'available' ? 'In Stock' : 'Unavailable'}</span>
            </div>
          </div>

          <div className="description-section">
            <h3>About</h3>
            <p>{listing.description}</p>
          </div>

          <div className="specifications">
            <div className="spec-item">
              <div className="spec-label">Category</div>
              <div className="spec-value">{listing.category}</div>
            </div>
            <div className="spec-item">
              <div className="spec-label">Status</div>
              <div className="spec-value">{listing.status === 'available' ? 'Available' : 'Unavailable'}</div>
            </div>
            <div className="spec-item">
              <div className="spec-label">Location</div>
              <div className="spec-value">{listing.location}</div>
            </div>
            {listing.tags && listing.tags.length > 0 && (
              <div className="spec-item">
                <div className="spec-label">Tags</div>
                <div className="spec-value">{listing.tags.join(', ')}</div>
              </div>
            )}
          </div>

          {listing.images && listing.images.length > 1 && (
            <div className="thumbnail-gallery">
              {listing.images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`Thumbnail ${index + 1}`}
                  className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                  onClick={() => setSelectedImage(index)}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/100x100?text=Thumb'
                  }}
                />
              ))}
            </div>
          )}
        </div>

        <div className="sidebar">
          <div className="price-card">
            <div className="price-label">Price</div>
            <div className="price-value">₹{listing.price}</div>
            <span className="availability-badge">✓ {listing.status === 'available' ? 'Available' : 'Unavailable'}</span>
            <button className="interested-button" onClick={handleBuyClick}>
              Interested? Get Details
            </button>
          </div>

          <div className="seller-info">
            <div className="seller-header">
              <div className="seller-avatar">{listing.sellerId?.charAt(0).toUpperCase() || 'S'}</div>
              <div className="seller-details">
                <h4>Local Seller</h4>
                <p className="seller-role">Verified Seller</p>
                <div className="rating">⭐ 4.8</div>
              </div>
            </div>
            <div className="seller-contact">
              <button className="contact-button">📱 Call Seller</button>
              <button className="contact-button">💬 Send Message</button>
              <button className="contact-button">👤 View Profile</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
