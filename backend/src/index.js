import express from 'express'
import cors from 'cors'
import { createServer } from 'http'
import { Server } from 'socket.io'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const httpServer = createServer(app)
const io = new Server(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
})

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Store for listings and notifications (in-memory for MVP)
const listings = []
const notifications = []
const purchaseRequests = []

// Routes

// GET /api/listings - Get all listings
app.get('/api/listings', (req, res) => {
  res.json(listings)
})

// POST /api/listings - Create new listing
app.post('/api/listings', (req, res) => {
  const { title, description, price, category, location, images, sellerId, tags } = req.body

  if (!title || !price || !category || !location) {
    return res.status(400).json({ error: 'Missing required fields' })
  }

  const newListing = {
    id: Date.now().toString(),
    title,
    description,
    price: parseFloat(price),
    category,
    location,
    images: images || [],
    sellerId,
    tags: tags || [],
    status: 'available',
    createdAt: new Date().toISOString()
  }

  listings.push(newListing)

  // Broadcast to all connected clients
  io.emit('new-listing', newListing)

  res.status(201).json(newListing)
})

// GET /api/listings/:id - Get listing by ID
app.get('/api/listings/:id', (req, res) => {
  const listing = listings.find(l => l.id === req.params.id)
  if (!listing) {
    return res.status(404).json({ error: 'Listing not found' })
  }
  res.json(listing)
})

// PATCH /api/listings/:id - Update listing status
app.patch('/api/listings/:id', (req, res) => {
  const { status } = req.body
  const listing = listings.find(l => l.id === req.params.id)

  if (!listing) {
    return res.status(404).json({ error: 'Listing not found' })
  }

  listing.status = status || listing.status
  io.emit('listing-updated', listing)

  res.json(listing)
})

// POST /api/purchase-requests - Create purchase request
app.post('/api/purchase-requests', (req, res) => {
  const { listingId, buyerId, buyerName, notes, contactOption, offeredPrice } = req.body

  const purchaseRequest = {
    id: Date.now().toString(),
    listingId,
    buyerId,
    buyerName,
    notes,
    contactOption,
    offeredPrice: parseFloat(offeredPrice),
    status: 'pending',
    createdAt: new Date().toISOString()
  }

  purchaseRequests.push(purchaseRequest)

  // Create notifications for seller and admin
  const listing = listings.find(l => l.id === listingId)
  const notification = {
    id: Date.now().toString(),
    type: 'purchase-request',
    title: `New Purchase Request for ${listing?.title}`,
    message: `${buyerName} is interested in your listing. Offered price: ₹${offeredPrice}`,
    listingId,
    fromUserId: buyerId,
    read: false,
    createdAt: new Date().toISOString(),
    meta: purchaseRequest
  }

  notifications.push(notification)
  io.emit('notification', notification)

  res.status(201).json(purchaseRequest)
})

// GET /api/notifications - Get all notifications
app.get('/api/notifications', (req, res) => {
  res.json(notifications)
})

// Authentication routes (simplified for MVP)
app.post('/api/auth/login', (req, res) => {
  const { username, password, role } = req.body

  // Check seller credentials - accept any
  if (role === 'seller') {
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password required' })
    }
    return res.json({
      user: {
        id: Date.now().toString(),
        username: username,
        role: 'seller'
      }
    })
  }

  // Admin login - accept any
  if (role === 'admin') {
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password required' })
    }
    return res.json({
      user: {
        id: Date.now().toString(),
        username: username,
        role: 'admin'
      }
    })
  }

  res.status(401).json({ error: 'Invalid role' })
})

// WebSocket connections
io.on('connection', (socket) => {
  console.log('User connected:', socket.id)

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id)
  })

  // Broadcast message to all users
  socket.on('broadcast', (data) => {
    io.emit('broadcast', data)
  })
})

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() })
})

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ error: 'Internal server error' })
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' })
})

// Start server
const PORT = process.env.PORT || 5000
httpServer.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`)
  console.log(`📦 WebSocket ready on ws://localhost:${PORT}`)
  console.log(`\n💡 API endpoints:`)
  console.log(`   GET  /api/listings`)
  console.log(`   POST /api/listings`)
  console.log(`   GET  /api/listings/:id`)
  console.log(`   POST /api/purchase-requests`)
  console.log(`   GET  /api/notifications`)
  console.log(`   POST /api/auth/login`)
})
