# Chandi Local - Project Plan & Workflow

## Overview
A React-based local marketplace app for Chandi city where sellers can list items and buyers can express interest.

## Key Requirements
✅ Seller account: `priyanshurajarya` / `6201311299`
✅ Admin login with management privileges
✅ Real-time listing updates via WebSockets
✅ Per-page CSS files for styling
✅ Purchase request flow with notifications
✅ Modern, responsive design

## Folder Structure

### Frontend (`/frontend`)
```
src/
├── pages/           (Page components + CSS)
├── components/      (Reusable components)
├── styles/         (Global CSS & variables)
├── App.jsx         (Router setup)
└── main.jsx
```

### Backend (`/backend`)
```
src/
└── index.js        (Express + Socket.IO server)
```

## Routes & Pages

| Route | Page | Features |
|-------|------|----------|
| `/` | Home | Browse listings, search, filter |
| `/login` | Login | Seller/Admin authentication |
| `/listing/new` | AddListing | Form to create listing |
| `/listing/:id` | ListingDetail | View full listing details |
| `/buy/:id` | Purchase | Submit purchase request |
| `/admin` | Admin | Dashboard (admin only) |
| `/notifications` | Notifications | View all alerts |
| `/profile/:userId` | Profile | Seller public profile |
| `/settings` | Settings | User preferences |

## Component Hierarchy

```
App
├── Header
├── Main Router
│   ├── Home + ListingGrid
│   ├── Login
│   ├── AddListing + ImageUploader + TagsInput
│   ├── ListingDetail
│   ├── Purchase
│   ├── Admin
│   ├── Notifications
│   ├── Profile
│   └── Settings
└── Footer
```

## API Endpoints

### Listings
- `GET /api/listings` - Get all listings
- `POST /api/listings` - Create listing
- `GET /api/listings/:id` - Get listing details
- `PATCH /api/listings/:id` - Update listing status

### Purchase Requests
- `POST /api/purchase-requests` - Create request
- `GET /api/notifications` - Get notifications

### Auth
- `POST /api/auth/login` - User login

## WebSocket Events

- **new-listing** - Broadcast new listings to all users
- **listing-updated** - Update listing status in real-time
- **notification** - Send notifications to users
- **purchase-request** - Alert seller/admin of new interests

## Design System

### Colors
- Primary: `#2563eb`
- Accent: `#f59e0b`
- Success: `#10b981`
- Danger: `#ef4444`

### Typography
- Display: Poppins
- Body: Inter

### Spacing
Base unit: 1rem (16px)
Scale: 0.25x, 0.5x, 1x, 1.5x, 2x, 2.5x, 3x, 4x, 5x

## Development Workflow

1. **Frontend Development**
   - Start Vite dev server on port 3000
   - Create pages with dedicated CSS files
   - Use Context API for state management
   - Implement routing with React Router v6

2. **Backend Development**
   - Express server on port 5000
   - Socket.IO for real-time updates
   - In-memory data store (MVP)
   - RESTful API endpoints

3. **Integration**
   - Connect frontend to backend via Axios
   - Setup WebSocket connection
   - Test real-time features
   - Implement error handling

## Testing Credentials

**Seller:**
- Username: `priyanshurajarya`
- Password: `6201311299`

**Admin:**
- Any username + password (MVP)

## Deployment Checklist

- [ ] Environment variables configured
- [ ] Build frontend for production
- [ ] Backend running with proper CORS
- [ ] WebSocket connection secure
- [ ] Error boundaries in place
- [ ] Form validation complete
- [ ] Mobile responsiveness tested
- [ ] Accessibility (a11y) checked
- [ ] Performance optimized
- [ ] Security review done

## Future Enhancements

1. Database integration (MongoDB/PostgreSQL)
2. Image hosting (AWS S3/Cloudinary)
3. Email notifications
4. Payment integration
5. Advanced search & filtering
6. User reviews & ratings
7. Direct messaging
8. Mobile app
9. Analytics dashboard
10. Admin reporting tools
