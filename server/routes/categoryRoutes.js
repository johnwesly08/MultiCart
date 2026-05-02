const express = require('express');
const router = express.Router();
const { getCategories } = require('../controllers/categoryController');
const { authMiddleware, roleMiddleware, tenantMiddleware } = require('../middleware/auth');

router.get('/', authMiddleware, roleMiddleware(['VendorAdmin']), tenantMiddleware, getCategories);

module.exports = router;
