// SalesData.js - Dynamic Schema for Multi-Tenant Universal Datasets
const mongoose = require('mongoose');

const salesSchema = new mongoose.Schema({
    userId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true,
        index: true
    }
}, { strict: false }); // strict: false allows arbitrary key-value pairs representing columns

module.exports = mongoose.model('SalesData', salesSchema);