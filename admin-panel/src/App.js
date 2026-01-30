import React, { useState, useEffect } from 'react';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import './App.css';

function App() {
    const [admin, setAdmin] = useState(null);

    useEffect(() => {
        // Check if admin is already logged in
        const storedAdmin = localStorage.getItem('adminUser');
        if (storedAdmin) {
            setAdmin(JSON.parse(storedAdmin));
        }
    }, []);

    const handleLoginSuccess = (adminData) => {
        setAdmin(adminData);
    };

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUser');
        setAdmin(null);
    };

    return (
        <div className="App">
            {admin ? (
                <AdminDashboard admin={admin} onLogout={handleLogout} />
            ) : (
                <AdminLogin onLoginSuccess={handleLoginSuccess} />
            )}
        </div>
    );
}

export default App;
