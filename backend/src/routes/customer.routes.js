const express = require('express');
const router = express.Router();
const controller = require('../controllers/customer.controller');
const protect = require('../middlewares/auth.middleware');

router.get('/lookup', controller.lookupByEmail);
router.get('/', protect, controller.getAllCustomers);

module.exports = router;
