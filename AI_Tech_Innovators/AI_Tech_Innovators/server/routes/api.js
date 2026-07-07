// api.js - Universal Multi-Tenant BI Chatbot Routes
const express = require('express');
const router = express.Router();
const { GoogleGenAI } = require('@google/genai');
const mongoose = require('mongoose');
const SalesData = require('../models/SalesData');
const DatasetMeta = require('../models/DatasetMeta');

// --- MULTI-TENANCY IMPORTS ---
const protect = require('../utils/authMiddleware');
const multer = require('multer');
const csv = require('csv-parser');
const fs = require('fs');

// Set up Multer for file storage
const upload = multer({ dest: 'uploads/' });

// Initialize Gemini
const ai = new GoogleGenAI(process.env.GEMINI_API_KEY);
const model = "gemini-2.5-flash";

// @route GET /api/dataset-info - PROTECTED ROUTE
router.get('/dataset-info', protect, async (req, res) => {
    try {
        const meta = await DatasetMeta.findOne({ userId: req.userId });
        if (!meta) {
            return res.json({ hasDataset: false });
        }
        res.json({ hasDataset: true, meta });
    } catch (error) {
        console.error("Error fetching dataset metadata:", error);
        res.status(500).json({ error: "Failed to fetch dataset metadata" });
    }
});

