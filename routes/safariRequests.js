const express = require('express');
const router = express.Router();
const SafariRequest = require('../models/SafariRequest');

router.post('/', async (req, res) => {
  try {
    const request = new SafariRequest(req.body);
    const newRequest = await request.save();
    res.status(201).json({ 
      message: 'Request submitted successfully',
      requestId: newRequest._id 
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;