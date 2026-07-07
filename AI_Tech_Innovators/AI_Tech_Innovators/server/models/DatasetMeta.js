// DatasetMeta.js
const mongoose = require('mongoose');

const datasetMetaSchema = new mongoose.Schema({
    userId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true,
        unique: true // One active dataset meta per user
    },
    fileName: { type: String, required: true },
    columns: [{
        name: { type: String, required: true },
        type: { type: String, required: true } // 'string', 'number', 'date'
    }],
    rowCount: { type: Number, required: true },
    uploadedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('DatasetMeta', datasetMetaSchema);
