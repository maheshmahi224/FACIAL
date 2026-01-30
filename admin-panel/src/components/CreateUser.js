import React, { useState } from 'react';
import { adminAPI } from '../services/api';
import './CreateUser.css';

const CreateUser = ({ onUserCreated }) => {
    const [formData, setFormData] = useState({
        name: '',
        rollNumber: '',
        email: '',
        password: '',
        role: 'user'
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setMessage({ type: '', text: '' });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            const response = await adminAPI.createUser(formData);

            if (response.data.success) {
                setMessage({
                    type: 'success',
                    text: `✅ User "${formData.name}" created successfully!`
                });

                // Reset form
                setFormData({
                    name: '',
                    rollNumber: '',
                    email: '',
                    password: '',
                    role: 'user'
                });

                // Notify parent
                setTimeout(() => {
                    onUserCreated();
                }, 1500);
            }
        } catch (error) {
            setMessage({
                type: 'error',
                text: error.response?.data?.message || 'Failed to create user'
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="create-user-container">
            <div className="create-user-card">
                <h2>➕ Create New User</h2>
                <p className="subtitle">Add a new user to the attendance system</p>

                <form onSubmit={handleSubmit} className="create-user-form">
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="name">Full Name *</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter full name"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="rollNumber">Roll Number *</label>
                            <input
                                type="text"
                                id="rollNumber"
                                name="rollNumber"
                                value={formData.rollNumber}
                                onChange={handleChange}
                                placeholder="e.g., CS2021001"
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email Address *</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="user@example.com"
                            required
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="password">Password *</label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Min. 6 characters"
                                minLength="6"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="role">Role</label>
                            <select
                                id="role"
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                            >
                                <option value="user">User</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>
                    </div>

                    {message.text && (
                        <div className={`message ${message.type}`}>
                            {message.text}
                        </div>
                    )}

                    <button type="submit" className="submit-button" disabled={loading}>
                        {loading ? 'Creating...' : 'Create User'}
                    </button>
                </form>

                <div className="info-box">
                    <h4>ℹ️ Next Steps</h4>
                    <ol>
                        <li>After creating the user, go to "All Users" tab</li>
                        <li>Click "Register Face" for the new user</li>
                        <li>Upload 1-3 clear face photos</li>
                        <li>User can then login and mark attendance</li>
                    </ol>
                </div>
            </div>
        </div>
    );
};

export default CreateUser;
