const mongoose = require('mongoose');

const guideSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  role: { type: String, required: true },
  image: { type: String, required: true },
  bio: { type: String },
  experience: { type: String },
  specialties: [String],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Guide', guideSchema);