# ⚙️ HGRD BI — Backend REST API Gateway

[![Express.js](https://img.shields.io/badge/Express.js-5.1-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Google Gemini](https://img.shields.io/badge/Gemini_AI-2.5_Flash-4285F4?style=for-the-badge&logo=google-gemini&logoColor=white)](https://deepmind.google/technologies/gemini/)

This package contains the **Backend REST API Gateway** for HGRD BI. It orchestrates user authentication, dynamic CSV/Excel dataset processing, database storage isolation, and LLM-driven prompt compilation using **Google Gemini 2.5 Flash**.

---

## ⚙️ Core Architecture & Flow

The server acts as a middleware orchestrator connecting client visualization actions with database schemas and the Gemini AI engine:

1.  **Ingestion Engine**: Multer takes file buffers; CSV-Parser or XLSX reads rows; values are parsed into `number` or `string` dynamically.
2.  **AI Orchestrator**: User queries are matched with metadata models, creating a context injection prompt for the Gemini AI.
3.  **Aggregation Engine**: Gemini resolves the user's charting intent and responds with standard query structures. The backend compiles this into native **MongoDB Aggregations** to fetch aggregated coordinates securely and fast.

---

## 📁 Database Schema Specifications

The database layout is managed via **Mongoose (MongoDB Atlas)**:

### 1. User Schema (`models/User.js`)
*   Manages account profiles. Password values are automatically hashed using **Bcrypt (10 salt rounds)** before saving.
*   Contains helper verification routines (`comparePassword`).

### 2. Dataset Metadata Schema (`models/DatasetMeta.js`)
*   Tracks configuration states of active spreadsheets per user.
*   *Structure:*
    ```javascript
    {
      userId: { type: ObjectId, ref: 'User', unique: true },
      fileName: { type: String, required: true },
      columns: [{
        name: { type: String },
        type: { type: String } // 'string' | 'number'
      }],
      rowCount: { type: Number },
      uploadedAt: { type: Date }
    }
    ```

### 3. Universal Ingest Schema (`models/SalesData.js`)
*   Configured with `{ strict: false }`. This permits records of **arbitrary layouts** (e.g., custom headers, column sizes) to be successfully saved under an associated `userId`.

---

## 🛰️ REST API Endpoints Reference

### 🔐 Authentication Router (`/auth`)

| Method | Endpoint | Access | Body Parameters | Description |
| :---: | :--- | :---: | :--- | :--- |
| **POST** | `/auth/signup` | Public | `username`, `email`, `password` | Registers user profile and returns a JWT token. Triggers seed load if first database user. |
| **POST** | `/auth/signin` | Public | `email`, `password` | Validates credentials and returns authorization signature & JWT. |

### 📊 BI Operations Router (`/api`) - *Requires Header: `Authorization: Bearer <JWT_Token>`*

| Method | Endpoint | Description |
| :---: | :--- | :--- |
| **GET** | `/api/dataset-info` | Returns file details, rows count, and column schemas for the active dataset. |
| **POST** | `/api/upload-data` | Processes uploaded file (CSV/Excel). Overwrites previous dataset records and updates metadata. |
| **POST** | `/api/chat` | Receives client queries and returns formatted text responses or aggregation coordinates for charts. |

---

## 🛠️ Gemini Integration & Fallback Aggregator

The prompt template injected into Gemini dynamically informs the model of the active sheet structure:

```text
The user is viewing a dataset named "{fileName}" with {rowCount} records.
Here is the schema of the dataset (columns and inferred types):
- Column A (type: string)
- Column B (type: number)
...
```

### Quota-Limit Fallback (Gemini API 429)
In the event that the Gemini free tier API exceeds its usage quota:
1.  The route intercepts the error message.
2.  A local lexical scanner scans the user query for matching column names.
3.  If a `string` dimension and `number` metric are found, the server executes a local MongoDB aggregation query.
4.  The server returns the resulting chart dataset with a notification badge detailing the API exhaustion.

---

## 🚀 Local Run Procedures

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Configure Environment Variables
Create a file named `.env` in the server root folder:
```env
PORT=3001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_signing_secret
GEMINI_API_KEY=your_gemini_api_key
FRONTEND_URL=http://localhost:5173
```

### Step 3: Run Server

*   **Development mode** (reboots automatically on changes using nodemon):
    ```bash
    npm run dev
    ```
*   **Production run**:
    ```bash
    npm start
    ```
