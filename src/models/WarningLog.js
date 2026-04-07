const mongoose = require('mongoose');

const warningLogSchema = new mongoose.Schema({
  interview: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Interview',
    required: true,
  },
  type: {
    type: String,
    enum: ['face_not_detected', 'multiple_warnings'],
    default: 'face_not_detected',
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
  duration: Number, // seconds face was missing
  violationCount: {
    type: Number,
    default: 1,
  },
}, { timestamps: true });

module.exports = mongoose.model('WarningLog', warningLogSchema);
