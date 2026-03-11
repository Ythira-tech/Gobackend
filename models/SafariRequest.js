const mongoose = require('mongoose');

const safariRequestSchema = new mongoose.Schema({
  request: { type: String, required: true },
  type: { type: String, default: 'special-request' },
  name: { type: String },
  email: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('SafariRequest', safariRequestSchema);