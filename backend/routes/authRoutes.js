// routes/authRoutes.js
const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

// Generate JWT Token
const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
};

// Register user
// routes/authRoutes.js - Register user endpoint
router.post("/signup", async (req, res) => {
  try {
    console.log('Signup request received:', req.body); // ADD THIS LINE
    
    const { name, email, password, role } = req.body;

    // Validation - Check if all required fields are present
    if (!name || !email || !password) {
      console.log('Missing required fields:', { name, email, password }); // ADD THIS
      return res.status(400).json({ 
        status: 'fail',
        message: 'Please provide name, email, and password' 
      });
    }

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log('User already exists:', email); // ADD THIS
      return res.status(400).json({ 
        status: 'fail',
        message: 'User already exists with this email' 
      });
    }

    const newUser = new User({ name, email, password, role });
    await newUser.save();

    // Generate token
    const token = signToken(newUser._id);

    // Create user response without password
    const userResponse = {
      _id: newUser._id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      createdAt: newUser.createdAt
    };

    console.log('Signup successful:', userResponse.email); // ADD THIS
    
    res.status(201).json({ 
      status: 'success',
      message: "User registered successfully",
      token,
      user: userResponse
    });
  } catch (error) {
    console.error('Signup error:', error.message); // ADD THIS
    res.status(500).json({ 
      status: 'error',
      message: error.message 
    });
  }
});

// Login user
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1) Check if email and password exist
    if (!email || !password) {
      return res.status(400).json({
        status: 'fail',
        message: 'Please provide email and password'
      });
    }

    // 2) Check if user exists && password is correct
    const user = await User.findOne({ email }).select('+password');
    
    if (!user || !(await user.correctPassword(password))) {
      return res.status(401).json({
        status: 'fail',
        message: 'Incorrect email or password'
      });
    }

    // 3) Generate token
    const token = signToken(user._id);

    // 4) Create user response without password
    const userResponse = {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt
    };

    res.status(200).json({
      status: 'success',
      message: 'Logged in successfully',
      token,
      user: userResponse
    });
  } catch (error) {
    res.status(500).json({ 
      status: 'error',
      message: error.message 
    });
  }
});

// Verify token endpoint
router.get('/verify', async (req, res) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({
        status: 'fail',
        message: 'No token provided'
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Find user
    const user = await User.findById(decoded.id).select('-password');
    if (!user) {
      return res.status(401).json({
        status: 'fail',
        message: 'User not found'
      });
    }

    res.status(200).json({
      status: 'success',
      user
    });
  } catch (error) {
    res.status(401).json({
      status: 'fail',
      message: 'Invalid token'
    });
  }
});

module.exports = router;