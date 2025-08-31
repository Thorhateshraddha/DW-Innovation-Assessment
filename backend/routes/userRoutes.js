const express = require('express');
const { getMe, getAllUsers } = require('../controllers/userController');
const { protect, restrictTo } = require('../middleware/auth');

const router = express.Router();

// Protect all routes after this middleware
router.use(protect);

router.get('/me', getMe);
router.get('/all', restrictTo('admin'), getAllUsers);

module.exports = router;