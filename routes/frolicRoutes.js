const express = require('express');
const router = express.Router();
const { updateGameScore, getLeaderboard } = require('../controllers/frolicController');

router.post('/score', updateGameScore);
router.get('/leaderboard', getLeaderboard);

module.exports = router;