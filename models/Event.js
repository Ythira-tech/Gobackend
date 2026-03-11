const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  date: { type: String, required: true },
  location: { type: String, required: true },
  type: { type: String, required: true },
  price: { type: String, required: true },
  seats: { type: Number, required: true },
  image: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String },
  driveDuration: { type: String },
  hikingDistance: { type: String },
  difficulty: { type: String },
  hikingHours: { type: String },
  departureTime: { type: String },
  returnTime: { type: String },
  whatToWear: [String],
  itemsToCarry: [String],
  inclusives: [String],
  pickPoints: [String],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Event', eventSchema);