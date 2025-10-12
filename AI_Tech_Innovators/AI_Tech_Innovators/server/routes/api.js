// api.js - FINAL for Multi-Tenancy and Conversation History

const express = require('express');
const router = express.Router();
const { GoogleGenAI } = require('@google/genai');
const mongoose = require('mongoose'); // Need mongoose for ObjectId filtering
const SalesData = require('../models/SalesData');

// --- MULTI-TENANCY IMPORTS ---
const protect = require('../utils/authMiddleware'); // Middleware to check JWT
const multer = require('multer');
const csv = require('csv-parser');
const fs = require('fs');

// Set up Multer for file storage
const upload = multer({ dest: 'uploads/' }); 

// Initialize Gemini
const ai = new GoogleGenAI(process.env.GEMINI_API_KEY);
const model = "gemini-2.5-flash";

// --- SYSTEM INSTRUCTIONS (PROMPT ENGINEERING CORE) ---
const systemInstruction = `
You are an expert Business Intelligence (BI) Chatbot for the company 'HGRD'.
Your role is to analyze sales data from a MongoDB collection named 'salesdata'.
The available fields for data analysis are: Month (string), Product (string), Region (string), SalesAmount (number), UnitsSold (number).

RULES:
1. **Analyze User Query:** Determine if the user is asking for:
    a) **DATA RETRIEVAL/CHART:** A specific data cut or visualization (e.g., "sales by region").
    b) **INSIGHT/ACTION:** A strategic or general question (e.g., "why are sales low?" or "give me an actionable recommendation").
2. **For DATA RETRIEVAL/CHART (Rule 1a):**
    - You MUST output a JSON object ONLY.
    - Do NOT include markdown fences (like \`\`\`json) or any extra text outside the JSON structure.
    - The JSON MUST have a 'chart_data' key.
    - The 'chart_data' value is an object with:
        - 'type': The required aggregation field (MUST be 'Region', 'Product', or 'Month').
        - 'metric': The metric to sum up (MUST be 'SalesAmount' or 'UnitsSold').
        - 'title': A professional suggested title for the chart.
    - EXAMPLE JSON for "show sales by region": 
      {"chart_data": {"type": "Region", "metric": "SalesAmount", "title": "Total Sales Amount by Region Performance"}}
3. **For INSIGHT/ACTION (Rule 1b) OR General Chat:**
    - You MUST output only a TEXT response.
    - Do NOT output JSON.
    - If providing an actionable insight, structure it clearly: Observation + Recommended Business Action (Ask & You Shall Know). Example: "Observation: North region sales declined 5% last month. Action: Launch a targeted phone product promotion in the North region immediately."
4. **General:** Be professional, confident, and concise. Only use the fields from the schema provided.
`;

// @route POST /api/chat - PROTECTED ROUTE
router.post('/chat', protect, async (req, res) => {
    const userQuery = req.body.query;
    const history = req.body.history || []; // <--- ACCEPT HISTORY HERE
    const userId = req.userId; 

    if (!userQuery) {
        return res.status(400).json({ error: "Query is required" });
    }

    try {
        // --- CRITICAL FIX: Initialize chat with the full history ---
        const chat = ai.chats.create({ 
            model,
            history: history, // <-- PASS CONVERSATION HISTORY TO GEMINI
            config: {
                systemInstruction: systemInstruction,
            }
        });

        const result = await chat.sendMessage({ message: userQuery });
        let responseText = result.text.trim(); 

        // 1. Attempt to parse as JSON for Chart Request
        try {
            const cleanedText = responseText.replace(/```json\n?|```/g, '').trim(); 
            const jsonResponse = JSON.parse(cleanedText); 
            
            if (jsonResponse.chart_data) {
                const { type, metric } = jsonResponse.chart_data;

                // MongoDB Aggregation (Filter by userId for data isolation)
                const pipeline = [
                    // CRITICAL FILTER: Only analyze data belonging to the current user
                    { $match: { userId: new mongoose.Types.ObjectId(userId) } }, 
                    { $group: { _id: `$${type}`, total: { $sum: `$${metric}` } } },
                    { $sort: { total: -1 } }
                ];
                
                const data = await SalesData.aggregate(pipeline); 
                
                if (data.length === 0) {
                     return res.json({ type: 'text', message: "**Data Not Found:** Please upload your custom sales data via the Upload page to analyze it." });
                }

                const naturalMessage = `**Certainly!** I've analyzed the data. Below is the visualization for **${jsonResponse.chart_data.title}**.`;

                return res.json({ 
                    type: 'chart',
                    chartData: jsonResponse.chart_data,
                    data: data.map(item => ({ label: item._id, value: item.total })),
                    message: naturalMessage 
                });
            }
        } catch (e) {
            // If JSON parsing fails, the original responseText is used for the text/insight response below.
        }

        // 2. Default to Text Response (Insight or General)
        return res.json({ 
            type: 'text',
            message: responseText
        });

    } catch (error) {
        console.error('Gemini API Error:', error);
        res.status(500).json({ error: "Failed to process chat query." });
    }
});


// @route POST /api/upload-data - PROTECTED ROUTE
router.post('/upload-data', protect, upload.single('file'), async (req, res) => { // <--- PROTECT MIDDLEWARE ADDED
    if (!req.file) {
        return res.status(400).json({ success: false, message: 'No file uploaded.' });
    }

    const filePath = req.file.path;
    const userId = req.userId; 
    const results = [];

    try {
        // 1. Process the CSV file
        await new Promise((resolve, reject) => {
            fs.createReadStream(filePath)
                .pipe(csv())
                .on('data', (data) => {
                    // Type conversion and ADDING userId to each record
                    data.SalesAmount = parseFloat(data.SalesAmount);
                    data.UnitsSold = parseInt(data.UnitsSold, 10);
                    data.userId = userId; // <--- CRITICAL: Tag data with userId
                    results.push(data);
                })
                .on('end', resolve)
                .on('error', reject);
        });

        // 2. Clear ONLY the user's existing data (NOT the whole collection)
        await SalesData.deleteMany({ userId: userId });
        console.log(`Old database data cleared for user ${userId}.`);

        // 3. Insert new data
        await SalesData.insertMany(results);
        console.log(`Successfully loaded ${results.length} new records for user ${userId}.`);

        // 4. Clean up uploaded file
        fs.unlinkSync(filePath);

        res.json({ 
            success: true, 
            message: `Successfully updated data source with ${results.length} records. Chatbot is ready!` 
        });

    } catch (error) {
        console.error('Data upload and processing error:', error);
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath); 
        }
        res.status(500).json({ success: false, message: 'Error processing file: ' + error.message });
    }
});


module.exports = router;