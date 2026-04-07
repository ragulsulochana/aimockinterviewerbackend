const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  topicScores: [{
    topic: String,
    averageScore: Number,
    totalInterviews: Number,
    trend: String, // 'improving', 'declining', 'stable'
  }],
  overallTrend: {
    averageScore: Number,
    prediction: Number,
  },
  heatmapData: [{
    topic: String,
    heat: Number, // 0-100 performance indicator
  }],
}, { timestamps: true });

module.exports = mongoose.model('Analytics', analyticsSchema);
