// index.js - FINAL
const path = require('path'); 
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') }); 

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
// --- REQUIRED IMPORTS ---
const authRoutes = require('./routes/auth'); 
const apiRoutes = require('./routes/api');   
const loadData = require('./utils/dataLoader');
const User = require('./models/User'); 
const SalesData = require('./models/SalesData'); 

const app = express();
const PORT = process.env.PORT || 3001;
const MONGO_URI = process.env.MONGO_URI;

// Middleware
app.use(cors({ origin: 'http://localhost:5173' })); 
app.use(express.json()); 

// MongoDB Connection
mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('Connected to MongoDB.');
        
        loadData(); 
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