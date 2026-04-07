const { getSummary, getPrediction, getTrends, getHeatmap } = require('../services/analyticsService');
const ErrorResponse = require('../utils/ErrorResponse');

const summary = async (req, res, next) => {
  try {
    const summary = await getSummary(req.user.id);
    res.status(200).json({
      success: true,
      ...summary,
    });
  } catch (error) {
    next(error);
  }
};

const prediction = async (req, res, next) => {
  try {
    const prediction = await getPrediction(req.user.id);
    res.status(200).json({
      success: true,
      ...prediction,
    });
  } catch (error) {
    next(error);
  }
};

const trends = async (req, res, next) => {
  try {
    const trends = await getTrends(req.user.id);
    res.status(200).json({
      success: true,
      ...trends,
    });
  } catch (error) {
    next(error);
  }
};

const heatmap = async (req, res, next) => {
  try {
    const heatmapData = await getHeatmap(req.user.id);
    res.status(200).json({
      success: true,
      heatmapData,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { summary, prediction, trends, heatmap };
