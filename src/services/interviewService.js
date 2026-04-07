const Interview = require('../models/Interview');
const Result = require('../models/Result');
const { generateQuestions, evaluateAnswer } = require('../utils/aiService');
const { linearRegression, analyzeSkillGaps } = require('../utils/dataScience');

const startInterview = async (userId, data) => {
  const { jobTitle, experience, difficulty, mode, resumeSkills = [] } = data;
  const questions = await generateQuestions(jobTitle, experience, resumeSkills);
  
  const interview = await Interview.create({
    user: userId,
    jobTitle,
    experience,
    difficulty,
    mode,
    resumeSkills,
    questions,
  });
  
  return interview.populate('user', 'name email');
};

const submitAnswer = async (interviewId, answerData) => {
  const interview = await Interview.findById(interviewId);
  if (!interview) throw new Error('Interview not found');
  
  const question = interview.questions.find(q => q.id === answerData.questionId) || {};
  const evaluation = await evaluateAnswer(answerData.answer, question);
  
  const answerRecord = {
    ...answerData,
    score: evaluation.score,
    communicationScore: evaluation.communicationScore,
  };
  interview.answers.push(answerRecord);
  
  // Update topics
  const topic = answerRecord.topic;
  const existingTopic = interview.topics.find(t => t.topic === topic);
  if (existingTopic) {
    existingTopic.score = ((existingTopic.score * (existingTopic.questionsAnswered || 0)) + evaluation.score) / (existingTopic.questionsAnswered + 1);
    existingTopic.questionsAnswered += 1;
  } else {
    interview.topics.push({ topic, score: evaluation.score, questionsAnswered: 1 });
  }
  
  await interview.save();
  
  // Predict next score
  const scores = interview.answers.map(a => a.score);
  const predictedScore = linearRegression(scores);
  
  return {
    evaluation,
    predictedNextScore: predictedScore,
    interview: await interview.populate('user', 'name email'),
  };
};

const getInterview = async (userId, interviewId) => {
  return await Interview.findOne({ _id: interviewId, user: userId })
    .populate('user', 'name email');
};

const getHistory = async (userId) => {
  return await Interview.find({ user: userId })
    .populate('user', 'name email')
    .sort({ createdAt: -1 });
};

const completeInterview = async (interviewId) => {
  const interview = await Interview.findById(interviewId);
  interview.status = 'completed';
  
  const averageScore = interview.answers.reduce((sum, a) => sum + a.score, 0) / interview.answers.length;
  const skillGaps = analyzeSkillGaps(interview.topics);
  
  await Result.create({
    interview: interviewId,
    averageScore,
    strengths: skillGaps.filter(g => g.status === 'strong').map(g => g.topic),
    weaknesses: skillGaps.filter(g => g.status === 'weak').map(g => g.topic),
    skillGaps,
    predictedNextScore: linearRegression(interview.answers.map(a => a.score)),
  });
  
  await interview.save();
  return interview;
};

module.exports = { startInterview, submitAnswer, getInterview, getHistory, completeInterview };
