import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add token to requests
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('adminToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Auth APIs
export const authAPI = {
    login: (email, password) => api.post('/auth/login', { email, password })
};

// Admin APIs
export const adminAPI = {
    createUser: (userData) => api.post('/admin/create-user', userData),
    getAllUsers: () => api.get('/admin/users'),
    saveFaceDescriptor: (userId, faceDescriptor) =>
        api.post('/admin/save-face-descriptor', { userId, faceDescriptor }),
    deleteUser: (userId) => api.delete(`/admin/user/${userId}`),
    clearFaceData: (userId) => api.put(`/admin/clear-face/${userId}`)
};

// Attendance APIs
export const attendanceAPI = {
    getReport: (params) => api.get('/attendance/report', { params })
};

export default api;
