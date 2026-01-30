import * as faceapi from 'face-api.js';

const MODEL_URL = process.env.PUBLIC_URL + '/models';

let modelsLoaded = false;

// Load face-api models
export const loadModels = async () => {
    if (modelsLoaded) return true;

    try {
        await Promise.all([
            faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
            faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
            faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL)
        ]);

        modelsLoaded = true;
        console.log('✅ Face-API models loaded successfully');
        return true;
    } catch (error) {
        console.error('❌ Error loading models:', error);
        return false;
    }
};

// Detect face from uploaded image
export const detectFaceFromImage = async (imageElement) => {
    try {
        const detection = await faceapi
            .detectSingleFace(imageElement, new faceapi.TinyFaceDetectorOptions())
            .withFaceLandmarks()
            .withFaceDescriptor();

        if (!detection) {
            return null;
        }

        return Array.from(detection.descriptor);
    } catch (error) {
        console.error('Error detecting face from image:', error);
        return null;
    }
};

export const isModelsLoaded = () => modelsLoaded;
