# User Panel - Facial Recognition Attendance System

React-based user interface for marking attendance using facial recognition.

## 🚀 Features

- **User Login** - Secure authentication
- **Live Face Detection** - Real-time face capture using webcam
- **Automatic Attendance** - Face verification and attendance marking
- **Visual Feedback** - Clear success/error messages
- **Responsive Design** - Works on desktop and mobile

## 📁 Project Structure

```
user-panel/
├── public/
│   ├── index.html
│   └── models/              # face-api.js models (download separately)
├── src/
│   ├── components/
│   │   ├── Login.js         # Login screen
│   │   ├── Login.css
│   │   ├── AttendanceMarker.js  # Main attendance component
│   │   └── AttendanceMarker.css
│   ├── services/
│   │   ├── api.js           # API calls
│   │   └── faceApi.js       # Face detection logic
│   ├── App.js               # Main app
│   ├── App.css
│   └── index.js             # Entry point
└── package.json
```

## 🛠️ Installation

### 1. Install Dependencies

```bash
cd user-panel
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
const API_BASE_URL = 'http://localhost:5000/api';  // Change if backend is on different port
```

### 4. Run the Application

```bash
npm start
```

App will open at `http://localhost:3000`

## 📸 How It Works

### Face Detection Flow

1. **Login** - User logs in with email/password
2. **Model Loading** - face-api.js models load automatically
3. **Camera Access** - Webcam activates
4. **Face Capture** - User clicks "Mark Attendance"
5. **Descriptor Extraction** - 128-dimensional face descriptor is extracted
6. **Verification** - Descriptor sent to backend for matching
7. **Result** - Success or error message displayed

### Face Verification

- Uses **Euclidean Distance** algorithm
- Threshold: 0.6 (configurable in backend)
- Single face detection only
- No image storage - only descriptors

## 🎨 UI Components

### Login Screen
- Email/password authentication
- Face data validation check
- Error handling

### Attendance Marker
- Live webcam feed
- Real-time face detection
- Visual capture feedback
- Success/error messages
- Instructions panel

## 🔑 API Integration

### Login
```javascript
POST /api/auth/login
{
  "email": "user@example.com",
  "password": "password123"
}
```

### Mark Attendance
```javascript
POST /api/attendance/mark
Authorization: Bearer <token>
{
  "faceDescriptor": [0.123, -0.456, ..., 0.789]  // 128 numbers
}
```

## 📋 User Instructions

1. **Login** with your credentials
2. **Allow camera access** when prompted
3. **Wait for models to load** (first time only)
4. **Position your face** clearly in the camera frame
5. **Click "Mark Attendance"**
6. **Wait for verification**
7. View success message or try again

## ⚠️ Troubleshooting

### Camera Not Working
- Allow camera permissions in browser
- Check if another app is using the camera
- Try a different browser (Chrome/Firefox recommended)

### Models Not Loading
- Download all required model files
- Place in `public/models/` directory
- Check browser console for errors
- Clear cache and reload

### Face Not Detected
- Ensure good lighting
- Face the camera directly
- Remove glasses/masks if possible
- Stay steady for 2-3 seconds

### Authentication Failed
- Verify credentials with admin
- Check if face data is registered
- Ensure backend is running

## 🌐 Browser Support

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Edge
- ⚠️ Safari (limited webcam support)

## 📱 Mobile Support

The UI is responsive and works on mobile devices, but:
- Camera access may require HTTPS
- Use front-facing camera
- Ensure stable internet connection

## 🔒 Security Notes

- No face images are stored
- Only 128-dimensional descriptors used
- JWT tokens expire after 7 days
- HTTPS recommended for production

## 📄 License

MIT

---

**User Panel v1.0.0**
