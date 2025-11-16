import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../App'
import toast from 'react-hot-toast'
import './AddListing.css'

export default function AddListing() {
  const { user } = useContext(AppContext)
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Products',
    price: '',
    location: '',
    availability: 'available',
    tags: [],
    images: []
  })
  const [tagInput, setTagInput] = useState('')
  const [loading, setLoading] = useState(false)

  if (!user || (user.role !== 'seller' && user.role !== 'admin')) {
    return (
      <div className="add-listing-page container">
        <div className="error-message">
          <p>You must be logged in as a seller or admin to add listings.</p>
        </div>
      </div>
    )
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleAddTag = (e) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault()
      if (!formData.tags.includes(tagInput.trim())) {
        setFormData((prev) => ({
          ...prev,
          tags: [...prev.tags, tagInput.trim()],
        }))
      }
      setTagInput('')
    }
  }

  const handleRemoveTag = (index) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((_, i) => i !== index),
    }))
  }

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files)
    files.forEach((file) => {
      const reader = new FileReader()
      reader.onload = (event) => {
        setFormData((prev) => ({
          ...prev,
          images: [...prev.images, event.target.result],
        }))
      }
      reader.readAsDataURL(file)
    })
  }

  const handleRemoveImage = (index) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('http://localhost:5000/api/listings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          sellerId: user.id,
          price: parseFloat(formData.price),
        })
      })

      if (!response.ok) throw new Error('Failed to create listing')

      const newListing = await response.json()
      toast.success('✅ Listing created! People can see it now.')
      setTimeout(() => navigate('/'), 1500)
    } catch (error) {
      console.error(error)
      toast.error('❌ Failed to create listing')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="add-listing-page">
      <div className="add-listing-header">
        <h1>Add New Listing</h1>
        <p>Share your products, services, or places with Chandi Local</p>
      </div>

      <div className="add-listing-container">
        <form onSubmit={handleSubmit} className="form-section">
          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Fresh Organic Vegetables"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">Category *</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option>Products</option>
              <option>Services</option>
              <option>Places</option>
              <option>Food</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your listing in detail..."
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="price">Price (₹) *</label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="0"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="location">Location *</label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g., Sector 17, Chandigarh"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="availability">Availability *</label>
            <select
              id="availability"
              name="availability"
              value={formData.availability}
              onChange={handleChange}
              required
            >
              <option value="available">Available</option>
              <option value="limited">Limited Stock</option>
              <option value="pre-order">Pre-order</option>
            </select>
          </div>

          <div className="form-group">
            <label>Tags (press Enter to add)</label>
            <div className="tags-input">
              {formData.tags.map((tag, index) => (
                <span key={index} className="tag">
                  {tag}
                  <button type="button" onClick={() => handleRemoveTag(index)}>×</button>
                </span>
              ))}
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleAddTag}
                placeholder="Add tags..."
              />
            </div>
          </div>

          <div className="form-group">
            <label>Images</label>
            <label className="image-uploader">
              <div className="upload-icon">📷</div>
              <div>Click to upload images</div>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
              />
            </label>
            {formData.images.length > 0 && (
              <div className="uploaded-images">
                {formData.images.map((image, index) => (
                  <div key={index} className="image-thumbnail">
                    <img src={image} alt={`Preview ${index + 1}`} />
                    <button
                      type="button"
                      className="remove-image"
                      onClick={() => handleRemoveImage(index)}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="submit-group">
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? 'Creating...' : 'Create Listing'}
            </button>
          </div>
        </form>

        <div className="preview-panel">
          <h3>Preview</h3>
          {formData.images.length > 0 && (
            <img src={formData.images[0]} alt="Preview" className="preview-image" />
          )}
          <div className="preview-info">
            <div className="preview-row">
              <span className="preview-label">Title</span>
              <span className="preview-value">{formData.title || 'N/A'}</span>
            </div>
            <div className="preview-row">
              <span className="preview-label">Category</span>
              <span className="preview-value">{formData.category}</span>
            </div>
            <div className="preview-row">
              <span className="preview-label">Price</span>
              <span className="preview-value">₹{formData.price || '0'}</span>
            </div>
            <div className="preview-row">
              <span className="preview-label">Location</span>
              <span className="preview-value">{formData.location || 'N/A'}</span>
            </div>
            <div className="preview-row">
              <span className="preview-label">Tags</span>
              <span className="preview-value">{formData.tags.length} added</span>
            </div>
            <div className="preview-row">
              <span className="preview-label">Images</span>
              <span className="preview-value">{formData.images.length} uploaded</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
