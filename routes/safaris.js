const express = require('express');
const router = express.Router();
const Safari = require('../models/Safari');

router.get('/', async (req, res) => {
  try {
    const safaris = await Safari.find();
    res.json(safaris);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const safari = await Safari.findById(req.params.id);
    if (!safari) return res.status(404).json({ message: 'Safari not found' });
    res.json(safari);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;