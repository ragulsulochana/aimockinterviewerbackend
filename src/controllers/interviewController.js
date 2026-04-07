const { startInterview, submitAnswer, getInterview, getHistory } = require('../services/interviewService');
const ErrorResponse = require('../utils/ErrorResponse');

const start = async (req, res, next) => {
  try {
    const interview = await startInterview(req.user.id, req.body);
    res.status(201).json({
      success: true,
      interview,
    });
  } catch (error) {
    next(error);
  }
};

const answer = async (req, res, next) => {
  try {
    const { interviewId, questionId, topic, answer } = req.body;
    const result = await submitAnswer(interviewId, { questionId, topic, answer });
    res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(new ErrorResponse(error.message, 400));
  }
};

const detail = async (req, res, next) => {
  try {
    const interview = await getInterview(req.user.id, req.params.id);
    if (!interview) {
      return next(new ErrorResponse('Interview not found', 404));
    }
    res.status(200).json({
      success: true,
      interview,
    });
  } catch (error) {
    next(error);
  }
};

const history = async (req, res, next) => {
  try {
    const interviews = await getHistory(req.user.id);
    res.status(200).json({
      success: true,
      interviews,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { start, answer, detail, history };
