import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import AttendanceMarker from './components/AttendanceMarker';
import './App.css';

function App() {
    const [user, setUser] = useState(null);
    const [view, setView] = useState('login'); // 'login' or 'register'

    useEffect(() => {
        // Check if user is already logged in
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const handleLoginSuccess = (userData) => {
        setUser(userData);
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
    };

    const switchToRegister = () => {
        setView('register');
    };

    const switchToLogin = () => {
        setView('login');
    };

    return (
        <div className="App">
            {user ? (
                <AttendanceMarker user={user} onLogout={handleLogout} />
            ) : (
                <>
                    {view === 'login' && (
                        <Login
                            onLoginSuccess={handleLoginSuccess}
                            onRegisterClick={switchToRegister}
                        />
                    )}
                    {view === 'register' && (
                        <Register
                            onBackToLogin={switchToLogin}
                        />
                    )}
                </>
            )}
        </div>
    );
}

export default App;
