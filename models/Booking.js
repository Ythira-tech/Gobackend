const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  // Step 1: Personal Information
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  
  // Step 2: Trip Details
  destination: { type: String, required: true },
  tourType: { type: String, default: '' },
  travelDate: { type: String, required: true },
  numberOfAdults: { type: Number, required: true, default: 1 },
  numberOfChildren: { type: Number, default: 0 },
  
  // Step 3: Additional Preferences
  specialRequests: { type: String, default: '' },
  
  // Payment & Status
  totalPrice: { type: Number },
  status: { 
    type: String, 
    enum: ['pending', 'confirmed', 'cancelled', 'completed'],
    default: 'pending' 
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'failed', 'not_applicable'],
    default: 'not_applicable'
  },
  
  // Timestamps
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Update the updatedAt timestamp on save
bookingSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Booking', bookingSchema);