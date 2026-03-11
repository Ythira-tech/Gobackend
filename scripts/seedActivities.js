const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Activity = require('../models/Activity');
const activitiesData = require('../seed/activities.json');

dotenv.config();

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    
    // Clear existing activities
    await Activity.deleteMany({});
    console.log('Cleared existing activities');
    
    // Insert new activities
    await Activity.insertMany(activitiesData);
    console.log('Inserted 18 activities successfully');
    
    mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  })
  .catch(err => {
    console.error('Error:', err);
    mongoose.disconnect();
  });