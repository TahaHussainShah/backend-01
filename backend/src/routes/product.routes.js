const express = require('express');
const router = express.Router();
const controller = require('../controllers/product.controller');
const protect = require('../middlewares/auth.middleware');

router.get('/', controller.getAllProducts);
router.get('/categories', controller.getCategories);
router.get('/slug/:slug', controller.getProductBySlug);
router.get('/:id', controller.getProductById);

// Admin protected routes
router.post('/', protect, controller.createProduct);
router.put('/:id', protect, controller.updateProduct);
router.delete('/:id', protect, controller.deleteProduct);

module.exports = router;
