const express = require('express');
const router = express.Router();

// Import route modules
const authRoutes = require('./auth');
const noteRoutes = require('./notes');

// Health check endpoint
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'NotesVault API is running',
    timestamp: new Date().toISOString()
  });
});

// Mount routes
router.use('/auth', authRoutes);
router.use('/notes', noteRoutes);

module.exports = router;
