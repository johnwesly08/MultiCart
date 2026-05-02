const express = require('express');
const router = express.Router();
const { createCategory, createProduct, getProducts } = require('../controllers/productController');
const { authMiddleware, roleMiddleware, tenantMiddleware } = require('../middleware/auth');

router.post('/category', authMiddleware, roleMiddleware(['VendorAdmin']), tenantMiddleware, createCategory);
router.post('/product', authMiddleware, roleMiddleware(['VendorAdmin']), tenantMiddleware, createProduct);
router.get('/', tenantMiddleware, getProducts);

module.exports = router;
