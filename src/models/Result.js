const mongoose = require('mongoose');

const resultSchema = new mongoose.Schema({
  interview: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Interview',
    required: true,
  },
  averageScore: {
    type: Number,
    required: true,
  },
  strengths: [String],
  weaknesses: [String],
  skillGaps: [{
    topic: String,
    score: Number,
    status: String, // 'strong', 'average', 'weak'
  }],
  recommendations: [String],
  predictedNextScore: Number,
}, { timestamps: true });

module.exports = mongoose.model('Result', resultSchema);
