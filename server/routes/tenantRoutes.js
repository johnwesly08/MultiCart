const express = require('express');
const router = express.Router();
const { createStore, getStoreDetails, getAllStores } = require('../controllers/tenantController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

router.post('/create', authMiddleware, roleMiddleware(['VendorAdmin', 'Customer']), createStore);
router.get('/:id', getStoreDetails);
router.get('/all', getAllStores);

module.exports = router;
