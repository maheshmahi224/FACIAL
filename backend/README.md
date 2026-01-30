# Facial Recognition Attendance System - Backend

Production-ready Node.js backend API for facial recognition-based attendance management system.

## 📁 Project Structure

```
backend/
├── config/
│   └── database.js          # MongoDB connection
├── controllers/
│   ├── authController.js    # Registration & Login
│   ├── adminController.js   # User & Face management
│   └── attendanceController.js # Attendance marking & reports
├── middleware/
│   └── auth.js              # JWT authentication & authorization
├── models/
│   ├── User.js              # User schema
│   └── Attendance.js        # Attendance schema
├── routes/
│   ├── auth.js              # Auth routes
│   ├── admin.js             # Admin routes
│   └── attendance.js        # Attendance routes
├── .env                     # Environment variables
├── .env.example             # Environment template
├── server.js                # Main application
└── package.json             # Dependencies
```

## 🚀 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)

### Steps

1. **Install dependencies**
```bash
npm install
```

2. **Configure environment variables**
```bash
# Copy .env.example to .env
cp .env.example .env

# Edit .env with your settings
```

3. **Start MongoDB** (if running locally)
```bash
mongod
```

4. **Run the server**
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

Server will run on `http://localhost:5000`

## 🔐 API Endpoints

### Authentication (`/api/auth`)

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "rollNumber": "CS2021001",
  "email": "john@example.com",
  "password": "password123",
  "role": "user"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "...",
    "name": "John Doe",
    "rollNumber": "CS2021001",
    "email": "john@example.com",
    "role": "user",
    "hasFaceData": false
  }
}
```

---

### Admin Routes (`/api/admin`) 🔒 Requires Admin Role

#### Create User
```http
POST /api/admin/create-user
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Jane Smith",
  "rollNumber": "CS2021002",
  "email": "jane@example.com",
  "password": "password123",
  "role": "user"
}
```

#### Get All Users
```http
GET /api/admin/users
Authorization: Bearer <token>
```

#### Save Face Descriptor
```http
POST /api/admin/save-face-descriptor
Authorization: Bearer <token>
Content-Type: application/json

{
  "userId": "648f...",
  "faceDescriptor": [0.123, -0.456, ..., 0.789] // 128 numbers
}
```

---

### Attendance Routes (`/api/attendance`) 🔒 Requires Authentication

#### Mark Attendance
```http
POST /api/attendance/mark
Authorization: Bearer <token>
Content-Type: application/json

{
  "faceDescriptor": [0.123, -0.456, ..., 0.789] // 128 numbers
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "Attendance marked successfully",
  "attendance": {
    "name": "John Doe",
    "rollNumber": "CS2021001",
    "date": "2026-01-30",
    "time": "09:30",
    "confidenceScore": 0.85,
    "status": "present"
  }
}
```

**Response (Not Recognized):**
```json
{
  "success": false,
  "message": "Face not recognized",
  "distance": 0.72
}
```

#### Get Attendance Report
```http
GET /api/attendance/report?startDate=2026-01-01&endDate=2026-01-31
Authorization: Bearer <token>
```

**Query Parameters:**
- `startDate` (optional): Start date (YYYY-MM-DD)
- `endDate` (optional): End date (YYYY-MM-DD)
- `userId` (optional): Filter by specific user ID

---

## 🔒 Security Features

- **Password Hashing**: bcryptjs with salt rounds
- **JWT Authentication**: Secure token-based auth
- **Role-Based Access Control**: Admin vs User permissions
- **Input Validation**: Request validation on all endpoints
- **CORS**: Configured for cross-origin requests

## 📊 Data Models

### User Schema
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

### Attendance Schema
```javascript
{
  userId: ObjectId (ref: User),
  date: String (YYYY-MM-DD),
  time: String (HH:MM),
  confidenceScore: Number,
  status: "present",
  markedAt: Date
}
```

## 🧠 Face Matching Algorithm

The backend uses **Euclidean Distance** to match faces:

1. Extract 128-dimensional descriptor from frontend
2. Compare with all stored descriptors
3. Calculate distance: `√Σ(d1[i] - d2[i])²`
4. If distance < 0.6 → Match found
5. Prevent duplicate attendance on same day

## 🛠️ Environment Variables

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/attendance-system
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
NODE_ENV=development
```

## 📝 Notes

- Face descriptors must be exactly 128 numbers
- Attendance can be marked only once per day per user
- Distance threshold is set to 0.6 (adjustable in `attendanceController.js`)
- All admin routes require `role: "admin"`

## 🐛 Troubleshooting

**MongoDB Connection Error:**
```bash
# Make sure MongoDB is running
mongod

# Or use MongoDB Atlas cloud connection
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/attendance
```

**Port Already in Use:**
```bash
# Change PORT in .env file
PORT=5001
```

## 📄 License

MIT

---

**Created by:** Facial Recognition Attendance System Team  
**Version:** 1.0.0
