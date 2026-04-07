const express = require('express');
const { start, answer, detail, history } = require('../controllers/interviewController');
const { protect } = require('../middleware/auth');
const { body } = require('express-validator');

const router = express.Router({ mergeParams: true });

router.use(protect);

router.post('/start', [
  body('jobTitle').notEmpty().withMessage('Job title required'),
], start);

router.post('/answer', [
  body('interviewId').notEmpty(),
  body('answer').notEmpty(),
], answer);

router.get('/history', history);
router.get('/:id', detail);

module.exports = router;
