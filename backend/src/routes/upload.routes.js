const express = require('express');
const router = express.Router();
const controller = require('../controllers/upload.controller');
const protect = require('../middlewares/auth.middleware');

router.post('/image', protect, ...controller.uploadImage);
router.post('/images', protect, ...controller.uploadImages);
router.post('/video', protect, ...controller.uploadVideo);
router.delete('/:publicId', protect, controller.deleteMedia);

module.exports = router;
