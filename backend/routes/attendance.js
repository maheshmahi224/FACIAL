const express = require('express');
const {
    markAttendance,
    getAttendanceReport
} = require('../controllers/attendanceController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Protect all attendance routes
router.use(protect);

router.post('/mark', markAttendance);
router.get('/report', getAttendanceReport);

module.exports = router;
