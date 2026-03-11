const express = require('express');
const router = express.Router();
const User = require('../models/User');

router.post('/', async (req, res) => {
  try {
    // Check if user already exists
    const existingUser = await User.findOne({ email: req.body.email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const user = new User(req.body);
    const newUser = await user.save();
    res.status(201).json({ 
      message: 'User created successfully',
      userId: newUser._id 
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;