# 🏗️ System Architecture

## Facial Recognition Attendance System - Technical Architecture

---

## 📊 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌────────────────────┐              ┌────────────────────┐     │
│  │   USER PANEL       │              │   ADMIN PANEL      │     │
│  │   (React)          │              │   (React)          │     │
│  │                    │              │                    │     │
│  │ - Login            │              │ - Dashboard        │     │
│  │ - Camera Access    │              │ - Create Users     │     │
│  │ - Face Detection   │              │ - Face Upload      │     │
│  │ - Mark Attendance  │              │ - View Reports     │     │
│  │                    │              │ - Export CSV       │     │
│  └────────┬───────────┘              └────────┬───────────┘     │
│           │                                   │                  │
│           │    face-api.js (Client-side)     │                  │
│           │    - Face Detection               │                  │
│           │    - Descriptor Extraction        │                  │
│           │                                   │                  │
└───────────┼───────────────────────────────────┼──────────────────┘
            │                                   │
            │          HTTP/REST API            │
            │                                   │
            ▼                                   ▼
┌─────────────────────────────────────────────────────────────────┐
│                         API LAYER                                │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│                    ┌─────────────────────┐                       │
│                    │   EXPRESS SERVER    │                       │
│                    │   (Node.js)         │                       │
│                    │   Port: 5000        │                       │
│                    └──────────┬──────────┘                       │
│                               │                                  │
│        ┌──────────────────────┼──────────────────────┐          │
│        │                      │                      │           │
│        ▼                      ▼                      ▼           │
│  ┌──────────┐          ┌──────────┐          ┌──────────┐       │
│  │  Auth    │          │  Admin   │          │Attendance│       │
│  │  Routes  │          │  Routes  │          │  Routes  │       │
│  │          │          │          │          │          │       │
│  │ /register│          │ /create  │          │ /mark    │       │
│  │ /login   │          │ /users   │          │ /report  │       │
│  └────┬─────┘          │ /save    │          └────┬─────┘       │
│       │                └────┬─────┘               │             │
│       │                     │                     │             │
│       ▼                     ▼                     ▼             │
│  ┌────────────────────────────────────────────────────┐         │
│  │            MIDDLEWARE LAYER                        │         │
│  │                                                    │         │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────────┐   │         │
│  │  │   JWT    │  │   CORS   │  │  Validation  │   │         │
│  │  │   Auth   │  │          │  │              │   │         │
│  │  └──────────┘  └──────────┘  └──────────────┘   │         │
│  └────────────────────────────────────────────────────┘         │
│       │                     │                     │             │
│       ▼                     ▼                     ▼             │
│  ┌────────────────────────────────────────────────────┐         │
│  │            CONTROLLER LAYER                        │         │
│  │                                                    │         │
│  │  ┌──────────────┐  ┌──────────────┐  ┌─────────┐ │         │
│  │  │     Auth     │  │    Admin     │  │Attendance│ │         │
│  │  │  Controller  │  │  Controller  │  │Controller│ │         │
│  │  └──────────────┘  └──────────────┘  └─────────┘ │         │
│  └────────────────────────────────────────────────────┘         │
│       │                     │                     │             │
│       ▼                     ▼                     ▼             │
│  ┌────────────────────────────────────────────────────┐         │
│  │              MODEL LAYER                           │         │
│  │                                                    │         │
│  │  ┌──────────────┐           ┌──────────────┐     │         │
│  │  │  User Model  │           │  Attendance  │     │         │
│  │  │              │           │    Model     │     │         │
│  │  │ - name       │           │ - userId     │     │         │
│  │  │ - rollNumber │           │ - date       │     │         │
│  │  │ - email      │           │ - time       │     │         │
│  │  │ - password   │           │ - confidence │     │         │
│  │  │ - role       │           │ - status     │     │         │
│  │  │ - descriptor │           └──────────────┘     │         │
│  │  └──────────────┘                                │         │
│  └────────────────────────────────────────────────────┘         │
│                               │                                  │
└───────────────────────────────┼──────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                      DATABASE LAYER                              │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│                      ┌──────────────┐                            │
│                      │   MongoDB    │                            │
│                      │              │                            │
│                      │ Collections: │                            │
│                      │ - users      │                            │
│                      │ - attendances│                            │
│                      └──────────────┘                            │
│                                                                   │
└───────────────────────────────────────────────────────────────────┘
```

---

## 🔄 Data Flow Diagrams

### 1. User Registration Flow (Admin)

```
Admin Panel                Backend API              Database
     │                          │                        │
     │  1. Fill User Form       │                        │
     ├─────────────────────────>│                        │
     │  POST /admin/create-user │                        │
     │                          │                        │
     │                          │  2. Validate Data      │
     │                          │                        │
     │                          │  3. Hash Password      │
     │                          │                        │
     │                          │  4. Save User          │
     │                          ├───────────────────────>│
     │                          │                        │
     │                          │  5. Return User Data   │
     │                          │<───────────────────────┤
     │  6. Success Response     │                        │
     │<─────────────────────────┤                        │
     │                          │                        │
