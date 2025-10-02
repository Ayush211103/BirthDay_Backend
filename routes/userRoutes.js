const express = require('express');
const router = express.Router();
const { authUserByName } = require('../controllers/userController');

router.post('/auth', authUserByName);

module.exports = router;