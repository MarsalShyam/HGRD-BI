# HGRD BI — Enterprise AI Business Intelligence SaaS

HGRD BI is a production-grade SaaS application designed to transform raw business data in CSV format into rich interactive visualizations and actionable strategic insights using Google Gemini AI.

## Project Structure

This project is decoupled into independent frontend and backend packages:

- `client/`: A modern React SPA built with Vite, Tailwind CSS, Framer Motion, and Chart.js.
- `server/`: An Express.js REST API with MongoDB (Mongoose) and Google GenAI.

## Getting Started

### 1. Backend Setup

1. Navigate to the server folder:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables in `server/.env`:
   ```env
   PORT=3001
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_signing_secret
   GEMINI_API_KEY=your_gemini_api_key
   FRONTEND_URL=http://localhost:5173
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

### 2. Frontend Setup

1. Navigate to the client folder:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure client environment in `client/.env`:
   ```env
   VITE_API_URL=http://localhost:3001
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## Features

- **Universal CSV Parser**: Upload any business dataset without being constrained by fixed schemas. Column detection, type inference, and custom queries work out-of-the-box.
- **Dynamic AI Context**: Gemini is dynamically aware of the uploaded schema, allowing it to perform custom mathematical aggregations, trend analysis, and action recommendations.
- **Premium Dark UI**: Gorgeous glassmorphism theme, smooth micro-animations, and interactive responsive dashboards.
