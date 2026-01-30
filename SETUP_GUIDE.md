# 📘 Complete Setup Guide

## Facial Recognition Attendance System - Step-by-Step Installation

This guide will walk you through setting up the entire system from scratch.

---

## ⚙️ Prerequisites

Before starting, ensure you have:

### Required Software
- ✅ **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- ✅ **MongoDB** - [Download Community Server](https://www.mongodb.com/try/download/community)
- ✅ **npm** (comes with Node.js)
- ✅ **Web Browser** (Chrome or Firefox recommended)

### Verify Installation
```bash
node --version    # Should show v14.x or higher
npm --version     # Should show 6.x or higher
mongod --version  # Should show MongoDB version
```

---

## 📥 STEP 1: Project Setup

### Option A: If you have the project folder
The project is already in: `C:\Users\DELL\Desktop\FRA SYSTEM AI`

### Option B: If cloning from Git
```bash
git clone <repository-url>
cd "FRA SYSTEM AI"
```

---

## 🗄️ STEP 2: Setup MongoDB

### Windows:
1. **Start MongoDB Service**
   ```bash
   # Method 1: As a service (recommended)
   net start MongoDB
   
   # Method 2: Manual start
   mongod
   ```

2. **Verify MongoDB is running**
   ```bash
   # Open another terminal
   mongo
   # You should see MongoDB shell
   ```

### macOS/Linux:
```bash
# Start MongoDB
brew services start mongodb-community
# or
sudo systemctl start mongod

# Verify
mongo
```

### Using MongoDB Atlas (Cloud - Alternative)
If you prefer cloud database:
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free cluster
3. Get connection string
4. Update `backend/.env` with your connection string:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/attendance
   ```

---

## 🔧 STEP 3: Setup Backend

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# This will install:
# - express
# - mongoose
# - bcryptjs
# - jsonwebtoken
# - dotenv
# - cors
# - express-validator
```

**Wait for installation to complete** (may take 2-3 minutes)

### Configure Environment Variables

The `.env` file is already created. You can modify if needed:

```bash
# Open backend/.env and verify/update:
PORT=5000
MONGODB_URI=mongodb://localhost:27017/attendance-system
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
JWT_EXPIRE=7d
NODE_ENV=development
```

### Start Backend Server

```bash
# Development mode (auto-restart on changes)
npm run dev

# OR production mode
npm start
```

**You should see:**
```
🚀 Server running on port 5000
📅 Environment: development
✅ MongoDB Connected: localhost:27017
```

**Keep this terminal running!**

---

## 📥 STEP 4: Download Face-API Models

Both frontend apps need face-api.js models for face detection.

### Download Models

1. **Visit:** https://github.com/justadudewhohacks/face-api.js/tree/master/weights

2. **Download these 7 files:**
   - `tiny_face_detector_model-weights_manifest.json`
   - `tiny_face_detector_model-shard1`
   - `face_landmark_68_model-weights_manifest.json`
   - `face_landmark_68_model-shard1`
   - `face_recognition_model-weights_manifest.json`
   - `face_recognition_model-shard1`
   - `face_recognition_model-shard2`

### Place Models in Both Folders

**For User Panel:**
```
user-panel/public/models/
    ├── tiny_face_detector_model-weights_manifest.json
    ├── tiny_face_detector_model-shard1
    ├── face_landmark_68_model-weights_manifest.json
    ├── face_landmark_68_model-shard1
    ├── face_recognition_model-weights_manifest.json
    ├── face_recognition_model-shard1
    └── face_recognition_model-shard2
```

**For Admin Panel:**
```
admin-panel/public/models/
    ├── (same 7 files as above)
```

**Important:** Copy the SAME files to BOTH folders!

---

## 👤 STEP 5: Setup User Panel

Open a **NEW terminal window** (keep backend running in first terminal)

```bash
# Navigate to user-panel folder
cd user-panel

# Install dependencies
npm install

# This will install:
# - react
# - react-dom
# - face-api.js
# - axios
# - react-webcam
```

**Wait for installation** (may take 3-5 minutes)

### Start User Panel

```bash
npm start
```

**Browser will open automatically at:** `http://localhost:3000`

**You should see:** User Login screen

**Keep this terminal running!**

---

## 🔐 STEP 6: Setup Admin Panel

Open **ANOTHER new terminal window** (keep backend and user panel running)

```bash
# Navigate to admin-panel folder
cd admin-panel

# Install dependencies
npm install

# Same dependencies as user panel
```

### Start Admin Panel

```bash
npm start
```

**Browser will open at:** `http://localhost:3001` (or next available port)

**You should see:** Admin Login screen

**Keep this terminal running!**

---

## 🎯 STEP 7: Create Admin Account

You need an admin account to access the admin panel.

### Method 1: Using API Tool (Postman/Thunder Client)

**POST Request:**
```
URL: http://localhost:5000/api/auth/register
Method: POST
Headers:
  Content-Type: application/json

Body (JSON):
{
  "name": "Admin User",
  "rollNumber": "ADMIN001",
  "email": "admin@example.com",
  "password": "admin123",
  "role": "admin"
}
```

### Method 2: Using MongoDB Compass

1. Open MongoDB Compass
2. Connect to `mongodb://localhost:27017`
3. Select `attendance-system` database
4. Select `users` collection
5. Insert document with admin role

### Method 3: Using curl (Command Line)

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "rollNumber": "ADMIN001",
    "email": "admin@example.com",
    "password": "admin123",
    "role": "admin"
  }'
```

**Windows PowerShell:**
```powershell
Invoke-RestMethod -Uri "http://localhost:5000/api/auth/register" `
  -Method POST `
  -ContentType "application/json" `
  -Body '{"name":"Admin User","rollNumber":"ADMIN001","email":"admin@example.com","password":"admin123","role":"admin"}'
```

