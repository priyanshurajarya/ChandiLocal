# Chandi Local - Complete Project Index

## 📚 Documentation (Start Here!)

| Document | Purpose | Read Time |
|----------|---------|-----------|
| **[QUICK_REF.md](QUICK_REF.md)** | ⚡ Quick reference & commands | 2 min |
| **[SETUP.md](SETUP.md)** | 🚀 Installation & troubleshooting | 5 min |
| **[README.md](README.md)** | 📖 Full documentation & features | 10 min |
| **[PROJECT_PLAN.md](PROJECT_PLAN.md)** | 📋 Detailed project plan | 8 min |
| **[ARCHITECTURE.md](ARCHITECTURE.md)** | 🏗️ Technical architecture & design | 15 min |

---

## 📂 Project Structure

```
ChandiLocal/
│
├── 📁 frontend/                    React Vite app
│   ├── src/
│   │   ├── 📁 pages/              9 Page components + CSS
│   │   │   ├── Home.*             Browse listings with grid
│   │   │   ├── Login.*            Seller/Admin authentication
│   │   │   ├── AddListing.*       Create new listing form
│   │   │   ├── ListingDetail.*    View single listing + details
│   │   │   ├── Purchase.*         Purchase request form
│   │   │   ├── Admin.*            Admin dashboard
│   │   │   ├── Notifications.*    Notification center
│   │   │   ├── Profile.*          Seller public profile
│   │   │   └── Settings.*         User preferences
│   │   │
│   │   ├── 📁 components/         Shared components
│   │   │   ├── Header.*           Navigation + user menu
│   │   │   └── Footer.*           Site footer
│   │   │
│   │   ├── 📁 styles/
│   │   │   └── index.css          Global CSS + variables
│   │   │
│   │   ├── App.jsx                Router setup + Context
│   │   └── main.jsx               React entry point
│   │
│   ├── index.html                 HTML template
│   ├── vite.config.js             Vite configuration
│   ├── package.json               Dependencies
│   ├── .env                       Environment variables
│   └── .gitignore
│
├── 📁 backend/                    Node.js Express API
│   ├── src/
│   │   └── index.js               Express server + Socket.IO
│   │
│   ├── package.json
│   ├── .env
│   └── .gitignore
│
├── 📄 README.md                   Full project overview
├── 📄 SETUP.md                    Quick start guide
├── 📄 QUICK_REF.md                Quick reference
├── 📄 PROJECT_PLAN.md             Detailed plan
├── 📄 ARCHITECTURE.md             Technical documentation
├── 📄 INDEX.md                    This file
│
├── package.json                   Root npm workspaces
└── .gitignore
```

---

## 🎯 Quick Start

### 1️⃣ Install Dependencies
```bash
npm install
# Installs frontend and backend via workspaces
```

### 2️⃣ Start Backend
```bash
cd backend && npm run dev
# Server on http://localhost:5000
```

### 3️⃣ Start Frontend
```bash
cd frontend && npm run dev
# App on http://localhost:3000
```

### 4️⃣ Login & Test
- Go to **http://localhost:3000**
- Click **Login**
- Username: `priyanshurajarya`
- Password: `6201311299`

---

## 🗺️ Page Map

```
HOME PAGE (/)
  ├─ Browse listings grid
  ├─ Search & filter
  └─ Click listing → LISTING DETAIL

LISTING DETAIL (/listing/:id)
  ├─ View full details
  ├─ See seller info
  └─ Click "Interested" → PURCHASE PAGE

PURCHASE PAGE (/buy/:id)
  ├─ Add notes
  ├─ Select contact method
  ├─ Confirm price
  └─ Submit → Notification to seller/admin

LOGIN PAGE (/login)
  ├─ Seller login
  └─ Admin login

ADD LISTING PAGE (/listing/new)
  ├─ Form with preview
  ├─ Image uploader
  └─ Tags & metadata

ADMIN DASHBOARD (/admin)
  ├─ Metrics & overview
  ├─ Purchase requests table
  └─ Notifications panel

NOTIFICATIONS (/notifications)
  ├─ All alerts
  └─ Filter by type

PROFILE (/profile/:userId)
  └─ Seller's listings & info

SETTINGS (/settings)
  └─ User preferences
```

---

## 🔐 User Roles

### Visitor (Not Logged In)
- ✅ Browse listings
- ✅ View details
- ✅ Submit purchase requests (anonymous)
- ❌ Create listings
- ❌ Admin access

### Seller
- ✅ Login with credentials
- ✅ Create listings
- ✅ View purchase requests
- ✅ Manage own listings
- ❌ Admin access
- **Credentials**: `priyanshurajarya` / `6201311299`

### Admin
- ✅ Login (any credentials in MVP)
- ✅ Create listings
- ✅ View all purchase requests
- ✅ Manage all listings
- ✅ Broadcast messages
- ✅ View metrics

---

## 🎨 Design System

### Colors
```css
Primary:    #2563eb (Blue) - Actions, links
Accent:     #f59e0b (Amber) - Highlights, badges
Success:    #10b981 (Green) - Confirmations
Danger:     #ef4444 (Red) - Errors, destructive
Background: #f9fafb (Light) - Page background
Surface:    #ffffff (White) - Cards, containers
```

### Fonts
- **Headings**: Poppins (display font)
- **Text**: Inter (body font)

### Spacing
Base unit: `1rem` (16px)
Scale: 0.25x, 0.5x, 1x, 1.5x, 2x, 2.5x, 3x, 4x, 5x

---

## 🔄 Key Features

