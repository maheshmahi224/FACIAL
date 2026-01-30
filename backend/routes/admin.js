const express = require('express');
const {
    createUser,
    getAllUsers,
    saveFaceDescriptor,
    deleteUser,
    clearFaceData
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Protect all admin routes
router.use(protect);
router.use(authorize('admin'));

router.post('/create-user', createUser);
router.get('/users', getAllUsers);
router.post('/save-face-descriptor', saveFaceDescriptor);
router.delete('/user/:id', deleteUser);
router.put('/clear-face/:id', clearFaceData);

module.exports = router;
