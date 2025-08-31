 const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Generate JWT Token
const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
};

// Register user
exports.signup = async (req, res) => {
  try {
    console.log('Signup request received:', req.body);
    
    const { name, email, password, role = 'user', passwordConfirm } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({ 
        status: 'fail',
        message: 'Please provide name, email, and password' 
      });
    }

    // Check if passwords match (if passwordConfirm is provided)
    if (passwordConfirm && password !== passwordConfirm) {
      return res.status(400).json({ 
        status: 'fail',
        message: 'Passwords do not match' 
      });
    }

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ 
        status: 'fail',
        message: 'User already exists with this email' 
      });
    }

    // Create new user
    const newUser = new User({ name, email, password, role });
    await newUser.save();

    // Generate token
    const token = signToken(newUser._id);

    // Remove password from output
    const userResponse = {
      id: newUser._id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      createdAt: newUser.createdAt
    };

    res.status(201).json({ 
      status: 'success',
      message: 'User registered successfully',
      token,
      user: userResponse
    });

  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ 
      status: 'error',
      message: 'Internal server error: ' + error.message 
    });
  }
};

// Login user
exports.login = async (req, res) => {
  try {
    console.log('Login request received:', req.body);
    
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        status: 'fail',
        message: 'Please provide email and password'
      });
    }

    // Find user and check password
    const user = await User.findOne({ email }).select('+password');
    
    if (!user) {
      return res.status(401).json({
        status: 'fail',
        message: 'No user found with this email'
      });
    }

    // Check password
    const isPasswordCorrect = await user.correctPassword(password);
    if (!isPasswordCorrect) {
      return res.status(401).json({
        status: 'fail',
        message: 'Incorrect password'
      });
    }

    // Generate token
    const token = signToken(user._id);

    // Remove password from response
    const userResponse = {
      id: user._id,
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
    console.error('Login error:', error);
    res.status(500).json({ 
      status: 'error',
      message: 'Internal server error: ' + error.message 
    });
  }
};