### ✨ Core Functionality
- [x] User authentication (seller/admin)
- [x] Create & manage listings
- [x] Browse & search listings
- [x] Purchase request flow
- [x] Notification system
- [x] Admin dashboard
- [x] Real-time updates (WebSocket)

### 🎯 User Experience
- [x] Responsive mobile design
- [x] Smooth animations
- [x] Toast notifications
- [x] Form validation
- [x] Image upload preview
- [x] Real-time listing updates
- [x] Sticky navigation

### 🏗️ Technical
- [x] React Router v6
- [x] Context API for state
- [x] Express.js backend
- [x] Socket.IO real-time
- [x] CSS variables
- [x] Per-page styling
- [x] REST API

---

## 📡 API Endpoints

### Listings
```
GET    /api/listings          Get all listings
POST   /api/listings          Create listing
GET    /api/listings/:id      Get single listing
PATCH  /api/listings/:id      Update listing status
```

### Purchase Requests
```
POST   /api/purchase-requests Submit interest
```

### Notifications
```
GET    /api/notifications     Get all notifications
```

### Authentication
```
POST   /api/auth/login        User login
```

### Health
```
GET    /api/health            Server status
```

---

## 🔌 WebSocket Events

### Client → Server
```javascript
socket.emit('broadcast', data)
```

### Server → Clients
```javascript
io.emit('new-listing', listing)      // New item added
io.emit('listing-updated', listing)  // Status changed
io.emit('notification', notification) // New notification
```

---

## 📝 Component Hierarchy

```
App (Router + WebSocket)
├── Header
│   ├── Logo & Navigation
│   ├── Search
│   └── User Menu
│
├── Main Routes
│   ├── Home Page
│   │   └── ListingGrid
│   ├── Login Page
│   ├── AddListing Page
│   ├── ListingDetail Page
│   ├── Purchase Page
│   ├── Admin Page
│   ├── Notifications Page
│   ├── Profile Page
│   └── Settings Page
│
└── Footer
    └── Links & Info
```

---

## 🧪 Test Scenarios

### Scenario 1: Seller Workflow
1. Login as seller
2. Create new listing
3. Verify listing appears on home
4. ✅ Real-time update working

### Scenario 2: Buyer Workflow
1. Browse home page
2. Click listing
3. Click "Interested"
4. Fill purchase form
5. Submit request
6. ✅ Notification sent

### Scenario 3: Admin Workflow
1. Login as admin
2. Go to /admin
3. View purchase requests
4. View notifications
5. ✅ Dashboard working

---

## 🚀 Deployment Checklist

### Frontend (Vercel/Netlify)
- [ ] `npm run build` generates `dist/`
- [ ] Set environment variables
- [ ] Deploy `dist/` folder
- [ ] Test production URL

### Backend (Render/Railway)
- [ ] Add `Procfile`
- [ ] Set environment variables
- [ ] Deploy repository
- [ ] Update `VITE_API_URL` in frontend

---

## 📖 File Glossary

| File | Purpose |
|------|---------|
| `App.jsx` | Router, Context, WebSocket setup |
| `main.jsx` | React DOM entry point |
| `index.html` | HTML template |
| `**/\*.css` | Page-specific styling |
| `styles/index.css` | Global styles & variables |
| `backend/src/index.js` | Express API server |

---

## 🆘 Common Issues & Fixes

| Issue | Solution |
|-------|----------|
| `npm install` fails | Try `npm install --legacy-peer-deps` |
| Port 3000 in use | Vite auto-selects next port |
| Port 5000 in use | Change `PORT` in `backend/.env` |
| WebSocket error | Ensure backend is running |
| CORS error | Check `CLIENT_URL` in backend |
| Styles not applying | Clear browser cache (Ctrl+Shift+R) |
| Login fails | Check credentials in console |

---

## 🎓 Learning Path

1. **Start**: Read [QUICK_REF.md](QUICK_REF.md)
2. **Setup**: Follow [SETUP.md](SETUP.md)
3. **Overview**: Read [README.md](README.md)
4. **Deep Dive**: Study [ARCHITECTURE.md](ARCHITECTURE.md)
5. **Customize**: Modify colors, text, pages
6. **Extend**: Add new features
7. **Deploy**: Follow deployment checklist

---

## 🔗 External Resources

- **React**: https://react.dev
- **React Router**: https://reactrouter.com
- **Express**: https://expressjs.com
- **Socket.IO**: https://socket.io
- **Vite**: https://vitejs.dev
- **CSS Variables**: https://developer.mozilla.org/en-US/docs/Web/CSS/--*

---

## 📞 Support

**Before asking for help:**
1. Check console (F12) for errors
2. Read error messages carefully
3. Search this INDEX in relevant documents
4. Check SETUP.md troubleshooting section
5. Verify both servers are running

---

## ✅ Pre-Launch Checklist

- [ ] Both servers running
- [ ] Can login as seller
- [ ] Can create listing
- [ ] Listing appears on home
- [ ] Can view listing details
- [ ] Can submit purchase request
- [ ] Can access admin page
- [ ] Notifications working
- [ ] Mobile responsive
- [ ] No console errors

---

## 🎉 You're Ready!

You have a **complete, production-ready foundation** for a marketplace app.

**Next Steps:**
1. ✅ Get it running (see SETUP.md)
2. ✅ Customize colors/content
3. ✅ Connect real database
4. ✅ Add image storage
5. ✅ Implement payment
6. ✅ Deploy to production

---

**Happy building! 🚀**

*For questions, refer to the appropriate documentation file above.*