```

### 2. Face Registration Flow

```
Admin Panel                face-api.js              Backend API       Database
     │                          │                          │              │
     │  1. Upload Image         │                          │              │
     ├─────────────────────────>│                          │              │
     │                          │                          │              │
     │                          │  2. Detect Face          │              │
     │                          │                          │              │
     │                          │  3. Extract Descriptor   │              │
     │                          │     (128 numbers)        │              │
     │                          │                          │              │
     │  4. Descriptor Array     │                          │              │
     │<─────────────────────────┤                          │              │
     │                          │                          │              │
     │  5. Save Descriptor      │                          │              │
     ├─────────────────────────────────────────────────────>│              │
     │  POST /admin/save-face-descriptor                   │              │
     │                          │                          │              │
     │                          │                          │  6. Update   │
     │                          │                          ├─────────────>│
     │                          │                          │              │
     │                          │                          │  7. Success  │
     │                          │                          │<─────────────┤
     │  8. Success Response     │                          │              │
     │<─────────────────────────────────────────────────────┤              │
     │                          │                          │              │
```

### 3. Attendance Marking Flow

```
User Panel            face-api.js       Backend API        Database
     │                     │                  │                │
     │  1. Login           │                  │                │
     ├────────────────────────────────────────>│                │
     │                     │                  │                │
     │  2. JWT Token       │                  │                │
     │<────────────────────────────────────────┤                │
     │                     │                  │                │
     │  3. Access Camera   │                  │                │
     │                     │                  │                │
     │  4. Capture Face    │                  │                │
     ├────────────────────>│                  │                │
     │                     │                  │                │
     │                     │  5. Detect Face  │                │
     │                     │                  │                │
     │                     │  6. Extract      │                │
     │                     │     Descriptor   │                │
     │                     │                  │                │
     │  7. Descriptor      │                  │                │
     │<────────────────────┤                  │                │
     │                     │                  │                │
     │  8. Send Descriptor │                  │                │
     ├────────────────────────────────────────>│                │
     │  POST /attendance/mark                 │                │
     │                     │                  │                │
     │                     │                  │  9. Get All    │
     │                     │                  │     User       │
     │                     │                  │     Descriptors│
     │                     │                  ├───────────────>│
     │                     │                  │                │
     │                     │                  │ 10. User Data  │
     │                     │                  │<───────────────┤
     │                     │                  │                │
     │                     │                  │ 11. Compare    │
     │                     │                  │     Euclidean  │
     │                     │                  │     Distance   │
     │                     │                  │                │
     │                     │                  │ 12. Match Found│
     │                     │                  │                │
     │                     │                  │ 13. Save       │
     │                     │                  │     Attendance │
     │                     │                  ├───────────────>│
     │                     │                  │                │
     │  14. Success        │                  │                │
     │<────────────────────────────────────────┤                │
     │                     │                  │                │
