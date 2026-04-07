const WarningLog = require('../models/WarningLog');
const ErrorResponse = require('../utils/ErrorResponse');

const logWarning = async (req, res, next) => {
  try {
    const { interviewId, duration, violationCount } = req.body;
    const log = await WarningLog.create({
      interview: interviewId,
      duration,
      violationCount,
    });
    res.status(201).json({
      success: true,
      warningLog: log,
    });
  } catch (error) {
    next(new ErrorResponse(error.message, 400));
  }
};

module.exports = { logWarning };
