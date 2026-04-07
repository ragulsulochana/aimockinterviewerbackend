// Simple linear regression for performance prediction
const linearRegression = (scores) => {
  if (scores.length < 2) return 0;
  
  const n = scores.length;
  const sumX = scores.reduce((sum, _, i) => sum + i, 0);
  const sumY = scores.reduce((sum, score) => sum + score, 0);
  const sumXY = scores.reduce((sum, score, i) => sum + i * score, 0);
  const sumXX = scores.reduce((sum, _, i) => sum + i * i, 0);
  
  const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;
  
  return slope * n + intercept; // Predict next score
};

const analyzeSkillGaps = (topicScores) => {
  return topicScores.map(({ topic, score }) => ({
    topic,
    score,
    status: score > 80 ? 'strong' : score > 60 ? 'average' : 'weak',
  }));
};

const calculateTrends = (topicScoresHistory) => {
  const trends = {};
  topicScoresHistory.forEach(history => {
    history.topicScores.forEach(({ topic, averageScore }) => {
      if (!trends[topic]) trends[topic] = { scores: [], trend: 'stable' };
      trends[topic].scores.push(averageScore);
    });
  });

  Object.keys(trends).forEach(topic => {
    const scores = trends[topic].scores;
    if (scores.length >= 3) {
      const recentAvg = scores.slice(-3).reduce((a, b) => a + b, 0) / 3;
      const olderAvg = scores.slice(0, -3).reduce((a, b) => a + b, 0) / scores.slice(0, -3).length;
      trends[topic].trend = recentAvg > olderAvg ? 'improving' : recentAvg < olderAvg ? 'declining' : 'stable';
    }
  });

  return trends;
};

module.exports = { linearRegression, analyzeSkillGaps, calculateTrends };
