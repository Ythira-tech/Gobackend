const crypto = require('crypto');
const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');

router.post('/webhook', express.json({ type: 'application/json' }), (req, res) => {
  // Verify signature [citation:5]
  const hash = crypto
    .createHmac('sha512', process.env.PAYSTACK_SECRET_KEY)
    .update(JSON.stringify(req.body))
    .digest('hex');
    
  if (hash !== req.headers['x-paystack-signature']) {
    return res.status(401).send('Unauthorized');
  }
  
  const event = req.body;
  
  // Handle successful payment
  if (event.event === 'charge.success') {
    const { reference, metadata } = event.data;
    
    // Find booking by metadata and update
    Booking.findOneAndUpdate(
      { 
        firstName: metadata.firstName,
        email: event.data.customer.email,
        paymentStatus: 'pending'
      },
      { 
        paymentStatus: 'paid',
        paystackReference: reference,
        status: 'confirmed'
      },
      { new: true }
    ).then(booking => {
      if (booking) {
        // Send confirmation email
        console.log('Booking confirmed:', booking._id);
      }
    });
  }
  
  res.sendStatus(200);
});

module.exports = router;