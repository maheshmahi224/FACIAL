import React, { useState, useRef } from 'react';
import { detectFaceFromImage } from '../services/faceApi';
import { adminAPI } from '../services/api';
import './FaceRegistration.css';

const FaceRegistration = ({ selectedUser, onFaceRegistered }) => {
    const [images, setImages] = useState([]);
    const [processing, setProcessing] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [faceDescriptor, setFaceDescriptor] = useState(null);
    const fileInputRef = useRef(null);

    const handleFileSelect = async (e) => {
        const files = Array.from(e.target.files);

        if (files.length + images.length > 3) {
            setMessage({
                type: 'error',
                text: 'Maximum 3 images allowed'
            });
            return;
        }

        // Preview images
        const newImages = [];
        for (const file of files) {
            const reader = new FileReader();
            reader.onload = (event) => {
                newImages.push({
                    file,
                    preview: event.target.result
                });

                if (newImages.length === files.length) {
                    setImages(prev => [...prev, ...newImages]);
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const removeImage = (index) => {
        setImages(prev => prev.filter((_, i) => i !== index));
        setFaceDescriptor(null);
        setMessage({ type: '', text: '' });
    };

    const extractFaceDescriptor = async () => {
        if (images.length === 0) {
            setMessage({
                type: 'error',
                text: 'Please upload at least one image'
            });
            return;
        }

        setProcessing(true);
        setMessage({ type: '', text: 'Detecting faces...' });

        try {
            // Use the first image for descriptor extraction
            const img = new Image();
            img.src = images[0].preview;

            await new Promise((resolve) => {
                img.onload = resolve;
            });

            const descriptor = await detectFaceFromImage(img);

            if (!descriptor) {
                setMessage({
                    type: 'error',
                    text: '❌ No face detected in the image. Please upload a clear face photo.'
                });
                setProcessing(false);
                return;
            }

            setFaceDescriptor(descriptor);
            setMessage({
                type: 'success',
                text: '✅ Face detected successfully! Click "Save Face Data" to register.'
            });
        } catch (error) {
            setMessage({
                type: 'error',
                text: '❌ Failed to detect face. Please try another image.'
            });
        } finally {
            setProcessing(false);
        }
    };

    const saveFaceData = async () => {
        if (!faceDescriptor) {
            setMessage({
                type: 'error',
                text: 'Please extract face descriptor first'
            });
            return;
        }

        if (!selectedUser) {
            setMessage({
                type: 'error',
                text: 'No user selected'
            });
            return;
        }

        setProcessing(true);
        setMessage({ type: '', text: 'Saving face data...' });

        try {
            const response = await adminAPI.saveFaceDescriptor(
                selectedUser.id,
                faceDescriptor
            );

            if (response.data.success) {
                setMessage({
                    type: 'success',
                    text: `✅ Face data saved for ${selectedUser.name}!`
                });

                setTimeout(() => {
                    onFaceRegistered();
                }, 1500);
            }
        } catch (error) {
            setMessage({
                type: 'error',
                text: error.response?.data?.message || 'Failed to save face data'
            });
        } finally {
            setProcessing(false);
        }
    };

    return (
        <div className="face-registration-container">
            <div className="face-registration-card">
                <h2>📸 Register Face</h2>

                {selectedUser ? (
                    <div className="selected-user">
                        <p>Registering face for:</p>
                        <h3>{selectedUser.name} ({selectedUser.rollNumber})</h3>
                    </div>
                ) : (
                    <p className="no-user">Please select a user from the "All Users" tab</p>
                )}

                {selectedUser && (
                    <>
                        <div className="upload-section">
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/*"
                                multiple
                                onChange={handleFileSelect}
                                style={{ display: 'none' }}
                            />

                            <button
                                onClick={() => fileInputRef.current.click()}
                                className="upload-button"
                                disabled={images.length >= 3}
                            >
                                📁 Upload Images ({images.length}/3)
                            </button>

                            <p className="upload-hint">
                                Upload 1-3 clear face photos. The first image will be used for face detection.
                            </p>
                        </div>

                        {images.length > 0 && (
                            <div className="image-preview-grid">
                                {images.map((img, index) => (
                                    <div key={index} className="image-preview">
                                        <img src={img.preview} alt={`Preview ${index + 1}`} />
                                        <button
                                            onClick={() => removeImage(index)}
                                            className="remove-button"
                                        >
                                            ✕
                                        </button>
                                        {index === 0 && (
                                            <span className="primary-badge">Primary</span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}

                        <div className="actions">
                            <button
                                onClick={extractFaceDescriptor}
                                disabled={processing || images.length === 0}
                                className="extract-button"
                            >
                                {processing ? 'Processing...' : '🔍 Detect Face'}
                            </button>

                            <button
                                onClick={saveFaceData}
                                disabled={processing || !faceDescriptor}
                                className="save-button"
                            >
                                💾 Save Face Data
                            </button>
                        </div>

                        {message.text && (
                            <div className={`message ${message.type}`}>
                                {message.text}
                            </div>
                        )}

                        <div className="instructions">
                            <h4>📋 Instructions</h4>
                            <ul>
                                <li>Upload clear, well-lit face photos</li>
                                <li>Face should be front-facing and visible</li>
                                <li>Avoid sunglasses, masks, or obstructions</li>
                                <li>Multiple angles improve recognition accuracy</li>
                                <li>Click "Detect Face" to extract face data</li>
                                <li>Click "Save Face Data" to register the user</li>
                            </ul>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default FaceRegistration;
