const Attendance = require('../models/Attendance');
const User = require('../models/User');

// Helper function to calculate Euclidean distance
const calculateDistance = (descriptor1, descriptor2) => {
    if (descriptor1.length !== descriptor2.length) {
        return Infinity;
    }

    let sum = 0;
    for (let i = 0; i < descriptor1.length; i++) {
        sum += Math.pow(descriptor1[i] - descriptor2[i], 2);
    }

    return Math.sqrt(sum);
};

// @desc    Mark attendance
// @route   POST /api/attendance/mark
// @access  Private
exports.markAttendance = async (req, res) => {
    try {
        const { faceDescriptor } = req.body;
        const threshold = 0.6; // Euclidean distance threshold

        // Validate face descriptor
        if (!faceDescriptor || !Array.isArray(faceDescriptor) || faceDescriptor.length !== 128) {
            return res.status(400).json({
                success: false,
                message: 'Invalid face descriptor'
            });
        }

        // Get all users with face data
        const users = await User.find({ faceDescriptor: { $ne: null } });

        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'No registered faces found'
            });
        }

        // Find matching user
        let matchedUser = null;
        let minDistance = Infinity;

        for (const user of users) {
            const distance = calculateDistance(faceDescriptor, user.faceDescriptor);

            if (distance < minDistance) {
                minDistance = distance;
                matchedUser = user;
            }
        }

        // Check if match is within threshold
        if (minDistance > threshold) {
            return res.status(404).json({
                success: false,
                message: 'Face not recognized',
                distance: minDistance
            });
        }

        // Get current date and time
        const now = new Date();
        const date = now.toISOString().split('T')[0]; // YYYY-MM-DD
        const time = now.toTimeString().split(' ')[0].substring(0, 5); // HH:MM

        // Check if attendance already marked today
        const existingAttendance = await Attendance.findOne({
            userId: matchedUser._id,
            date: date
        });

        if (existingAttendance) {
            return res.status(400).json({
                success: false,
                message: 'Attendance already marked for today',
                attendance: {
                    name: matchedUser.name,
                    rollNumber: matchedUser.rollNumber,
                    date: existingAttendance.date,
                    time: existingAttendance.time,
                    status: existingAttendance.status
                }
            });
        }

        // Create attendance record
        const attendance = await Attendance.create({
            userId: matchedUser._id,
            date,
            time,
            confidenceScore: 1 - minDistance, // Convert distance to confidence
            status: 'present'
        });

        res.status(201).json({
            success: true,
            message: 'Attendance marked successfully',
            attendance: {
                name: matchedUser.name,
                rollNumber: matchedUser.rollNumber,
                date: attendance.date,
                time: attendance.time,
                confidenceScore: attendance.confidenceScore,
                status: attendance.status
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get attendance report
// @route   GET /api/attendance/report
// @access  Private
exports.getAttendanceReport = async (req, res) => {
    try {
        const { startDate, endDate, userId } = req.query;

        // Build query
        const query = {};

        if (startDate && endDate) {
            query.date = { $gte: startDate, $lte: endDate };
        } else if (startDate) {
            query.date = { $gte: startDate };
        } else if (endDate) {
            query.date = { $lte: endDate };
        }

        if (userId) {
            query.userId = userId;
        }

        // Get attendance records
        const attendanceRecords = await Attendance.find(query)
            .populate('userId', 'name rollNumber email')
            .sort({ date: -1, time: -1 });

        res.status(200).json({
            success: true,
            count: attendanceRecords.length,
            attendance: attendanceRecords.map(record => ({
                id: record._id,
                name: record.userId.name,
                rollNumber: record.userId.rollNumber,
                email: record.userId.email,
                date: record.date,
                time: record.time,
                confidenceScore: record.confidenceScore,
                status: record.status
            }))
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
