const express = require('express');
const { sendWelcomeEmail } = require('../utils/simpleEmail');

const router = express.Router();

// Test endpoint
router.get('/test', (req, res) => {
  res.json({ message: 'API is working!' });
});

// Test email
router.get('/test-email', async (req, res) => {
  try {
    console.log('Testing email...');
    const result = await sendWelcomeEmail('test@example.com', 'Test User');
    res.json({ 
      success: true, 
      message: 'Email test completed - check console for results' 
    });
  } catch (error) {
    res.json({ 
      success: false, 
      message: 'Email test failed: ' + error.message 
    });
  }
});

module.exports = router;