import React from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer>
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-section">
            <h4>About</h4>
            <Link to="/">Home</Link>
            <Link to="/">About Us</Link>
            <Link to="/">Contact</Link>
          </div>

          <div className="footer-section">
            <h4>Categories</h4>
            <Link to="/">Products</Link>
            <Link to="/">Services</Link>
            <Link to="/">Places</Link>
            <Link to="/">Food</Link>
          </div>

          <div className="footer-section">
            <h4>For Sellers</h4>
            <Link to="/listing/new">Add Listing</Link>
            <Link to="/notifications">Manage Listings</Link>
            <Link to="/">Seller Guidelines</Link>
          </div>

          <div className="footer-section">
            <h4>Community</h4>
            <Link to="/">Blog</Link>
            <Link to="/">Help & Support</Link>
            <Link to="/">Terms & Privacy</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 Chandi Local. Supporting local businesses in Chandi.</p>
          <p className="creator">Created by <strong>Priyanshu Raj Arya</strong></p>
        </div>
      </div>
    </footer>
  )
}
