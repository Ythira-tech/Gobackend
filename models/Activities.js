const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  title: { type: String, required: true },
  image: { type: String, required: true }, // This will store the image path/URL
  category: { 
    type: String, 
    required: true,
    enum: ['hiking', 'rafting', 'wildlife', 'ziplining', 'swimming', 'nature']
  },
  featured: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Activity', activitySchema);