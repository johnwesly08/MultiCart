const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['SuperAdmin', 'VendorAdmin', 'Customer'], 
    default: 'Customer' 
  },
  tenantId: { type: mongoose.Schema.Types.ObjectId, ref: 'Tenant' }, // null for SuperAdmin and generic Customers
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
