const express = require('express');
const { summary, prediction, trends, heatmap } = require('../controllers/analyticsController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.get('/summary', summary);
router.get('/prediction', prediction);
router.get('/trends', trends);
router.get('/heatmap', heatmap);

module.exports = router;
