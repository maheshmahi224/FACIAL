const User = require('../models/User');

// @desc    Create new user (Admin only)
// @route   POST /api/admin/create-user
// @access  Private/Admin
exports.createUser = async (req, res) => {
    try {
        const { name, rollNumber, email, password, role } = req.body;

        // Check if user exists
        const userExists = await User.findOne({
            $or: [{ email }, { rollNumber }]
        });

        if (userExists) {
            return res.status(400).json({
                success: false,
                message: 'User with this email or roll number already exists'
            });
        }

        // Create user
        const user = await User.create({
            name,
            rollNumber,
            email,
            password,
            role: role || 'user'
        });

        res.status(201).json({
            success: true,
            message: 'User created successfully',
            user: {
                id: user._id,
                name: user.name,
                rollNumber: user.rollNumber,
                email: user.email,
                role: user.role,
                hasFaceData: false
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password').sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: users.length,
            users: users.map(user => ({
                id: user._id,
                name: user.name,
                rollNumber: user.rollNumber,
                email: user.email,
                role: user.role,
                hasFaceData: user.faceDescriptor !== null,
                createdAt: user.createdAt
            }))
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Save face descriptor for a user
// @route   POST /api/admin/save-face-descriptor
// @access  Private/Admin
exports.saveFaceDescriptor = async (req, res) => {
    try {
        const { userId, faceDescriptor } = req.body;

        // Validate face descriptor
        if (!faceDescriptor || !Array.isArray(faceDescriptor) || faceDescriptor.length !== 128) {
            return res.status(400).json({
                success: false,
                message: 'Face descriptor must be an array of 128 numbers'
            });
        }

        // Find user
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        // Update face descriptor
        user.faceDescriptor = faceDescriptor;
        await user.save();

        res.status(200).json({
            success: true,
            message: 'Face descriptor saved successfully',
            user: {
                id: user._id,
                name: user.name,
                rollNumber: user.rollNumber,
                hasFaceData: true
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Delete user
// @route   DELETE /api/admin/user/:id
// @access  Private/Admin
exports.deleteUser = async (req, res) => {
    try {
        const userId = req.params.id;

        // Find user
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        // Prevent deleting own account
        if (user._id.toString() === req.user._id.toString()) {
            return res.status(400).json({
                success: false,
                message: 'You cannot delete your own account'
            });
        }

        //  Delete user
        await User.findByIdAndDelete(userId);

        res.status(200).json({
            success: true,
            message: 'User deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Clear face data
// @route   PUT /api/admin/clear-face/:id
// @access  Private/Admin
exports.clearFaceData = async (req, res) => {
    try {
        const userId = req.params.id;

        // Find user
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        // Clear face descriptor
        user.faceDescriptor = null;
        await user.save();

        res.status(200).json({
            success: true,
            message: 'Face data cleared successfully',
            user: {
                id: user._id,
                name: user.name,
                rollNumber: user.rollNumber,
                hasFaceData: false
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
