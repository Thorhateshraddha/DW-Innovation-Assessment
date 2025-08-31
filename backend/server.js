 const express = require('express'); 
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Environment variable
dotenv.config();

// Database connection
connectDB();

const app = express();

// Middleware - Fixed CORS configuration
app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:5174'], // Allow both ports
    credentials: true
}));
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/test', require('./routes/test'));

// Route testing
app.get('/', (req, res) => {
    res.json({ message: 'MERN Api is running' });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        message: 'Server is running and accepting requests',
        timestamp: new Date().toISOString()
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Allowed origins: http://localhost:5173, http://localhost:5174`);
});