```

---

## 🔐 Security Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     SECURITY LAYERS                          │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  Layer 1: Authentication                                     │
│  ┌────────────────────────────────────────────────────┐     │
│  │ - JWT Token Generation                             │     │
│  │ - Token Expiry (7 days)                           │     │
│  │ - Bearer Token in Headers                         │     │
│  └────────────────────────────────────────────────────┘     │
│                                                               │
│  Layer 2: Authorization                                      │
│  ┌────────────────────────────────────────────────────┐     │
│  │ - Role-Based Access Control (RBAC)                │     │
│  │ - Admin vs User permissions                       │     │
│  │ - Protected routes                                │     │
│  └────────────────────────────────────────────────────┘     │
│                                                               │
│  Layer 3: Data Security                                      │
│  ┌────────────────────────────────────────────────────┐     │
│  │ - Password Hashing (bcrypt, 10 rounds)           │     │
│  │ - No image storage (descriptors only)            │     │
│  │ - Input validation                                │     │
│  └────────────────────────────────────────────────────┘     │
│                                                               │
│  Layer 4: Network Security                                   │
│  ┌────────────────────────────────────────────────────┐     │
│  │ - CORS configuration                              │     │
│  │ - HTTPS recommended for production                │     │
│  │ - Rate limiting (optional)                        │     │
│  └────────────────────────────────────────────────────┘     │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## 📦 Technology Stack Details

### Frontend (User Panel & Admin Panel)

```
┌────────────────────────────────────────┐
│         FRONTEND STACK                  │
├────────────────────────────────────────┤
│                                         │
│  Core:                                 │
│  ├─ React 18.2.0                      │
│  ├─ React DOM 18.2.0                  │
│  └─ React Scripts 5.0.1               │
│                                         │
│  Face Recognition:                     │
│  └─ face-api.js 0.22.2                │
│     ├─ TinyFaceDetector               │
│     ├─ FaceLandmark68Net              │
│     └─ FaceRecognitionNet             │
│                                         │
│  HTTP Client:                          │
│  └─ axios 1.6.0                       │
│                                         │
│  Camera Access (User Panel):           │
│  └─ react-webcam 7.2.0                │
│                                         │
│  Styling:                              │
│  └─ CSS3 (Vanilla)                    │
│                                         │
└────────────────────────────────────────┘
```

### Backend

```
┌────────────────────────────────────────┐
│          BACKEND STACK                  │
├────────────────────────────────────────┤
│                                         │
│  Runtime:                              │
│  └─ Node.js                           │
│                                         │
│  Framework:                            │
│  └─ Express.js 4.18.2                 │
│                                         │
│  Database:                             │
│  ├─ MongoDB                           │
│  └─ Mongoose 7.6.3 (ODM)              │
│                                         │
│  Authentication:                       │
│  ├─ jsonwebtoken 9.0.2                │
│  └─ bcryptjs 2.4.3                    │
│                                         │
│  Middleware:                           │
│  ├─ cors 2.8.5                        │
│  └─ express-validator 7.0.1           │
│                                         │
│  Environment:                          │
│  └─ dotenv 16.3.1                     │
│                                         │
└────────────────────────────────────────┘
```

---

## 🧮 Face Recognition Algorithm

```
┌─────────────────────────────────────────────────────────────┐
│             FACE MATCHING ALGORITHM                          │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  Input: Captured Face Descriptor (D1) - 128 numbers         │
│         Stored Face Descriptor (D2) - 128 numbers           │
│                                                               │
│  Step 1: Calculate Euclidean Distance                       │
│  ┌────────────────────────────────────────────────────┐     │
│  │                                                     │     │
│  │  distance = √Σ(D1[i] - D2[i])²                    │     │
│  │                                                     │     │
│  │  For i = 0 to 127:                                │     │
│  │    sum += (D1[i] - D2[i])²                        │     │
│  │  distance = √sum                                   │     │
│  │                                                     │     │
│  └────────────────────────────────────────────────────┘     │
│                                                               │
│  Step 2: Compare with Threshold                             │
│  ┌────────────────────────────────────────────────────┐     │
│  │                                                     │     │
│  │  if (distance < 0.6):                             │     │
│  │    return MATCH                                    │     │
│  │  else:                                            │     │
│  │    return NO_MATCH                                │     │
│  │                                                     │     │
│  └────────────────────────────────────────────────────┘     │
│                                                               │
│  Threshold: 0.6 (configurable)                              │
│  - Lower = Stricter matching                                │
│  - Higher = More lenient                                    │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## 🗂️ Database Schema

