# Admin Panel - Facial Recognition Attendance System

React-based admin interface for managing users, registering faces, and viewing attendance reports.

## 🚀 Features

- **Admin Login** - Role-based authentication
- **User Management** - Create and view users  
- **Face Registration** - Upload images and extract face descriptors
- **Attendance Reports** - View, filter, and export attendance data
- **Responsive Design** - Works on all devices

## 📁 Project Structure

```
admin-panel/
├── public/
│   ├── index.html
│   └── models/              # face-api.js models (download separately)
├── src/
│   ├── components/
│   │   ├── AdminLogin.js    # Admin login
│   │   ├── AdminDashboard.js # Main dashboard
│   │   ├── CreateUser.js    # User creation form
│   │   ├── UserList.js      # Users table
│   │   ├── FaceRegistration.js # Face upload & registration
│   │   └── AttendanceReport.js # Attendance viewer
│   ├── services/
│   │   ├── api.js           # API calls
│   │   └── faceApi.js       # Face detection logic
│   ├── App.js               # Main app
│   └── index.js             # Entry point
└── package.json
```

## 🛠️ Installation

### 1. Install Dependencies

```bash
cd admin-panel
npm install
```

### 2. Download Face-API Models

Create a `public/models` directory and download the required models from:
https://github.com/justadudewhohacks/face-api.js/tree/master/weights

**Required models:**
- `tiny_face_detector_model-weights_manifest.json` + shards
- `face_landmark_68_model-weights_manifest.json` + shards
- `face_recognition_model-weights_manifest.json` + shards

Place all files in `public/models/`

### 3. Configure API Endpoint

Edit `src/services/api.js`:
```javascript
const API_BASE_URL = 'http://localhost:5000/api';  // Change if needed
```

### 4. Run the Application

```bash
npm start
```

App will open at `http://localhost:3000`

## 🎯 Admin Features

### 1. Create Users

**Steps:**
1. Navigate to "Create User" tab
2. Fill in user details:
   - Full Name
   - Roll Number (unique)
   - Email (unique)
   - Password (min 6 chars)
   - Role (admin/user)
3. Click "Create User"
4. User will be added to the system

### 2. Register Face

**Steps:**
1. Go to "All Users" tab
2. Click "Register Face" for a user
3. Upload 1-3 clear face photos
4. Click "Detect Face" to extract descriptor
5. Click "Save Face Data" to register
6. User can now login and mark attendance

**Face Upload Guidelines:**
- ✅ Clear, well-lit photos
- ✅ Front-facing
- ✅ No sunglasses/masks
- ✅ Multiple angles (recommended)
- ❌ Blurry images
- ❌ Group photos

### 3. View Users

**Features:**
- View all registered users
- Filter by face data status
- See user details (name, roll, email, role)
- Quick access to face registration
- Real-time status updates

### 4. Attendance Reports

**Features:**
- View all attendance records
- Filter by date range
- Export to CSV
- Statistics dashboard:
  - Total records
  - Unique students
  - Days tracked
- Detailed table with:
  - Student info
  - Date & time
  - Confidence score

## 🔐 Admin Login

**First-time setup:**
1. Create an admin account using backend API or database
2. Use registration endpoint with `role: "admin"`
3. Login with admin credentials

**Example admin creation (via backend):**
```http
POST /api/auth/register
{
  "name": "Admin User",
  "rollNumber": "ADMIN001",
  "email": "admin@example.com",
  "password": "admin123",
  "role": "admin"
}
```

## 📊 Dashboard Tabs

### ➕ Create User
Create new students or admins

### 👥 All Users
View and manage all registered users

### 📸 Register Face
Upload face images and save descriptors

### 📊 Attendance Report
View attendance with filters and export

## 🎨 UI Components

### User Creation Form
- Multi-field validation
- Role selection
- Success/error feedback
- Next steps guidance

### User List Table
- Sortable columns
- Status badges
- Filter buttons
- Quick actions

### Face Registration
- Image upload (max 3)
- Image preview grid
- Face detection
- Descriptor extraction
- Save functionality

### Attendance Report
- Date range filters
- Statistics cards
- Data table
- CSV export

## 🔧 API Integration

### Create User
```javascript
POST /api/admin/create-user
Authorization: Bearer <adminToken>
{
  "name": "John Doe",
  "rollNumber": "CS2021001",
  "email": "john@example.com",
  "password": "password123",
  "role": "user"
}
```

### Get All Users
```javascript
GET /api/admin/users
Authorization: Bearer <adminToken>
```

### Save Face Descriptor
```javascript
POST /api/admin/save-face-descriptor
Authorization: Bearer <adminToken>
{
  "userId": "648f...",
  "faceDescriptor": [0.123, -0.456, ..., 0.789]
}
```

### Get Attendance Report
```javascript
GET /api/attendance/report?startDate=2026-01-01&endDate=2026-01-31
Authorization: Bearer <adminToken>
```

## ⚠️ Troubleshooting

### Models Not Loading
- Download all model files
- Place in `public/models/`
- Clear browser cache

### Face Not Detected
- Use high-quality images
- Ensure good lighting
- Face should be clearly visible
- Try different photos

### Admin Login Failed
- Verify admin role in database
- Check credentials
- Ensure backend is running
- Check admin token validity

### CSV Export Issues
- Allow pop-ups in browser
- Check browser download settings
- Ensure data is loaded

## 🌐 Browser Support

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Edge
- ⚠️ Safari (limited support)

## 📱 Responsive Design

The admin panel is fully responsive:
- Desktop: Full dashboard layout
- Tablet: Adjusted grid columns
- Mobile: Stacked layout, touch-friendly

## 🔒 Security

- Role-based access control
- JWT token authentication
- Admin-only routes
- Secure password handling
- No raw image storage

## 📄 License

MIT

---

**Admin Panel v1.0.0**
