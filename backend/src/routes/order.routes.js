const express = require('express');
const router = express.Router();
const controller = require('../controllers/order.controller');
const protect = require('../middlewares/auth.middleware');

router.post('/', controller.createOrder);

// Admin protected
router.get('/', protect, controller.getAllOrders);
router.get('/stats', protect, controller.getOrderStats);
router.get('/:id', protect, controller.getOrderById);
router.patch('/:id/status', protect, controller.updateOrderStatus);

module.exports = router;