### Users Collection

```javascript
{
  _id: ObjectId,
  name: String,
  rollNumber: String,      // Unique index
  email: String,           // Unique index
  password: String,        // Hashed (bcrypt)
  role: String,           // "admin" | "user"
  faceDescriptor: Array,  // [128 numbers] or null
  createdAt: Date
}

// Indexes:
// - rollNumber: unique
// - email: unique
```

### Attendance Collection

```javascript
{
  _id: ObjectId,
  userId: ObjectId,       // Reference to users._id
  date: String,          // "YYYY-MM-DD"
  time: String,          // "HH:MM"
  confidenceScore: Number, // 0.0 to 1.0
  status: String,        // "present"
  markedAt: Date
}

// Compound Index:
// - { userId: 1, date: 1 } unique
//   (Prevents duplicate attendance on same day)
```

---

## 🚦 API Request/Response Flow

```
Client Request
     │
     ▼
┌─────────────────┐
│  CORS Check     │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Body Parser    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Route Matcher  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  JWT Verify     │─────> If fails: 401 Unauthorized
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Role Check     │─────> If fails: 403 Forbidden
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Validation     │─────> If fails: 400 Bad Request
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Controller     │
│  Logic          │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Database       │
│  Query          │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Response       │
│  Formatter      │
└────────┬────────┘
         │
         ▼
    JSON Response
```

---

## 📊 Performance Considerations

### Client-Side
- **Face Detection**: ~500ms per image
- **Model Loading**: ~2-3 seconds (first time only)
- **Camera Access**: < 1 second
- **API Calls**: < 500ms (local network)

### Server-Side
- **Authentication**: ~100ms (JWT verify)
- **Face Matching**: ~50ms per user comparison
- **Database Query**: ~10-50ms
- **Total Response Time**: < 500ms (for 100 users)

### Optimization Strategies
- Client-side model caching
- Database indexing
- Lazy loading components
- API response compression
- Connection pooling (MongoDB)

---

## 🔄 Deployment Architecture

```
Production Environment Recommendation:

┌─────────────────────────────────────────────────────────────┐
│                         DEPLOYMENT                           │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  Frontend (User Panel):                                     │
│  ├─ Vercel / Netlify                                        │
│  └─ CDN for static assets                                  │
│                                                               │
│  Frontend (Admin Panel):                                    │
│  ├─ Vercel / Netlify                                        │
│  └─ CDN for static assets                                  │
│                                                               │
│  Backend API:                                               │
│  ├─ Heroku / Railway / DigitalOcean                        │
│  ├─ Load Balancer (for scaling)                           │
│  └─ Environment variables                                  │
│                                                               │
│  Database:                                                  │
│  ├─ MongoDB Atlas (Cloud)                                  │
│  ├─ Automatic backups                                      │
│  └─ Geo-replication                                        │
│                                                               │
│  SSL/TLS:                                                   │
│  └─ Let's Encrypt (Free SSL)                              │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

**Architecture Documentation v1.0.0**  
**Last Updated:** January 2026
