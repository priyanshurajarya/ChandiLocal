# Development Setup Guide

## Quick Start

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Dependencies are automatically installed for frontend and backend
# (npm workspaces)
```

### 2. Start Backend Server

```bash
cd backend
npm run dev
```

**Expected Output:**
```
🚀 Server running on http://localhost:5000
📦 WebSocket ready on ws://localhost:5000
```

### 3. Start Frontend Dev Server

In a new terminal:
```bash
cd frontend
npm run dev
```

**Expected Output:**
```
  VITE v5.0.0  ready in 123 ms

  ➜  Local:   http://localhost:3000/
  ➜  press h to show help
```

### 4. Open Browser

Navigate to `http://localhost:3000`

## Testing the App

### Login as Seller
1. Click "Login" button
2. Select "Seller" tab
3. Use credentials:
   - Username: `priyanshurajarya`
   - Password: `6201311299`
4. Click "Sign In"

### Create a Listing
1. After login, click "Add Listing"
2. Fill in the form:
   - Title: "Premium Coffee Beans"
   - Category: "Food"
   - Price: "450"
   - Location: "Sector 17, Chandigarh"
   - Description: "Fresh roasted coffee from local farm"
   - Add tags and images
3. Click "Create Listing"

### View Listings
1. Go to Home page
2. See your listing in the grid
3. Click on any listing to view details
4. Click "Interested? Get Details" to submit purchase request

### Admin Dashboard
1. Login as Admin
2. Navigate to `/admin`
3. View notifications and purchase requests
4. Manage active listings

## Troubleshooting

### Port Already in Use

If port 3000 or 5000 is already in use:

**Frontend** - Vite will automatically use next available port
**Backend** - Change PORT in `.env` file:
```
PORT=5001
```

### CORS Errors

Make sure `CLIENT_URL` in `backend/.env` matches your frontend URL:
```
CLIENT_URL=http://localhost:3000
```

### WebSocket Not Connecting

1. Check backend is running
2. Check `VITE_API_URL` in `frontend/.env`:
   ```
   VITE_API_URL=http://localhost:5000
   ```

### Module Not Found Errors

Make sure to install dependencies:
```bash
npm install  # Root
cd frontend && npm install  # Frontend
cd backend && npm install   # Backend
```

## File Structure Reminder

```
ChandiLocal/
├── frontend/
│   ├── src/
│   │   ├── pages/          ← Page components + CSS files
│   │   ├── components/     ← Header, Footer, etc.
│   │   ├── styles/         ← Global CSS
│   │   └── App.jsx         ← Router
│   └── package.json
├── backend/
│   ├── src/
│   │   └── index.js        ← Express + Socket.IO
│   └── package.json
├── README.md               ← Full documentation
└── PROJECT_PLAN.md         ← Detailed plan
```

## Key Endpoints

### Frontend Routes
- `GET /` - Home
- `GET /login` - Login page
- `GET /listing/new` - Create listing
- `GET /listing/:id` - Listing details
- `GET /buy/:id` - Purchase request
- `GET /admin` - Admin dashboard
- `GET /notifications` - Notifications
- `GET /profile/:userId` - Profile
- `GET /settings` - Settings

### Backend API Routes
- `GET /api/listings` - All listings
- `POST /api/listings` - Create listing
- `GET /api/listings/:id` - Get listing
- `PATCH /api/listings/:id` - Update listing
- `POST /api/purchase-requests` - Create request
- `GET /api/notifications` - Get notifications
- `POST /api/auth/login` - Login
- `GET /api/health` - Health check

## Next Steps

1. ✅ Setup complete!
2. 📝 Modify content as needed
3. 🎨 Customize colors in `frontend/src/styles/index.css`
4. 💾 Add database integration
5. 📁 Implement file storage for images
6. 🔐 Setup proper authentication
7. 🚀 Deploy to production

## Resources

- React: https://react.dev
- React Router: https://reactrouter.com
- Express: https://expressjs.com
- Socket.IO: https://socket.io
- Vite: https://vitejs.dev

---

**Happy developing! 🚀**
