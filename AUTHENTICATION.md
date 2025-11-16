# Authentication System Documentation

## Overview
The Chandi Local marketplace uses a flexible authentication system suitable for MVP (Minimum Viable Product) testing. It supports two roles: **Seller** and **Admin**.

---

## 🔐 Authentication Flow

### Login Types

#### 1. **Seller Login**
- **Username**: Any username (no hardcoded credentials)
- **Password**: Any password
- **How it works**: Any username/password combination is accepted
- **Role Assigned**: `seller`
- **Redirect**: Home page (`/`)
- **Features**: Can create listings, view purchase requests

**Example:**
```
Username: myshop
Password: mypassword
```

#### 2. **Admin Login**
- **Username**: Any username
- **Password**: Any password
- **Email**: Optional (for contact info)
- **How it works**: Any username/password combination is accepted
- **Role Assigned**: `admin`
- **Redirect**: Admin dashboard (`/admin`)
- **Features**: Can view all listings, purchase requests, metrics, manage platform

**Example:**
```
Username: admin
Password: admin123
Email: admin@chandilocal.com
```

---

## 📁 Code Implementation

### Login Component
**File**: `frontend/src/pages/Login.jsx`

```javascript
// Seller validation
if (activeTab === 'seller') {
  if (!formData.username || !formData.password) {
    setError('Please enter your username and password')
  } else {
    const userData = {
      id: '1',
      username: formData.username,
      role: 'seller',
      contact: ''
    }
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
    navigate('/')
    return
  }
}

// Admin validation
if (formData.username && formData.password) {
  const userData = {
    id: '2',
    username: formData.username,
    role: 'admin',
    contact: formData.email
  }
  setUser(userData)
  localStorage.setItem('user', JSON.stringify(userData))
  navigate('/admin')
  return
}
```

---

## 🎯 User Data Structure

```javascript
{
  id: string,              // Unique identifier
  username: string,        // User-provided username
  role: 'seller' | 'admin',// Role type
  contact: string         // Contact info (email for admin)
}
```

---

## 💾 Storage

### LocalStorage
- **Key**: `user`
- **Value**: JSON stringified user object
- **Persistence**: Survives page refresh
- **Cleared**: On logout

```javascript
// Save
localStorage.setItem('user', JSON.stringify(userData))

// Retrieve
const user = JSON.parse(localStorage.getItem('user'))

// Clear
localStorage.removeItem('user')
```

### App Context
- **Provider**: `AppContext` in `App.jsx`
- **State**: `user`, `setUser`
- **Scope**: Available to all components

---

## 🛡️ Protected Routes

### By Role

**Seller Features:**
- Browse listings (public)
- Create listings (`/listing/new`)
- View own profile
- View settings

**Admin Features:**
- Admin dashboard (`/admin`)
- All seller features
- View all purchase requests
- View metrics
- Broadcast messages

### Route Protection Example
```javascript
{user?.role === 'admin' && (
  <Link to="/admin">Admin</Link>
)}
```

---

## 🔄 Authentication Lifecycle

### 1. **Login**
```
User enters credentials
    ↓
Form validates (not empty)
    ↓
User object created
    ↓
Save to localStorage
    ↓
Save to Context
    ↓
Redirect to home/admin
```

### 2. **Session Persistence**
```
Page reloads
    ↓
App.jsx checks localStorage
    ↓
Load user data
    ↓
Restore session
```

### 3. **Logout**
```
User clicks logout
    ↓
Clear localStorage
    ↓
Clear Context
    ↓
Redirect to home
```

---

## 📝 Placeholders

**Removed in this update:**
- ❌ No hardcoded credentials displayed
- ❌ No demo usernames/passwords shown
- ❌ No hints about valid credentials

**Current behavior:**
- ✅ Generic "Username" placeholder
- ✅ Generic "Password" placeholder
- ✅ Generic "Email" placeholder
- ✅ Message: "Don't have an account? Contact us to register as a seller"

---

## 🚀 For Production

Before deploying, implement:

### 1. **Secure Backend Authentication**
```javascript
// Example: Add to backend/src/index.js
app.post('/api/auth/login', async (req, res) => {
  const { username, password } = req.body
  
  // Validate against database
  const user = await User.findOne({ username })
  
  // Check hashed password
  const isValid = await bcrypt.compare(password, user.passwordHash)
  
  if (isValid) {
    // Generate JWT token
    const token = jwt.sign({ id: user._id }, SECRET_KEY)
    res.json({ token, user })
  } else {
    res.status(401).json({ error: 'Invalid credentials' })
  }
})
```

### 2. **Database Schema**
```javascript
{
  id: ObjectId,
  username: String,
  email: String,
  passwordHash: String,        // Use bcrypt
  role: 'seller' | 'admin',
  createdAt: Date,
  updatedAt: Date
}
```

### 3. **JWT Tokens**
- Store token in `localStorage` or `sessionStorage`
- Send in Authorization header for API calls
- Verify on backend for protected routes

### 4. **Password Security**
- Hash with bcrypt (min 10 rounds)
- Never store plain text passwords
- Validate password strength
- Implement password reset flow

### 5. **Session Management**
- Token expiration (15-60 minutes)
- Refresh token mechanism
- Auto-logout on token expiration
- Logout all devices option

---

## 🧪 Testing

### Test Scenarios

**Test 1: Seller Login**
```
1. Go to /login
2. Select "Seller" tab
3. Enter any username and password
4. Click "Sign In"
5. Should redirect to home page
6. Header should show username
```

**Test 2: Admin Login**
```
1. Go to /login
2. Select "Admin" tab
3. Enter any username, password, email
4. Click "Sign In"
5. Should redirect to /admin
6. Should show admin dashboard
```

**Test 3: Logout**
```
1. Login as any user
2. Click avatar in header
3. Click "Logout"
4. Should redirect to home
5. Header should show "Login" button
```

**Test 4: Session Persistence**
```
1. Login as user
2. Refresh page (F5)
3. User should still be logged in
4. localStorage should contain user data
```

**Test 5: Protected Routes**
```
1. Logout
2. Try to access /admin
3. Should show "Access Denied"
4. Login as seller
5. Try to access /admin
6. Should show "Access Denied"
```

---

## 🐛 Common Issues

### Issue: Login not working
**Solution**: 
- Check browser console for errors
- Ensure backend is running on port 5000
- Check if localStorage is enabled
- Clear browser cache

### Issue: User not persisting after refresh
**Solution**:
- Check localStorage in DevTools
- Verify App.jsx useEffect is running
- Check browser privacy settings

### Issue: Wrong role permissions
**Solution**:
- Verify user.role value in DevTools
- Check route protection conditions
- Clear localStorage and re-login

---

## 📋 Checklist

### MVP Authentication (Current)
- [x] Login form
- [x] Seller role
- [x] Admin role
- [x] Session persistence
- [x] Logout functionality
- [x] User profile in header
- [x] Protected routes

### Production Authentication (TODO)
- [ ] Backend validation
- [ ] Database integration
- [ ] Password hashing (bcrypt)
- [ ] JWT tokens
- [ ] Email verification
- [ ] Password reset
- [ ] Two-factor authentication
- [ ] Session timeout
- [ ] Security headers

---

## 📞 Support

For authentication issues:
1. Check browser console (F12)
2. Check Network tab for API errors
3. Verify localStorage data
4. Check backend server status
5. Clear cache and re-login

---

**Current Status**: MVP Authentication Ready ✅
**Production Ready**: No (Requires backend security implementation)

---

*Last Updated: November 16, 2025*
