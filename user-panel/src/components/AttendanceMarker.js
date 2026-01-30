import React, { useRef, useState, useEffect } from 'react';
import Webcam from 'react-webcam';
import { loadModels, detectFaceFromVideo } from '../services/faceApi';
import { attendanceAPI } from '../services/api';
import './AttendanceMarker.css';

const AttendanceMarker = ({ user, onLogout }) => {
    const webcamRef = useRef(null);
    const [modelsLoaded, setModelsLoaded] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState(''); // 'success' or 'error'
    const [capturing, setCapturing] = useState(false);

    useEffect(() => {
        const initModels = async () => {
            const loaded = await loadModels();
            setModelsLoaded(loaded);
            if (!loaded) {
                setMessage('Failed to load face detection models. Please refresh.');
                setMessageType('error');
            }
        };
        initModels();
    }, []);

    const handleMarkAttendance = async () => {
        if (!modelsLoaded) {
            setMessage('Models are still loading. Please wait...');
            setMessageType('error');
            return;
        }

        setLoading(true);
        setCapturing(true);
        setMessage('Detecting face...');
        setMessageType('');

        try {
            // Get video element
            const videoElement = webcamRef.current?.video;

            if (!videoElement) {
                throw new Error('Camera not ready');
            }

            // Wait a moment for camera to stabilize
            await new Promise(resolve => setTimeout(resolve, 500));

            // Detect face
            const faceDescriptor = await detectFaceFromVideo(videoElement);

            if (!faceDescriptor) {
                setMessage('❌ No face detected. Please position your face clearly in the camera.');
                setMessageType('error');
                setLoading(false);
                setCapturing(false);
                return;
            }

            // Send to backend
            setMessage('Verifying face...');
            const response = await attendanceAPI.markAttendance(faceDescriptor);

            if (response.data.success) {
                const { attendance } = response.data;
                setMessage(
                    `✅ Attendance Marked Successfully!\n` +
                    `Name: ${attendance.name}\n` +
                    `Roll Number: ${attendance.rollNumber}\n` +
                    `Date: ${attendance.date}\n` +
                    `Time: ${attendance.time}\n` +
                    `Confidence: ${(attendance.confidenceScore * 100).toFixed(1)}%`
                );
                setMessageType('success');
            }
        } catch (error) {
            const errorMsg = error.response?.data?.message || 'Failed to mark attendance';

            if (errorMsg.includes('already marked')) {
                setMessage(`ℹ️ ${errorMsg}`);
                setMessageType('info');
            } else if (errorMsg.includes('not recognized')) {
                setMessage('❌ Face not recognized. Please try again or contact admin.');
                setMessageType('error');
            } else {
                setMessage(`❌ ${errorMsg}`);
                setMessageType('error');
            }
        } finally {
            setLoading(false);
            setCapturing(false);
        }
    };

    return (
        <div className="attendance-container">
            <div className="attendance-header">
                <div>
                    <h1>📸 Mark Attendance</h1>
                    <p className="user-info">Welcome, {user.name} ({user.rollNumber})</p>
                </div>
                <button onClick={onLogout} className="logout-button">
                    Logout
                </button>
            </div>

            <div className="attendance-content">
                <div className="webcam-container">
                    <div className={`webcam-wrapper ${capturing ? 'capturing' : ''}`}>
                        <Webcam
                            ref={webcamRef}
                            audio={false}
                            screenshotFormat="image/jpeg"
                            videoConstraints={{
                                width: 640,
                                height: 480,
                                facingMode: 'user'
                            }}
                            className="webcam"
                        />
                        {capturing && <div className="capture-overlay"></div>}
                    </div>

                    {!modelsLoaded && (
                        <div className="loading-models">
                            <div className="spinner"></div>
                            <p>Loading face detection models...</p>
                        </div>
                    )}
                </div>

                <div className="controls">
                    <button
                        onClick={handleMarkAttendance}
                        disabled={loading || !modelsLoaded}
                        className="mark-button"
                    >
                        {loading ? (
                            <>
                                <span className="spinner-small"></span>
                                Processing...
                            </>
                        ) : (
                            '✓ Mark Attendance'
                        )}
                    </button>

                    {message && (
                        <div className={`message ${messageType}`}>
                            {message.split('\n').map((line, i) => (
                                <div key={i}>{line}</div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="instructions">
                    <h3>📋 Instructions</h3>
                    <ul>
                        <li>Position your face clearly in the camera</li>
                        <li>Ensure good lighting</li>
                        <li>Look directly at the camera</li>
                        <li>Click "Mark Attendance" when ready</li>
                        <li>You can mark attendance only once per day</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default AttendanceMarker;
