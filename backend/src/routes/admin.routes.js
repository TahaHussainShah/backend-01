const express = require('express');
const router = express.Router();
const controller = require('../controllers/admin.controller');
const protect = require('../middlewares/auth.middleware');

router.post('/login', controller.login);
router.get('/me', protect, controller.getMe);
router.get('/dashboard', protect, controller.getDashboardStats);

module.exports = router;
