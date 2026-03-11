// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path'); // ✅ For serving static files

// Load environment variables
dotenv.config();

// DEBUG: Check if .env is loading
console.log('=== ENVIRONMENT VARIABLES ===');
console.log('PORT:', process.env.PORT);
console.log('MONGODB_URI exists:', !!process.env.MONGODB_URI);
console.log('MONGODB_URI first 20 chars:', process.env.MONGODB_URI ? process.env.MONGODB_URI.substring(0, 20) + '...' : 'Not found');
console.log('JWT_SECRET exists:', !!process.env.JWT_SECRET);
console.log('=============================');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ Serve static files from the 'public' directory
app.use('/images', express.static(path.join(__dirname, 'public/images')));

// ✅ FIXED: Database connection with SSL options
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/adventurego', {
  tls: true,
  tlsAllowInvalidCertificates: true,
  serverSelectionTimeoutMS: 5000,
  autoSelectFamily: false // This helps with Node.js v22+ SSL issues
})
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => {
    console.error('❌ MongoDB connection error:');
    console.error(err);
  });

// ✅ All routes (removed duplicate safaris route)
app.use('/api/activities', require('./routes/activities'));
app.use('/api/events', require('./routes/events'));
app.use('/api/safaris', require('./routes/safaris'));
app.use('/api/products', require('./routes/products'));
app.use('/api/blog', require('./routes/blog'));
app.use('/api/guides', require('./routes/guides'));
app.use('/api/bookings', require('./routes/bookings'));
app.use('/api/contact', require('./routes/contact'));
app.use('/api/register', require('./routes/register'));
app.use('/api/safari-requests', require('./routes/safariRequests'));
app.use('/api/paystack', require('./routes/paystackWebhook'));

// Basic route for testing
app.get('/', (req, res) => {
  res.json({ 
    message: 'Welcome to AdventureGo Backend API',
    endpoints: {
      activities: '/api/activities',
      events: '/api/events',
      safaris: '/api/safaris',
      products: '/api/products',
      blog: '/api/blog',
      guides: '/api/guides',
      bookings: '/api/bookings',
      contact: '/api/contact',
      register: '/api/register',
      'safari-requests': '/api/safari-requests',
      images: '/images/ (serves static files)'
    }
  });
});

// ✅ 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    message: 'Route not found',
    requestedUrl: req.originalUrl
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📁 Static files being served from: ${path.join(__dirname, 'public/images')}`);
  console.log(`📝 Available endpoints:`);
  console.log(`   - GET  /api/activities`);
  console.log(`   - GET  /api/events`);
  console.log(`   - GET  /api/safaris`);
  console.log(`   - GET  /api/products`);
  console.log(`   - GET  /api/blog`);
  console.log(`   - GET  /api/guides`);
  console.log(`   - POST /api/bookings`);
  console.log(`   - POST /api/contact`);
  console.log(`   - POST /api/register`);
  console.log(`   - POST /api/safari-requests`);
  console.log(`   - GET  /images/ (static files)`);
});