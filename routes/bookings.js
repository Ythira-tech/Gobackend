const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const { sendBookingConfirmation } = require('../utils/emailService');

// GET all bookings (with optional filtering)
router.get('/', async (req, res) => {
  try {
    const { status, startDate, endDate } = req.query;
    let query = {};
    
    // Filter by status if provided
    if (status) {
      query.status = status;
    }
    
    // Filter by date range if provided
    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) query.createdAt.$gte = new Date(startDate);
      if (endDate) query.createdAt.$lte = new Date(endDate);
    }
    
    const bookings = await Booking.find(query)
      .sort({ createdAt: -1 }); // Most recent first
      
    res.json({
      success: true,
      count: bookings.length,
      bookings
    });
  } catch (err) {
    console.error('Error fetching bookings:', err);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to fetch bookings',
      error: err.message 
    });
  }
});

// POST create new booking
router.post('/', async (req, res) => {
  try {
    console.log('Received booking data:', req.body); // Debug log
    
    // Validate required fields
    const requiredFields = ['firstName', 'lastName', 'email', 'destination', 'travelDate'];
    const missingFields = requiredFields.filter(field => !req.body[field]);
    
    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Missing required fields: ${missingFields.join(', ')}`
      });
    }

    // Calculate total price
    const basePrices = {
      'everest': 1400,
      'annapurna': 1600,
      'langtang': 900,
      'chitwan': 500,
      'pokhara': 700,
      'custom': 1000
    };
    
    const adults = parseInt(req.body.numberOfAdults) || 1;
    const children = parseInt(req.body.numberOfChildren) || 0;
    const basePrice = basePrices[req.body.destination] || 1000;
    
    // Children half price
    const totalPrice = (basePrice * adults) + (basePrice * 0.5 * children);

    // Create new booking with all fields
    const booking = new Booking({
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      email: req.body.email,
      phone: req.body.phone,
      destination: req.body.destination,
      tourType: req.body.tourType || '',
      travelDate: req.body.travelDate,
      numberOfAdults: adults,
      numberOfChildren: children,
      specialRequests: req.body.specialRequests || '',
      totalPrice: totalPrice,
      status: 'pending',
      paymentStatus: 'not_applicable',
      createdAt: new Date(),
      updatedAt: new Date()
    });
    
    const newBooking = await booking.save();
    console.log('Booking saved:', newBooking._id); // Debug log
    
    // Send confirmation emails (don't await to not block response)
    sendBookingConfirmation(newBooking).catch(err => {
      console.error('Email sending failed:', err);
      // Log but don't fail the booking
    });
    
    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      booking: newBooking
    });
    
  } catch (err) {
    console.error('Error creating booking:', err);
    
    // Handle validation errors
    if (err.name === 'ValidationError') {
      const errors = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Failed to create booking',
      error: err.message
    });
  }
});

// GET single booking by ID
router.get('/:id', async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }
    
    res.json({
      success: true,
      booking
    });
    
  } catch (err) {
    console.error('Error fetching booking:', err);
    
    // Handle invalid ID format
    if (err.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid booking ID format'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Failed to fetch booking',
      error: err.message
    });
  }
});

// UPDATE booking status
router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'confirmed', 'cancelled', 'completed'];
    
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Must be one of: ${validStatuses.join(', ')}`
      });
    }
    
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status, updatedAt: new Date() },
      { new: true, runValidators: true }
    );
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }
    
    res.json({
      success: true,
      message: `Booking status updated to ${status}`,
      booking
    });
    
  } catch (err) {
    console.error('Error updating booking status:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to update booking status',
      error: err.message
    });
  }
});

// DELETE booking (soft delete or hard delete)
router.delete('/:id', async (req, res) => {
  try {
    const { permanent } = req.query;
    
    if (permanent === 'true') {
      // Permanently delete
      const booking = await Booking.findByIdAndDelete(req.params.id);
      if (!booking) {
        return res.status(404).json({
          success: false,
          message: 'Booking not found'
        });
      }
      res.json({
        success: true,
        message: 'Booking permanently deleted'
      });
    } else {
      // Soft delete - just mark as cancelled
      const booking = await Booking.findByIdAndUpdate(
        req.params.id,
        { status: 'cancelled', updatedAt: new Date() },
        { new: true }
      );
      
      if (!booking) {
        return res.status(404).json({
          success: false,
          message: 'Booking not found'
        });
      }
      
      res.json({
        success: true,
        message: 'Booking cancelled',
        booking
      });
    }
    
  } catch (err) {
    console.error('Error deleting booking:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to delete booking',
      error: err.message
    });
  }
});

// GET booking statistics
router.get('/stats/summary', async (req, res) => {
  try {
    const stats = await Booking.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
          totalRevenue: { $sum: '$totalPrice' }
        }
      },
      {
        $project: {
          status: '$_id',
          count: 1,
          totalRevenue: { $ifNull: ['$totalRevenue', 0] },
          _id: 0
        }
      }
    ]);
    
    const total = await Booking.countDocuments();
    
    // Get counts by payment status
    const paymentStats = await Booking.aggregate([
      {
        $group: {
          _id: '$paymentStatus',
          count: { $sum: 1 }
        }
      }
    ]);
    
    res.json({
      success: true,
      totalBookings: total,
      stats,
      paymentStats
    });
    
  } catch (err) {
    console.error('Error fetching stats:', err);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch statistics',
      error: err.message
    });
  }
});

module.exports = router;