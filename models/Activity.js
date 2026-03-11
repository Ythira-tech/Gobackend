const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  title: { type: String, required: true },
  image: { type: String, required: true },
  category: { 
    type: String, 
    required: true,
    enum: ['hiking', 'rafting', 'wildlife', 'ziplining', 'swimming', 'nature']
  },
  featured: { type: Boolean, default: false }
});

module.exports = mongoose.model('Activity', activitySchema);