# Chandi Local - Local Marketplace Platform

A modern React web app that helps residents of Chandi city discover, list, and buy local goods and services in their neighbourhood.

## 🎯 Features

- **Browse Listings**: Explore local products, services, and places with advanced filtering
- **Seller Account**: Privileged seller account can add listings (special credentials: `priyanshurajarya` / `6201311299`)
- **Admin Dashboard**: Manage listings, view notifications, and handle purchase requests
- **Real-time Updates**: WebSocket integration for instant listing and notification broadcasts
- **Purchase Requests**: Buyers can express interest with custom offers and preferred contact methods
- **Responsive Design**: Mobile-first, modern UI with CSS variables and smooth animations
- **Per-page Styling**: Each route has its own CSS file for maintainable styling

## 📁 Project Structure

```
ChandiLocal/
├── frontend/                    # React Vite app
│   ├── src/
│   │   ├── pages/              # Page components with individual CSS files
│   │   │   ├── Home.jsx & Home.css
│   │   │   ├── Login.jsx & Login.css
│   │   │   ├── AddListing.jsx & AddListing.css
│   │   │   ├── ListingDetail.jsx & ListingDetail.css
│   │   │   ├── Purchase.jsx & Purchase.css
│   │   │   ├── Admin.jsx & Admin.css
│   │   │   ├── Notifications.jsx & Notifications.css
│   │   │   ├── Profile.jsx & Profile.css
│   │   │   └── Settings.jsx & Settings.css
│   │   ├── components/         # Shared components
│   │   │   ├── Header.jsx & Header.css
│   │   │   └── Footer.jsx & Footer.css
│   │   ├── styles/
│   │   │   └── index.css       # Global styles & CSS variables
│   │   ├── App.jsx             # Router & context setup
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
└── backend/                     # Node.js Express API
    ├── src/
    │   └── index.js            # Express server with Socket.IO
    ├── package.json
    └── .env
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:3000`

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

Backend runs on `http://localhost:5000`

## 🔐 Authentication

### Seller Login (Hardcoded for MVP)
- **Username**: `priyanshurajarya`
- **Password**: `6201311299`

### Admin Login
- Username and password can be any value (simplified for MVP, implement proper validation in production)

## 📱 Available Routes

| Route | Component | Purpose |
|-------|-----------|---------|
| `/` | Home | Browse listings with filters |
| `/login` | Login | Authenticate as seller or admin |
| `/listing/new` | AddListing | Create new listing |
| `/listing/:id` | ListingDetail | View listing details |
| `/buy/:id` | Purchase | Submit interest/purchase request |
| `/admin` | Admin | Admin dashboard (admin only) |
| `/notifications` | Notifications | View all notifications |
| `/profile/:userId` | Profile | View seller profile |
| `/settings` | Settings | User preferences |

## 🎨 Design System

### Colors
- **Primary**: `#2563eb` (Blue)
- **Accent**: `#f59e0b` (Amber)
- **Success**: `#10b981` (Green)
- **Danger**: `#ef4444` (Red)

### Typography
- **Display Font**: Poppins (headings)
- **Body Font**: Inter (text)

### Spacing Scale
- `--space-4`: 1rem (base unit)
- Increments: 0.25rem, 0.5rem, 0.75rem, 1rem, 1.5rem, 2rem, etc.

### Responsive Breakpoints
- Mobile: Default
- Tablet: 768px and up
- Desktop: 1200px max container width

## 📡 WebSocket Events

The application uses Socket.IO for real-time updates:

- `new-listing`: Broadcast when a new listing is created
- `listing-updated`: Notify when listing status changes
- `notification`: Push notifications to relevant users
- `purchase-request`: Alert sellers/admin of new purchase requests

## 🔄 Data Models

### User
```javascript
{
  id: string,
  username: string,
  role: 'visitor' | 'seller' | 'admin',
  contact: string
}
```

### Listing
```javascript
{
  id: string,
  title: string,
  description: string,
  images: string[],
  price: number,
  category: string,
  location: string,
  tags: string[],
  sellerId: string,
  status: 'available' | 'sold' | 'hidden',
  createdAt: ISO8601
}
```

### Notification
```javascript
{
  id: string,
  type: 'new-listing' | 'purchase-request' | 'admin-broadcast',
  title: string,
  message: string,
  listingId: string,
  fromUserId: string,
  read: boolean,
  createdAt: ISO8601
}
```

### PurchaseRequest
```javascript
{
  id: string,
  listingId: string,
  buyerId: string | null,
  buyerName: string,
  notes: string,
  contactOption: 'phone' | 'sms' | 'email',
  offeredPrice: number,
  status: 'pending' | 'approved' | 'rejected',
  createdAt: ISO8601
}
```

## 🛠️ Key Technologies

### Frontend
- **React 18** - UI framework
- **React Router v6** - Client-side routing
- **Vite** - Build tool
- **Socket.IO Client** - Real-time communication
- **Axios** - HTTP client
- **Framer Motion** - Animations
- **React Hot Toast** - Notifications

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **Socket.IO** - WebSocket server
- **Bcrypt** - Password hashing (for production)
- **JWT** - Token-based auth (for production)
- **Mongoose** - MongoDB ODM (optional for production)

## 🔐 Security Notes

⚠️ **MVP Implementation**: Credentials are currently hardcoded for demo purposes.

**Production Checklist:**
- [ ] Use environment variables for all secrets
- [ ] Implement proper password hashing with bcrypt
- [ ] Use JWT for session management
- [ ] Add rate limiting
- [ ] Validate all input on backend
- [ ] Use HTTPS only
- [ ] Secure session cookies
- [ ] Implement CSRF protection
- [ ] Add request validation middleware
- [ ] Log security events

## 📊 Next Steps (Post-MVP)

1. **Database Integration**: Connect to MongoDB/PostgreSQL
2. **File Storage**: Integrate AWS S3 or Cloudinary for images
3. **Email Service**: SendGrid/AWS SES for notifications
4. **Payment Gateway**: Stripe/Razorpay integration
5. **Advanced Search**: Elasticsearch for better filtering
6. **User Reviews**: Add rating and review system
7. **Messaging**: Direct message system between buyers and sellers
8. **Analytics**: Track user behavior and popular listings
9. **Admin Tools**: Advanced reporting and analytics
10. **Mobile App**: React Native version for iOS/Android

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📄 License

ISC

## 👨‍💻 Developer

Built for Chandi Local - Supporting local businesses and communities.

---

**Happy listing! 🎉**
