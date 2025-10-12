// dataLoader.js
const mongoose = require('mongoose');
const SalesData = require('../models/SalesData');
const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');

const loadData = async () => {
    try {
        const count = await SalesData.countDocuments();
        if (count > 0) {
            console.log('Database already contains data. Skipping CSV load.');
            return;
        }

        console.log('Database is empty. Loading data from CSV...');
        const filePath = path.join(__dirname, '../../data/sales_data.csv');
        const results = [];

        fs.createReadStream(filePath)
            .pipe(csv())
            .on('data', (data) => {
                // Type conversion
                data.SalesAmount = parseFloat(data.SalesAmount);
                data.UnitsSold = parseInt(data.UnitsSold, 10);
                results.push(data);
            })
            .on('end', async () => {
                await SalesData.insertMany(results);
                console.log(`Successfully loaded ${results.length} records into MongoDB.`);
            });

    } catch (error) {
        console.error('Error loading data:', error);
    }
};

module.exports = loadData;