// dataLoader.js
const mongoose = require('mongoose');
const SalesData = require('../models/SalesData');
const User = require('../models/User');
const DatasetMeta = require('../models/DatasetMeta');
const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');

const loadData = async () => {
    try {
        // Find the first registered user to assign initial data
        const defaultUser = await User.findOne();
        if (!defaultUser) {
            console.log('No registered users found. Skipping default data load. Data will load when a user is created.');
            return;
        }

        const userId = defaultUser._id;

        // Check if this user already has an uploaded dataset metadata
        const existingMeta = await DatasetMeta.findOne({ userId });
        if (existingMeta) {
            console.log(`User ${defaultUser.username} already has a dataset. Skipping CSV load.`);
            return;
        }

        console.log(`Loading default sales data for user ${defaultUser.username}...`);
        const filePath = path.join(__dirname, '../data/sales_data.csv');
        
        if (!fs.existsSync(filePath)) {
            console.warn(`Default CSV file not found at ${filePath}. Skipping default data load.`);
            return;
        }

        const results = [];
        
        fs.createReadStream(filePath)
            .pipe(csv())
            .on('data', (row) => {
                // Dynamic parsing logic: convert number-looking strings to Floats
                const parsedRow = { userId };
                Object.keys(row).forEach(key => {
                    const val = row[key].trim();
                    if (val === '') {
                        parsedRow[key] = null;
                    } else if (!isNaN(val) && !isNaN(parseFloat(val))) {
                        parsedRow[key] = parseFloat(val);
                    } else {
                        parsedRow[key] = val;
                    }
                });
                results.push(parsedRow);
            })
            .on('end', async () => {
                if (results.length === 0) {
                    console.log('Default CSV was empty. Skipping database insert.');
                    return;
                }

                // Identify columns and types from the first row
                const firstRow = results[0];
                const columns = [];
                Object.keys(firstRow).forEach(key => {
                    if (key === 'userId') return;
                    const type = typeof firstRow[key];
                    columns.push({ name: key, type });
                });

                // Clear any existing records for this user just in case
                await SalesData.deleteMany({ userId });

                // Insert dynamic records
                await SalesData.insertMany(results);

                // Create dataset metadata
                await DatasetMeta.create({
                    userId,
                    fileName: 'sales_data.csv',
                    columns,
                    rowCount: results.length,
                    uploadedAt: new Date()
                });

                console.log(`Successfully loaded ${results.length} default records for user ${defaultUser.username}.`);
            });

    } catch (error) {
        console.error('Error in default dataLoader:', error);
    }
};

module.exports = loadData;