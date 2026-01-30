import React, { useState } from 'react';
import { authAPI } from '../services/api';
import './AdminLogin.css';

const AdminLogin = ({ onLoginSuccess }) => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await authAPI.login(formData.email, formData.password);

            if (response.data.success) {
                // Check if user is admin
                if (response.data.user.role !== 'admin') {
                    setError('Access denied. Admin privileges required.');
                    setLoading(false);
                    return;
                }

                // Store token and user data
                localStorage.setItem('adminToken', response.data.token);
                localStorage.setItem('adminUser', JSON.stringify(response.data.user));

                onLoginSuccess(response.data.user);
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="admin-login-container">
            <div className="admin-login-card">
                <div className="admin-login-header">
                    <h1>🔐 Admin Login</h1>
                    <p>Facial Recognition Attendance System</p>
                </div>

                <form onSubmit={handleSubmit} className="admin-login-form">
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter admin email"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Enter admin password"
                            required
                        />
                    </div>

                    {error && <div className="error-message">{error}</div>}

                    <button type="submit" className="admin-login-button" disabled={loading}>
                        {loading ? 'Logging in...' : 'Login as Admin'}
                    </button>
                </form>

                <div className="admin-login-footer">
                    <p>⚠️ Admin access only</p>
                </div>
            </div>
        </div>
    );
};

export default AdminLogin;
