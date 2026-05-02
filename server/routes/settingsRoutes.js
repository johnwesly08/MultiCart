const express = require('express');
const router = express.Router();
const { updateStoreSettings } = require('../controllers/settingsController');
const { authMiddleware, roleMiddleware, tenantMiddleware } = require('../middleware/auth');

router.patch('/:id/settings', authMiddleware, roleMiddleware(['VendorAdmin']), tenantMiddleware, updateStoreSettings);

module.exports = router;
