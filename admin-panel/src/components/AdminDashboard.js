import React, { useState, useEffect } from 'react';
import CreateUser from './CreateUser';
import UserList from './UserList';
import FaceRegistration from './FaceRegistration';
import AttendanceReport from './AttendanceReport';
import { loadModels } from '../services/faceApi';
import './AdminDashboard.css';

const AdminDashboard = ({ admin, onLogout }) => {
    const [activeTab, setActiveTab] = useState('users');
    const [modelsLoaded, setModelsLoaded] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    useEffect(() => {
        const initModels = async () => {
            const loaded = await loadModels();
            setModelsLoaded(loaded);
        };
        initModels();
    }, []);

    const handleUserCreated = () => {
        setRefreshTrigger(prev => prev + 1);
        setActiveTab('users');
    };

    const handleFaceRegistered = () => {
        setRefreshTrigger(prev => prev + 1);
        setSelectedUser(null);
        setActiveTab('users');
    };

    const handleRegisterFace = (user) => {
        setSelectedUser(user);
        setActiveTab('face');
    };

    return (
        <div className="admin-dashboard">
            {/* Header */}
            <header className="dashboard-header">
                <div className="header-content">
                    <div>
                        <h1>🎛️ Admin Dashboard</h1>
                        <p>Welcome, {admin.name}</p>
                    </div>
                    <button onClick={onLogout} className="logout-button">
                        Logout
                    </button>
                </div>
            </header>

            {/* Navigation Tabs */}
            <nav className="dashboard-nav">
                <button
                    className={`nav-tab ${activeTab === 'create' ? 'active' : ''}`}
                    onClick={() => setActiveTab('create')}
                >
                    ➕ Create User
                </button>
                <button
                    className={`nav-tab ${activeTab === 'users' ? 'active' : ''}`}
                    onClick={() => setActiveTab('users')}
                >
                    👥 All Users
                </button>
                <button
                    className={`nav-tab ${activeTab === 'face' ? 'active' : ''}`}
                    onClick={() => setActiveTab('face')}
                    disabled={!modelsLoaded}
                >
                    📸 Register Face
                </button>
                <button
                    className={`nav-tab ${activeTab === 'report' ? 'active' : ''}`}
                    onClick={() => setActiveTab('report')}
                >
                    📊 Attendance Report
                </button>
            </nav>

            {/* Main Content */}
            <main className="dashboard-content">
                {!modelsLoaded && activeTab === 'face' && (
                    <div className="loading-overlay">
                        <div className="spinner"></div>
                        <p>Loading face detection models...</p>
                    </div>
                )}

                {activeTab === 'create' && (
                    <CreateUser onUserCreated={handleUserCreated} />
                )}

                {activeTab === 'users' && (
                    <UserList
                        refreshTrigger={refreshTrigger}
                        onRegisterFace={handleRegisterFace}
                    />
                )}

                {activeTab === 'face' && modelsLoaded && (
                    <FaceRegistration
                        selectedUser={selectedUser}
                        onFaceRegistered={handleFaceRegistered}
                    />
                )}

                {activeTab === 'report' && (
                    <AttendanceReport />
                )}
            </main>
        </div>
    );
};

export default AdminDashboard;
