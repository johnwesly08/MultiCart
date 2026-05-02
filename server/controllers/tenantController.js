const User = require('../models/User');
const Tenant = require('../models/Tenant');

exports.createStore = async (req, res) => {
  try {
    const { storeName, domain, settings } = req.body;
    const vendorId = req.user.id;

    let existingStore = await Tenant.findOne({ domain });
    if (existingStore) return res.status(400).json({ message: 'Domain already taken' });

    const store = new Tenant({ storeName, domain, ownerId: vendorId, settings });
    await store.save();

    await User.findByIdAndUpdate(vendorId, { 
      role: 'VendorAdmin', 
      tenantId: store._id 
    });

    res.status(201).json({ message: 'Store created successfully', store });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.getStoreDetails = async (req, res) => {
  try {
    const store = await Tenant.findById(req.params.id);
    if (!store) return res.status(404).json({ message: 'Store not found' });
    res.status(200).json(store);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.getAllStores = async (req, res) => {
  try {
    const stores = await Tenant.find({});
    res.status(200).json(stores);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
