const express = require('express');
const router = express.Router();
const { createOrder, getVendorOrders, updateOrderStatus } = require('../controllers/orderController');
const { authMiddleware, roleMiddleware, tenantMiddleware } = require('../middleware/auth');

router.post('/checkout', authMiddleware, tenantMiddleware, createOrder);
router.get('/vendor', authMiddleware, roleMiddleware(['VendorAdmin']), tenantMiddleware, getVendorOrders);
router.patch('/:id/status', authMiddleware, roleMiddleware(['VendorAdmin']), tenantMiddleware, updateOrderStatus);

module.exports = router;
