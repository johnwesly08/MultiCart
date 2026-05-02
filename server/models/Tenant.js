const mongoose = require('mongoose');

const tenantSchema = new mongoose.Schema({
  storeName: { type: String, required: true },
  domain: { type: String, required: true, unique: true },
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  settings: {
    logo: String,
    contactEmail: String,
    themeColor: { type: String, default: '#3498db' }
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Tenant', tenantSchema);
