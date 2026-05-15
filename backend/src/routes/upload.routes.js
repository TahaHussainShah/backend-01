const express = require('express');
const router = express.Router();
const controller = require('../controllers/upload.controller');
const protect = require('../middlewares/auth.middleware');

// Spread array handlers correctly for each route
router.post('/image',  protect, controller.uploadImage[0],  controller.uploadImage[1]);
router.post('/images', protect, controller.uploadImages[0], controller.uploadImages[1]);
router.post('/video',  protect, controller.uploadVideo[0],  controller.uploadVideo[1]);
router.delete('/:publicId', protect, controller.deleteMedia);

module.exports = router;
