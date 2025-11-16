import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../App'
import './Home.css'

export default function Home() {
  const { listings, loading } = useContext(AppContext)
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  if (loading) {
    return (
      <div className="home-page container">
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <p>Loading listings...</p>
        </div>
      </div>
    )
  }

  const categories = ['all', 'Products', 'Services', 'Places', 'Food']

  const filteredListings = listings.filter((listing) => {
    const matchesSearch = listing.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         listing.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || listing.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="home-page container">
      <div className="home-header">
        <h1>Welcome to Chandi Local</h1>
        <p>Discover amazing local goods, services, and places in your neighborhood</p>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search listings..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button>Search</button>
      </div>

      <div className="filters">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-chip ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredListings.length === 0 ? (
        <div className="no-listings">
          <p>No listings found. Try adjusting your filters.</p>
        </div>
      ) : (
        <div className="listings-grid">
          {filteredListings.map((listing) => (
            <div
              key={listing.id}
              className="listing-card"
              onClick={() => navigate(`/listing/${listing.id}`)}
            >
              <img
                src={listing.images?.[0] || 'https://via.placeholder.com/280x200'}
                alt={listing.title}
                className="listing-image"
              />
              <div className="listing-content">
                <span className="listing-category">{listing.category}</span>
                <h3 className="listing-title">{listing.title}</h3>
                <p className="listing-location">📍 {listing.location}</p>
                <div className="listing-footer">
                  <span className="listing-price">₹{listing.price}</span>
                  <button className="cta-button" onClick={() => navigate(`/listing/${listing.id}`)}>
                    View
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
