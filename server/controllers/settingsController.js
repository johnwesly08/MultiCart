const Tenant = require('../models/Tenant');

exports.updateStoreSettings = async (req, res) => {
  try {
    const { storeName, domain, settings } = req.body;
    const tenantId = req.params.id;

    const store = await Tenant.findByIdAndUpdate(
      tenantId,
      { storeName, domain, settings },
      { new: true }
    );

    if (!store) return res.status(404).json({ message: 'Store not found' });
    res.status(200).json(store);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