---

## ✅ STEP 8: Verify Everything Works

### 8.1: Test Admin Login

1. Go to `http://localhost:3001` (Admin Panel)
2. Login with:
   - **Email:** `admin@example.com`
   - **Password:** `admin123`
3. You should see the Admin Dashboard

### 8.2: Create a Test User

1. In Admin Panel, click **"Create User"** tab
2. Fill in:
   - **Name:** John Doe
   - **Roll Number:** CS2021001
   - **Email:** john@example.com
   - **Password:** password123
   - **Role:** user
3. Click **"Create User"**
4. Success message should appear

### 8.3: Register Face for Test User

1. Click **"All Users"** tab
2. Find "John Doe" in the list
3. Click **"Register Face"** button
4. Click **"Upload Images"**
5. Select 1-3 clear face photos (can be any person for testing)
6. Click **"Detect Face"**
7. Wait for face detection
8. Click **"Save Face Data"**
9. Success message should appear

### 8.4: Test User Login and Attendance

1. Go to `http://localhost:3000` (User Panel)
2. Login with:
   - **Email:** john@example.com
   - **Password:** password123
3. You should see Camera screen
4. Allow camera access
5. Wait for models to load
6. Click **"Mark Attendance"**
7. Face will be detected and verified
8. Attendance should be marked

### 8.5: View Attendance Report

1. Go back to Admin Panel
2. Click **"Attendance Report"** tab
3. You should see John Doe's attendance record
4. Try filtering by date
5. Try exporting to CSV

---

## 🎉 Success! System is Running

You now have:
- ✅ Backend API running on port 5000
- ✅ User Panel running on port 3000
- ✅ Admin Panel running on port 3001
- ✅ MongoDB database connected
- ✅ Admin account created
- ✅ Test user created with face data
- ✅ Attendance marked and viewable

---

## 🔄 Daily Usage

### Starting the System

Every time you want to use the system:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - User Panel:**
```bash
cd user-panel
npm start
```

**Terminal 3 - Admin Panel:**
```bash
cd admin-panel
npm start
```

### Stopping the System

- Press `Ctrl+C` in each terminal
- Or close the terminal windows

---

## 🐛 Common Issues & Solutions

### Issue 1: MongoDB Connection Failed
**Error:** `ECONNREFUSED localhost:27017`

**Solution:**
```bash
# Windows
net start MongoDB

# Mac/Linux
brew services start mongodb-community
```

### Issue 2: Port Already in Use
**Error:** `Port 5000 is already in use`

**Solution:**
1. Change port in `backend/.env`:
   ```
   PORT=5001
   ```
2. Update API URL in frontends:
   - `user-panel/src/services/api.js`
   - `admin-panel/src/services/api.js`

### Issue 3: Models Not Loading
**Error:** Face detection fails

**Solution:**
1. Verify all 7 model files are in `public/models/`
2. Clear browser cache (Ctrl+Shift+Delete)
3. Refresh page

### Issue 4: Camera Not Working
**Error:** Camera access denied

**Solution:**
1. Allow camera permissions in browser
2. Use Chrome or Firefox
3. Check if another app is using camera
4. Try HTTPS (required for some browsers)

### Issue 5: Face Not Detected
**Error:** "No face detected"

**Solution:**
1. Ensure good lighting
2. Face camera directly
3. Remove glasses/masks
4. Use clear, high-quality photos
5. Try different angles

### Issue 6: npm install Fails
**Error:** Various npm errors

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

---

## 📊 System URLs Reference

| Component | URL | Purpose |
|-----------|-----|---------|
| Backend API | http://localhost:5000 | REST API |
| API Health | http://localhost:5000/api/health | Check if API is running |
| User Panel | http://localhost:3000 | Student attendance |
| Admin Panel | http://localhost:3001 | User management |

---

## 🔐 Default Credentials

**Admin:**
- Email: `admin@example.com`
- Password: `admin123`

**Test User:**
- Email: `john@example.com`
- Password: `password123`

**⚠️ Important:** Change these in production!

---

## 📝 Next Steps

1. **Create Real Users**
   - Use actual student data
   - Use their real photos

2. **Customize Settings**
   - Adjust face matching threshold (backend/controllers/attendanceController.js)
   - Change JWT expiry time
   - Update branding

3. **Deploy to Production**
   - Use MongoDB Atlas for database
   - Deploy backend to Heroku/Railway/DigitalOcean
   - Deploy frontends to Vercel/Netlify
   - Use HTTPS

4. **Backup Data**
   - Regular MongoDB backups
   - Export attendance reports

---

## 📞 Need Help?

1. Check the main [README.md](./README.md)
2. Review component-specific READMEs:
   - [Backend README](./backend/README.md)
   - [User Panel README](./user-panel/README.md)
   - [Admin Panel README](./admin-panel/README.md)
3. Check browser console for errors (F12)
4. Check backend terminal for API errors

---

## ✅ Final Checklist

- [ ] Node.js installed
- [ ] MongoDB installed and running
- [ ] Backend dependencies installed
- [ ] User panel dependencies installed
- [ ] Admin panel dependencies installed
- [ ] Face-API models downloaded
- [ ] Models placed in both public/models/ folders
- [ ] Backend server running (port 5000)
- [ ] User panel running (port 3000)
- [ ] Admin panel running (port 3001)
- [ ] Admin account created
- [ ] Test user created
- [ ] Face registered for test user
- [ ] Attendance marked successfully
- [ ] Attendance report viewable

**Congratulations! 🎉 Your system is fully operational!**

---

**Setup Guide v1.0.0**  
**Last Updated:** January 2026
