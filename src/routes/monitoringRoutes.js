const express = require('express');
const { logWarning } = require('../controllers/monitoringController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.post('/warning', logWarning);

module.exports = router;
