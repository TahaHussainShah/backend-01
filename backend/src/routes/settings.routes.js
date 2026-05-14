const express = require('express');
const router = express.Router();
const controller = require('../controllers/settings.controller');
const protect = require('../middlewares/auth.middleware');

router.get('/', controller.getSettings);
router.put('/', protect, controller.updateSettings);

module.exports = router;
