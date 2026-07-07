// index.js
require('dotenv').config(); // Load .env from server directory

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// --- REQUIRED IMPORTS ---
const authRoutes = require('./routes/auth'); 
const apiRoutes = require('./routes/api');   
const loadData = require('./utils/dataLoader');

const app = express();
const PORT = process.env.PORT || 3001;
const MONGO_URI = process.env.MONGO_URI;
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

// Middleware
app.use(cors({ origin: FRONTEND_URL })); 
app.use(express.json()); 

// MongoDB Connection
mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('Connected to MongoDB.');
        loadData(); // Will load default CSV for first user if present
    })
    .catch(err => {
        console.error('MongoDB connection error:', err);
    });

// --- ROUTE SETUP ---
app.use('/auth', authRoutes); // Public routes (Sign-up/Sign-in)
app.use('/api', apiRoutes);  // Protected API routes

// Simple health check route
app.get('/', (req, res) => {
    res.send('HGRD BI Chatbot Server is running.');
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});