# Chandi Local - Quick Reference

## 🚀 Start Here

### 1. Install & Run

```bash
# Terminal 1: Backend
cd backend
npm install
npm run dev

# Terminal 2: Frontend
cd frontend
npm install
npm run dev
```

### 2. Login

**Seller Credentials:**
- Username: `priyanshurajarya`
- Password: `6201311299`

**Admin:**
- Any username/password

### 3. Test the App

- ✅ Home page: See listings
- ✅ Add Listing: `/listing/new`
- ✅ View Details: Click any listing
- ✅ Purchase: Click "Interested?"
- ✅ Admin: Go to `/admin`
- ✅ Notifications: Click bell icon

---

## 📂 Key Folders

| Path | Purpose |
|------|---------|
| `frontend/src/pages/` | Page components (Home, Login, etc.) |
| `frontend/src/components/` | Reusable (Header, Footer) |
| `frontend/src/styles/` | Global CSS & variables |
| `backend/src/` | Express API & WebSocket |

---

## 🎨 Quick Styles

**Update colors:** `frontend/src/styles/index.css`

```css
--primary: #2563eb      /* Change this */
--accent: #f59e0b       /* And this */
--success: #10b981      /* And more... */
```

---

## 📡 API Routes (Backend)

```
GET    /api/listings          Get all
POST   /api/listings          Create
GET    /api/listings/:id      Get one
PATCH  /api/listings/:id      Update
POST   /api/purchase-requests Submit interest
GET    /api/notifications     Get alerts
POST   /api/auth/login        Login
```

---

## 🔀 Frontend Routes

```
/                  Home (browse)
/login             Login page
/listing/new       Create listing
/listing/:id       View details
/buy/:id           Purchase form
/admin             Admin dashboard
/notifications     All alerts
/profile/:userId   Seller page
/settings          Preferences
```

---

## 📱 File Structure At A Glance

```
ChandiLocal/
├── frontend/src/
│   ├── pages/
│   │   ├── Home.jsx & Home.css
│   │   ├── Login.jsx & Login.css
│   │   ├── AddListing.jsx & AddListing.css
│   │   ├── ListingDetail.jsx & ListingDetail.css
│   │   ├── Purchase.jsx & Purchase.css
│   │   ├── Admin.jsx & Admin.css
│   │   ├── Notifications.jsx & Notifications.css
│   │   ├── Profile.jsx & Profile.css
│   │   └── Settings.jsx & Settings.css
│   ├── components/
│   │   ├── Header.jsx & Header.css
│   │   └── Footer.jsx & Footer.css
│   ├── App.jsx (Router setup)
│   └── main.jsx (Entry point)
│
└── backend/src/
    └── index.js (Express API)
```

---

## 🔧 Troubleshooting Quick Fixes

| Problem | Fix |
|---------|-----|
| Won't start | `npm install` in both folders |
| Port in use | Change `PORT` in `backend/.env` |
| CORS error | Check `CLIENT_URL` in `backend/.env` |
| WebSocket error | Ensure backend is running |
| Styles broken | Clear browser cache (Ctrl+Shift+R) |

---

## 📖 Documentation Files

- **README.md** - Full overview & features
- **SETUP.md** - Installation guide
- **PROJECT_PLAN.md** - Detailed plan
- **ARCHITECTURE.md** - Technical deep dive
- **This file** - Quick reference

---

## 💡 Common Tasks

### Add a New Page
```javascript
// 1. Create: frontend/src/pages/NewPage.jsx
// 2. Create: frontend/src/pages/NewPage.css
// 3. Edit: frontend/src/App.jsx
import NewPage from './pages/NewPage'
<Route path="/new" element={<NewPage />} />
```

### Add API Endpoint
```javascript
// Edit: backend/src/index.js
app.get('/api/new', (req, res) => {
  res.json({ data: 'here' })
})
```

### Change Colors
```css
/* Edit: frontend/src/styles/index.css */
--primary: #YOUR_NEW_COLOR;
```

---

## 🎯 Next Steps

1. ✅ Start servers (see top)
2. ✅ Test seller login
3. ✅ Create a listing
4. ✅ Browse home page
5. ✅ Submit purchase request
6. ✅ Check admin dashboard
7. 📝 Customize colors & content
8. 💾 Connect to real database
9. 🖼️ Add image storage
10. 🚀 Deploy to production

---

## 📚 Learn More

- React: https://react.dev
- Express: https://expressjs.com
- Socket.IO: https://socket.io
- CSS Variables: https://developer.mozilla.org/en-US/docs/Web/CSS/--*

---

## ❓ FAQ

**Q: How do I login as a seller?**
A: Use username `priyanshurajarya` and password `6201311299`

**Q: Can I change the seller account?**
A: Yes, edit `frontend/src/pages/Login.jsx` and `backend/src/index.js`

**Q: How do I connect a real database?**
A: Replace in-memory arrays in `backend/src/index.js` with MongoDB/PostgreSQL queries

**Q: How do I store images?**
A: Integrate AWS S3, Cloudinary, or similar service

**Q: Is it production-ready?**
A: No - implement proper auth, validation, and database before production

---

## 🆘 Getting Help

1. Check console errors (F12)
2. Read error messages carefully
3. Check SETUP.md for common issues
4. Review ARCHITECTURE.md for technical details
5. Check that both servers are running

---

**Good luck! 🎉 You've got a complete marketplace app!**