// @route POST /api/chat - PROTECTED ROUTE
router.post('/chat', protect, async (req, res) => {
    const userQuery = req.body.query;
    const history = req.body.history || [];
    const userId = req.userId;

    if (!userQuery) {
        return res.status(400).json({ error: "Query is required" });
    }

    try {
        // Fetch current user's dataset metadata to construct the system prompt
        const meta = await DatasetMeta.findOne({ userId });
        if (!meta) {
            return res.json({ 
                type: 'text', 
                message: "No dataset found. Please upload a CSV file in the **Upload** page to start analyzing your data." 
            });
        }

        // Dynamically build the column description list for the AI system instruction
        const columnDesc = meta.columns.map(col => `- **${col.name}** (type: ${col.type})`).join('\n');

        // Extract dimension (string) columns and metric (number) columns
        const dimensionCols = meta.columns.filter(c => c.type === 'string').map(c => c.name);
        const metricCols = meta.columns.filter(c => c.type === 'number').map(c => c.name);

        const systemInstruction = `
You are HGRD BI, an expert AI Business Intelligence and Data Analyst chatbot.
The user has uploaded a custom dataset named "${meta.fileName}" with ${meta.rowCount} records.

Here is the schema of the dataset (columns and inferred types):
${columnDesc}

RULES:
1. **Analyze User Query:** Determine if the user is asking for:
    a) **DATA RETRIEVAL/CHART:** A visualization or aggregated query (e.g., "show sales by region", "compare count by product", "average salary by department").
    b) **INSIGHT/ACTION:** A strategic or general question (e.g., "give me an actionable recommendation", "why are sales down?", "explain the data structure").
2. **For DATA RETRIEVAL/CHART (Rule 1a):**
    - You MUST output a JSON object ONLY.
    - Do NOT include markdown fences (like \`\`\`json) or any extra text outside the JSON structure.
    - The JSON MUST have a 'chart_data' key.
    - The 'chart_data' value is an object with:
        - 'type': The column to group/aggregate by. This MUST be one of the string columns: [${dimensionCols.map(c => `"${c}"`).join(', ')}].
        - 'metric': The numeric column to sum up. This MUST be one of the numeric columns: [${metricCols.map(c => `"${c}"`).join(', ')}].
        - 'title': A professional suggested title for the chart.
    - EXAMPLE JSON: 
      {"chart_data": {"type": "${dimensionCols[0] || 'Region'}", "metric": "${metricCols[0] || 'SalesAmount'}", "title": "Performance Analysis"}}
3. **For INSIGHT/ACTION (Rule 1b) OR General Chat:**
    - You MUST output only a TEXT response formatted with rich Markdown.
    - Do NOT output JSON.
    - Be analytical, structured, and strategic. Use clear headers, bullet points, or bold text. Format observations and recommendations clearly.
    - Reference specific columns and relationships from the provided schema.
`;

        const chat = ai.chats.create({ 
            model,
            history: history,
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
                    { $match: { userId: new mongoose.Types.ObjectId(userId) } }, 
                    { $group: { _id: `$${type}`, total: { $sum: `$${metric}` } } },
                    { $sort: { total: -1 } }
                ];
                
                const data = await SalesData.aggregate(pipeline); 
                
                if (data.length === 0) {
                     return res.json({ 
                         type: 'text', 
                         message: `**No data found:** I could not find any records to aggregate by **${type}** and **${metric}**. Make sure your dataset contains populated rows.` 
                     });
                }

                // Map data to chart labels and values
                const chartPayload = data.map(item => ({ 
                    label: item._id === null || item._id === undefined ? 'Unknown' : String(item._id), 
                    value: item.total 
                }));

                const naturalMessage = `I've analyzed the data for you. Here is the visualization of **${jsonResponse.chart_data.title}** aggregating **${metric}** by **${type}**.`;

                return res.json({ 
                    type: 'chart',
                    chartData: jsonResponse.chart_data,
                    data: chartPayload,
                    message: naturalMessage 
                });
            }
        } catch (e) {
            // JSON parsing failed or wasn't a chart request; fall through to markdown text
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
router.post('/upload-data', protect, upload.single('file'), async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ success: false, message: 'No file uploaded.' });
    }

    const filePath = req.file.path;
    const userId = req.userId; 
    const results = [];
    const colTypes = {}; // Keep track of types per column name

    try {
        // 1. Process the CSV file dynamically
        await new Promise((resolve, reject) => {
            fs.createReadStream(filePath)
                .pipe(csv())
                .on('data', (row) => {
                    const parsedRow = { userId };
                    Object.keys(row).forEach(key => {
                        const cleanKey = key.trim();
                        const val = row[key].trim();
                        
                        if (val === '') {
                            parsedRow[cleanKey] = null;
                        } else if (!isNaN(val) && !isNaN(parseFloat(val))) {
                            parsedRow[cleanKey] = parseFloat(val);
                            if (!colTypes[cleanKey]) colTypes[cleanKey] = new Set();
                            colTypes[cleanKey].add('number');
                        } else {
                            parsedRow[cleanKey] = val;
                            if (!colTypes[cleanKey]) colTypes[cleanKey] = new Set();
                            colTypes[cleanKey].add('string');
                        }
                    });
                    results.push(parsedRow);
                })
                .on('end', resolve)
                .on('error', reject);
        });

        if (results.length === 0) {
            throw new Error("The uploaded CSV file is empty.");
        }

        // 2. Determine column definitions based on inferred types
        const columns = Object.keys(colTypes).map(name => {
            const types = colTypes[name];
            const finalType = types.has('string') ? 'string' : 'number';
            return { name, type: finalType };
        });

        // 3. Clear existing user data from SalesData and update metadata
        await SalesData.deleteMany({ userId: userId });
        await DatasetMeta.deleteOne({ userId: userId });

        // 4. Insert new records and metadata
        await SalesData.insertMany(results);
        await DatasetMeta.create({
            userId: userId,
            fileName: req.file.originalname,
            columns: columns,
            rowCount: results.length,
            uploadedAt: new Date()
        });

        // 5. Clean up uploaded file
        fs.unlinkSync(filePath);

        res.json({ 
            success: true, 
            message: `Successfully loaded ${results.length} rows with ${columns.length} columns from "${req.file.originalname}".`
        });

    } catch (error) {
        console.error('Data upload and processing error:', error);
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath); 
        }
        res.status(500).json({ success: false, message: 'Error processing CSV file: ' + error.message });
    }
});

module.exports = router;