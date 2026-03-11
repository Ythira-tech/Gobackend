const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Safari = require('../models/Safari');
const safarisData = require('../seed/safaris.json');

dotenv.config();

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('✅ Connected to MongoDB');
    
    // Clear existing safaris
    await Safari.deleteMany({});
    console.log('🗑️ Cleared existing safaris');
    
    // Insert new safaris
    await Safari.insertMany(safarisData);
    console.log(`✅ Inserted ${safarisData.length} safaris successfully`);
    
    mongoose.disconnect();
    console.log('👋 Disconnected from MongoDB');
  })
  .catch(err => {
    console.error('❌ Error:', err);
    mongoose.disconnect();
  });