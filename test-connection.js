// test-connection.js
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

console.log('Testing connection with:');
console.log('Full URI:', process.env.MONGODB_URI);

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('✅ SUCCESS! Connected to MongoDB Atlas');
    process.exit(0);
  })
  .catch(err => {
    console.error('❌ FAILED:', err.message);
    process.exit(1);
  });