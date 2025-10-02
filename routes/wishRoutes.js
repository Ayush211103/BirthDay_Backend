const express = require('express');
const router = express.Router();
const { createWish, getAllWishes } = require('../controllers/wishController');

router.post('/', createWish);
router.get('/', getAllWishes);

module.exports = router;