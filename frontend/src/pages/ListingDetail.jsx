import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import './ListingDetail.css'

export default function ListingDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [selectedImage, setSelectedImage] = useState(0)

  // Mock listing data - in production, fetch from API
  const listing = {
    id,
    title: 'Premium Coffee Beans from Local Farm',
    category: 'Food',
    price: 450,
    location: 'Sector 17, Chandi',
    availability: 'In Stock',
    rating: 4.8,
    reviews: 24,
    images: [
      'https://images.unsplash.com/photo-1559056199-641a0ac8b3f4?w=800',
      'https://images.unsplash.com/photo-1447933601403-0c6688bcb4d8?w=800',
      'https://images.unsplash.com/photo-1522992319-0365e4f11656?w=800',
    ],
    description: 'High-quality, freshly roasted coffee beans sourced directly from a local farm in Himachal Pradesh. Perfect for coffee enthusiasts who appreciate the finest flavors. Each batch is roasted to perfection for optimal taste and aroma.',
    tags: ['Organic', 'Fresh', 'Local', 'Premium'],
    seller: {
      name: 'Priyanshu Rajarya',
      role: 'Verified Seller',
      avatar: 'P',
      contact: 'priyanshurajarya',
      rating: 4.9
    }
  }

  const handleBuyClick = () => {
    navigate(`/buy/${id}`)
  }

  return (
    <div className="listing-detail-page">
      <img
        src={listing.images[selectedImage]}
        alt={listing.title}
        className="listing-hero"
      />

      <div className="listing-detail-container">
        <div className="listing-content">
          <div className="listing-header">
            <span className="listing-category-badge">{listing.category}</span>
            <h1 className="listing-title">{listing.title}</h1>
            <div className="listing-meta">
              <span>📍 {listing.location}</span>
              <span className="rating">⭐ {listing.rating} ({listing.reviews} reviews)</span>
              <span>✓ {listing.availability}</span>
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
              <div className="spec-label">Availability</div>
              <div className="spec-value">{listing.availability}</div>
            </div>
            <div className="spec-item">
              <div className="spec-label">Location</div>
              <div className="spec-value">{listing.location}</div>
            </div>
            <div className="spec-item">
              <div className="spec-label">Tags</div>
              <div className="spec-value">{listing.tags.join(', ')}</div>
            </div>
          </div>

          <div className="thumbnail-gallery">
            {listing.images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`Thumbnail ${index + 1}`}
                className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                onClick={() => setSelectedImage(index)}
              />
            ))}
          </div>
        </div>

        <div className="sidebar">
          <div className="price-card">
            <div className="price-label">Starting from</div>
            <div className="price-value">₹{listing.price}</div>
            <span className="availability-badge">✓ {listing.availability}</span>
            <button className="interested-button" onClick={handleBuyClick}>
              Interested? Get Details
            </button>
          </div>

          <div className="seller-info">
            <div className="seller-header">
              <div className="seller-avatar">{listing.seller.avatar}</div>
              <div className="seller-details">
                <h4>{listing.seller.name}</h4>
                <p className="seller-role">{listing.seller.role}</p>
                <div className="rating">⭐ {listing.seller.rating}</div>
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
