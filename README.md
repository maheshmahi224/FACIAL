# 🎓 Facial Recognition Attendance System

A complete, production-ready **college-level attendance management system** using facial recognition technology.

## 🌟 System Overview

This is a **full-stack application** with three main components:

1. **Backend API** (Node.js + Express + MongoDB)
2. **User Panel** (React - for students to mark attendance)
3. **Admin Panel** (React - for managing users and viewing reports)

## 📦 Project Structure

```
FRA SYSTEM AI/
├── backend/              # Node.js + Express API
│   ├── config/          # Database configuration
│   ├── controllers/     # Business logic
│   ├── middleware/      # Auth & validation
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API endpoints
│   └── server.js        # Main server file
│
├── user-panel/          # React User Interface
│   ├── src/
│   │   ├── components/  # Login, AttendanceMarker
│   │   └── services/    # API, face-api.js
│   └── public/models/   # Face detection models
│
└── admin-panel/         # React Admin Interface
    ├── src/
    │   ├── components/  # Dashboard, CreateUser, etc.
    │   └── services/    # API, face-api.js
    └── public/models/   # Face detection models
```

## 🚀 Quick Start Guide

### Prerequisites

- **Node.js** (v14 or higher)
- **MongoDB** (local or MongoDB Atlas)
- **npm** package manager

### Step 1: Clone/Extract Project

```bash
cd "FRA SYSTEM AI"
```

### Step 2: Setup Backend

```bash
cd backend
npm install

# Configure .env file (already included)
# Make sure MongoDB is running

npm run dev
```

Backend runs on: `http://localhost:5000`

### Step 3: Download Face-API Models

Both user panel and admin panel need face-api.js models.

**Download from:** https://github.com/justadudewhohacks/face-api.js/tree/master/weights

**Required files:**
- `tiny_face_detector_model-weights_manifest.json` + shards
- `face_landmark_68_model-weights_manifest.json` + shards
- `face_recognition_model-weights_manifest.json` + shards

**Place models in:**
- `user-panel/public/models/`
- `admin-panel/public/models/`

### Step 4: Setup User Panel

```bash
cd user-panel
npm install
npm start
```

User Panel runs on: `http://localhost:3000`

### Step 5: Setup Admin Panel

```bash
cd admin-panel
npm install
npm start
```

Admin Panel runs on: `http://localhost:3001` (or next available port)

## 🎯 How to Use the System

### For Administrators:

1. **Create Admin Account** (via backend API or database)
   ```bash
   POST http://localhost:5000/api/auth/register
   {
     "name": "Admin User",
     "rollNumber": "ADMIN001",
     "email": "admin@example.com",
     "password": "admin123",
     "role": "admin"
   }
   ```

2. **Login to Admin Panel**
   - Open `http://localhost:3001`
   - Enter admin credentials

3. **Create Students**
   - Go to "Create User" tab
   - Fill student details
   - Click "Create User"

4. **Register Face Data**
   - Go to "All Users" tab
   - Click "Register Face" for a student
   - Upload 1-3 clear face photos
   - Click "Detect Face"
   - Click "Save Face Data"

5. **View Attendance Reports**
   - Go to "Attendance Report" tab
   - Filter by date range
   - Export to CSV if needed

### For Students:

1. **Login to User Panel**
   - Open `http://localhost:3000`
   - Enter email and password (provided by admin)

2. **Mark Attendance**
   - Allow camera access
   - Wait for face detection models to load
   - Position face clearly in camera
   - Click "Mark Attendance"
   - System will verify face and mark attendance

3. **View Result**
   - ✅ Success: Attendance marked
   - ❌ Error: Face not recognized or already marked

## 🔧 Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Frontend (User & Admin)
- **React** - UI library
- **face-api.js** - Face detection & recognition
- **Axios** - HTTP client
- **react-webcam** - Camera access (user panel)

## 📊 Database Models

### User Model
```javascript
{
  name: String,
  rollNumber: String (unique),
  email: String (unique),
  password: String (hashed),
  role: "admin" | "user",
  faceDescriptor: [Number] (128 values),
  createdAt: Date
}
```

### Attendance Model
```javascript
{
  userId: ObjectId,
  date: String (YYYY-MM-DD),
  time: String (HH:MM),
  confidenceScore: Number (0-1),
  status: "present",
  markedAt: Date
}
```

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login

### Admin (Requires admin role)
- `POST /api/admin/create-user` - Create new user
- `GET /api/admin/users` - Get all users
- `POST /api/admin/save-face-descriptor` - Save face data

### Attendance (Requires authentication)
- `POST /api/attendance/mark` - Mark attendance
- `GET /api/attendance/report` - Get attendance report

## 🧠 Face Recognition Logic

### How It Works:

1. **Registration (Admin Panel)**
   - Admin uploads user's photo
   - face-api.js extracts 128-dimensional descriptor
   - Descriptor saved to database (NOT the image)

