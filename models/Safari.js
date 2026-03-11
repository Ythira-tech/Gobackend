const mongoose = require('mongoose');

const safariSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  title: { type: String, required: true },
  duration: { type: String, required: true },
  locations: [String],
  highlights: [String],
  price: { type: String, required: true },
  rating: { type: Number, default: 4.5 },
  reviews: { type: Number, default: 0 },
  image: { type: String, required: true },
  featured: { type: Boolean, default: false },
  description: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Safari', safariSchema);