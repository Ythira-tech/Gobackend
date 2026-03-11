const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Event = require('../models/Event');
const eventsData = require('../seed/events.json');

dotenv.config();

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    
    // Clear existing events
    await Event.deleteMany({});
    console.log('Cleared existing events');
    
    // Insert new events
    await Event.insertMany(eventsData);
    console.log(`Inserted ${eventsData.length} events successfully`);
    
    mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  })
  .catch(err => {
    console.error('Error:', err);
    mongoose.disconnect();
  });