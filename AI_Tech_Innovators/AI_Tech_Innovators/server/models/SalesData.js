// SalesData.js
const mongoose = require('mongoose');

const salesSchema = new mongoose.Schema({
    userId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    },
    Month: { type: String, required: true },
    Product: { type: String, required: true },
    Region: { type: String, required: true },
    SalesAmount: { type: Number, required: true },
    UnitsSold: { type: Number, required: true },
});

module.exports = mongoose.model('SalesData', salesSchema);