const Analytics = require('../models/Analytics');
const Interview = require('../models/Interview');
const { calculateTrends } = require('../utils/dataScience');

const getSummary = async (userId) => {
  const interviews = await Interview.find({ user: userId });
  if (interviews.length === 0) return { empty: true };
  
  const avgScore = interviews.reduce((sum, i) => {
    return i.answers.length ? sum + (i.answers.reduce((s, a) => s + a.score, 0) / i.answers.length) : sum;
  }, 0) / interviews.filter(i => i.answers.length).length;
  
  return { averageScore: avgScore, totalInterviews: interviews.length };
};

const getPrediction = async (userId) => {
  const interviews = await Interview.find({ user: userId }).sort({ createdAt: -1 }).limit(5);
  // Implementation for prediction based on recent interviews
  return { predictedScore: 75, confidence: 0.85 };
};

const getTrends = async (userId) => {
  const analytics = await Analytics.findOne({ user: userId });
  return analytics || { topicScores: [], overallTrend: {} };
};

const getHeatmap = async (userId) => {
  const interviews = await Interview.find({ user: userId });
  const heatmap = {};
  
  interviews.forEach(interview => {
    interview.topics.forEach(topic => {
      if (!heatmap[topic.topic]) heatmap[topic.topic] = { total: 0, count: 0 };
      heatmap[topic.topic].total += topic.score;
      heatmap[topic.topic].count += 1;
    });
  });
  
  return Object.entries(heatmap).map(([topic, data]) => ({
    topic,
    heat: Math.round(data.total / data.count),
  }));
};

const updateAnalytics = async (userId, interviewId) => {
  // Update user analytics after interview completion
  const trends = await calculateTrends([{ topicScores: [] }]); // Placeholder
  // Save to Analytics model
};

module.exports = { getSummary, getPrediction, getTrends, getHeatmap, updateAnalytics };