2. **Attendance Marking (User Panel)**
   - User logs in
   - Camera captures face
   - face-api.js extracts descriptor
   - Descriptor sent to backend

3. **Verification (Backend)**
   - Compare with all stored descriptors
   - Use **Euclidean Distance** algorithm
   - If distance < 0.6 → Match found
   - Mark attendance (once per day)

### Algorithm:
```
Distance = √Σ(d1[i] - d2[i])²

If distance < threshold (0.6):
  → Face Matched
Else:
  → Face Not Recognized
```

## 🔒 Security Features

- ✅ JWT-based authentication
- ✅ Bcrypt password hashing (10 salt rounds)
- ✅ Role-based access control
- ✅ No image storage (only descriptors)
- ✅ Protected API routes
- ✅ CORS configured
- ✅ Input validation

## 📦 Environment Variables

**backend/.env**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/attendance-system
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development
```

## 🐛 Troubleshooting

### Backend Issues

**MongoDB Connection Error:**
```bash
# Solution 1: Start MongoDB
mongod

# Solution 2: Use MongoDB Atlas
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/attendance
```

**Port Already in Use:**
```bash
# Change PORT in .env
PORT=5001
```

### Frontend Issues

**Models Not Loading:**
- Download all model files
- Place in `public/models/`
- Clear browser cache
- Refresh page

**Camera Not Working:**
- Allow camera permissions
- Close other apps using camera
- Use Chrome/Firefox

**Face Not Detected:**
- Ensure good lighting
- Face camera directly
- Remove glasses/masks
- Stay steady for 2-3 seconds

### General Issues

**CORS Error:**
- Ensure backend is running
- Check API_BASE_URL in frontend
- Backend CORS is configured for all origins

**Authentication Failed:**
- Check credentials
- Verify user role
- Check if face data is registered (for users)

## 📱 Browser Support

| Browser | Status |
|---------|--------|
| Chrome  | ✅ Recommended |
| Firefox | ✅ Fully Supported |
| Edge    | ✅ Supported |
| Safari  | ⚠️ Limited (webcam issues) |

## 🎨 Features

### ✅ Implemented

- [x] User authentication (login/register)
- [x] Role-based access (admin/user)
- [x] Face registration via image upload
- [x] Real-time face detection
- [x] Automatic attendance marking
- [x] Attendance reports with filters
- [x] CSV export
- [x] Responsive design
- [x] Duplicate attendance prevention
- [x] Confidence score tracking

### 🔮 Potential Enhancements

- [ ] Email notifications
- [ ] QR code backup attendance
- [ ] Multi-language support
- [ ] Dark mode
- [ ] Bulk user import (CSV)
- [ ] Advanced analytics dashboard
- [ ] Mobile app (React Native)

## 📄 Documentation

- [Backend README](./backend/README.md)
- [User Panel README](./user-panel/README.md)
- [Admin Panel README](./admin-panel/README.md)

## 🤝 Workflow

```
1. Admin creates user account
   ↓
2. Admin uploads user's face photos
   ↓
3. face-api.js extracts descriptor (128 numbers)
   ↓
4. Descriptor saved to database
   ↓
5. User logs in to user panel
   ↓
6. User clicks "Mark Attendance"
   ↓
7. Camera captures face
   ↓
8. Descriptor extracted and sent to backend
   ↓
9. Backend compares with stored descriptors
   ↓
10. If match found (distance < 0.6):
    → Attendance marked ✅
    Else:
    → Face not recognized ❌
```

## 🎓 Use Cases

- ✅ College/University attendance
- ✅ Corporate office check-in
- ✅ Training centers
- ✅ Workshops & seminars
- ✅ Exam hall attendance

## 📊 System Requirements

### Minimum
- CPU: Dual-core 2.0 GHz
- RAM: 4 GB
- Storage: 1 GB
- Internet: Broadband connection

### Recommended
- CPU: Quad-core 2.5 GHz+
- RAM: 8 GB+
- Storage: 5 GB SSD
- Internet: High-speed broadband
- Webcam: 720p or higher

## 📞 Support

For issues or questions:
1. Check individual README files
2. Review troubleshooting section
3. Check browser console for errors
4. Verify backend logs

## 📄 License

MIT License - Feel free to use for educational or commercial purposes

---

**Developed by:** Facial Recognition Attendance System Team  
**Version:** 1.0.0  
**Last Updated:** January 2026

## 🎉 Getting Started Checklist

- [ ] Install Node.js and MongoDB
- [ ] Clone/extract project
- [ ] Install backend dependencies
- [ ] Start MongoDB
- [ ] Run backend server
- [ ] Download face-api.js models
- [ ] Install user panel dependencies
- [ ] Install admin panel dependencies
- [ ] Create admin account
- [ ] Login to admin panel
- [ ] Create test user
- [ ] Register face for test user
- [ ] Login to user panel
- [ ] Mark attendance
- [ ] View attendance report

**Happy Coding! 🚀**
