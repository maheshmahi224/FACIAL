import React, { useState, useEffect } from 'react';
import { adminAPI } from '../services/api';
import './UserList.css';

const UserList = ({ refreshTrigger, onRegisterFace }) => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [filter, setFilter] = useState('all'); // 'all', 'withFace', 'withoutFace'

    useEffect(() => {
        fetchUsers();
    }, [refreshTrigger]);

    const fetchUsers = async () => {
        setLoading(true);
        setError('');

        try {
            const response = await adminAPI.getAllUsers();
            if (response.data.success) {
                setUsers(response.data.users);
            }
        } catch (err) {
            setError('Failed to load users');
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteUser = async (user) => {
        if (!window.confirm(`Are you sure you want to delete ${user.name}? This action cannot be undone.`)) {
            return;
        }

        try {
            const response = await adminAPI.deleteUser(user.id);
            if (response.data.success) {
                alert('✅ User deleted successfully');
                fetchUsers(); // Refresh list
            }
        } catch (err) {
            alert('❌ ' + (err.response?.data?.message || 'Failed to delete user'));
        }
    };

    const handleClearFaceData = async (user) => {
        if (!window.confirm(`Clear face data for ${user.name}?`)) {
            return;
        }

        try {
            const response = await adminAPI.clearFaceData(user.id);
            if (response.data.success) {
                alert('✅ Face data cleared successfully');
                fetchUsers(); // Refresh list
            }
        } catch (err) {
            alert('❌ ' + (err.response?.data?.message || 'Failed to clear face data'));
        }
    };

    const filteredUsers = users.filter(user => {
        if (filter === 'withFace') return user.hasFaceData;
        if (filter === 'withoutFace') return !user.hasFaceData;
        return true;
    });

    if (loading) {
        return (
            <div className="user-list-loading">
                <div className="spinner"></div>
                <p>Loading users...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="user-list-error">
                <p>❌ {error}</p>
                <button onClick={fetchUsers} className="retry-button">
                    Retry
                </button>
            </div>
        );
    }

    return (
        <div className="user-list-container">
            <div className="user-list-header">
                <div>
                    <h2>👥 All Users</h2>
                    <p>{users.length} total users</p>
                </div>

                <div className="filter-buttons">
                    <button
                        className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                        onClick={() => setFilter('all')}
                    >
                        All ({users.length})
                    </button>
                    <button
                        className={`filter-btn ${filter === 'withFace' ? 'active' : ''}`}
                        onClick={() => setFilter('withFace')}
                    >
                        ✓ With Face ({users.filter(u => u.hasFaceData).length})
                    </button>
                    <button
                        className={`filter-btn ${filter === 'withoutFace' ? 'active' : ''}`}
                        onClick={() => setFilter('withoutFace')}
                    >
                        ✗ No Face ({users.filter(u => !u.hasFaceData).length})
                    </button>
                </div>
            </div>

            {filteredUsers.length === 0 ? (
                <div className="no-users">
                    <p>No users found</p>
                </div>
            ) : (
                <div className="user-table-wrapper">
                    <table className="user-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Roll Number</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Face Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredUsers.map((user) => (
                                <tr key={user.id}>
                                    <td className="user-name">{user.name}</td>
                                    <td className="roll-number">{user.rollNumber}</td>
                                    <td className="email">{user.email}</td>
                                    <td>
                                        <span className={`role-badge ${user.role}`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td>
                                        {user.hasFaceData ? (
                                            <span className="status-badge registered">
                                                ✓ Registered
                                            </span>
                                        ) : (
                                            <span className="status-badge pending">
                                                ✗ Not Registered
                                            </span>
                                        )}
                                    </td>
                                    <td>
                                        <div className="action-buttons">
                                            <button
                                                onClick={() => onRegisterFace(user)}
                                                className="action-button register"
                                                title={user.hasFaceData ? 'Update face data' : 'Register face'}
                                            >
                                                {user.hasFaceData ? '🔄' : '📸'}
                                            </button>

                                            {user.hasFaceData && (
                                                <button
                                                    onClick={() => handleClearFaceData(user)}
                                                    className="action-button clear"
                                                    title="Clear face data"
                                                >
                                                    🗑️
                                                </button>
                                            )}

                                            <button
                                                onClick={() => handleDeleteUser(user)}
                                                className="action-button delete"
                                                title="Delete user"
                                            >
                                                ❌
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default UserList;
