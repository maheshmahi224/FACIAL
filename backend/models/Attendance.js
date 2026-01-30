const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'User ID is required']
    },
    date: {
        type: String, // Format: YYYY-MM-DD
        required: true
    },
    time: {
        type: String, // Format: HH:MM
        required: true
    },
    confidenceScore: {
        type: Number,
        required: true,
        min: 0,
        max: 1
    },
    status: {
        type: String,
        enum: ['present'],
        default: 'present'
    },
    markedAt: {
        type: Date,
        default: Date.now
    }
});

// Compound index to prevent duplicate attendance on same date
attendanceSchema.index({ userId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('Attendance', attendanceSchema);
