const mongoose = require('mongoose');

const interviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  jobTitle: {
    type: String,
    required: true,
  },
  experience: String,
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    default: 'medium',
  },
  mode: {
    type: String,
    enum: ['text', 'face'],
    default: 'text',
  },
  resumeSkills: [String],
  questions: [{
    id: String,
    topic: String,
    difficulty: String,
    text: String,
  }],
  answers: [{
    questionId: String,
    topic: String,
    answer: String,
    score: Number,
    communicationScore: Number,
    timestamp: { type: Date, default: Date.now },
  }],
  topics: [{
    topic: String,
    score: Number,
    questionsAnswered: Number,
  }],
  status: {
    type: String,
    enum: ['active', 'completed', 'terminated'],
    default: 'active',
  },
}, { timestamps: true });

module.exports = mongoose.model('Interview', interviewSchema);
