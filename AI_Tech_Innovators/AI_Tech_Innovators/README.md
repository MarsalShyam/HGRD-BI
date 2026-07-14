# 📊 HGRD BI — Enterprise AI Business Intelligence SaaS

[![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Express.js](https://img.shields.io/badge/Express.js-5.1-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Google Gemini](https://img.shields.io/badge/Gemini_AI-2.5_Flash-4285F4?style=for-the-badge&logo=google-gemini&logoColor=white)](https://deepmind.google/technologies/gemini/)

**HGRD BI** is a production-grade, multi-tenant Software-as-a-Service (SaaS) platform designed to revolutionize how enterprises analyze business data. By integrating a dynamic CSV/Excel parsing engine with **Google Gemini 2.5 Flash**, HGRD BI transforms flat, unstructured datasets into interactive visual dashboards and rich, context-aware strategic business insights.

---

## 🚀 Live Demo & Visuals

---

## 📸 Screenshots

<div align="center">

### 🌐 Web Application Preview

| 🏠 Landing Page | 📊 Analytics Dashboard |
|:---:|:---:|
| ![Landing Page](./client/public/hero.png) | ![Dashboard](./client/public/dashboard.png) |

| 📈 Interactive Charts | 📤 Dataset Upload |
|:---:|:---:|
| ![Graph Dashboard](./client/public/dashboard2.png) | ![Upload Dataset](./client/public/uploadData.png) |

---

### 📑 Reports & Insights

| 📋 Report Overview | 📥 Report Export |
|:---:|:---:|
| ![Report Page](./client/public/report.png) | ![Report Download](./client/public/report-download.png) |

---

### 🤖 AI & User Settings

| 💬 AI Chatbot Assistant | ⚙️ Account Settings |
|:---:|:---:|
| ![AI Chatbot](./client/public/chatpage.png) | ![Account Settings](./client/public/account-setting.png) |

</div>

---

*   **Production Deployment URL:** `https://hgrd-bi.vercel.app` 
*   **API Gateway URL:** `https://hgrd-bi.onrender.com` 

---

## 🔥 Key Platform Capabilities

### 1. 📂 Universal CSV & Excel Ingestion
Unlike traditional BI tools that demand fixed schema formats, HGRD BI operates on a **Universal Schema Inferrer**. 
*   Upload any business dataset (`.csv`, `.xlsx`, `.xls`).
*   **Automatic Type Inference**: The system dynamically scans rows, determines column types (`string` vs `number`), and registers the schema instantly.
*   **Strict Isolation**: Multi-tenant architecture guarantees your uploaded data and metadata are isolated to your secure `userId`.

### 2. 🤖 Context-Aware AI Chatbot (Gemini 2.5 Flash)
*   On every query, the backend retrieves the user's active dataset schema and injects it into the Gemini AI system instructions.
*   **Hybrid AI Outputs**:
    *   **Data Visualization**: If the user asks for charts (e.g., *"show sales amount by product"*), Gemini generates a structured JSON payload which is compiled on-the-fly to execute high-performance **MongoDB aggregation pipelines** and render custom Chart.js visual graphics.
    *   **Strategic Insights**: If the user asks analytical questions (e.g., *"give me 3 recommendations to improve our margins"*), Gemini outputs detailed Markdown reports, identifying trends and outlining strategic steps.
*   **Robust Fallbacks**: Built-in quota-limit protection triggers an automated local rule-based aggregator if the Gemini API rate limit is exceeded.

### 3. 📊 Premium Glassmorphism UI
*   Designed using a stunning, futuristic dark-mode theme featuring floating glow-orbs (`glow-orb`), glass container panels (`glass-panel`), and modern typography (Outfit/Inter).
*   Responsive sidebars featuring active **Dataset Metadata Info** (row counts, file sizes, column schemas) and **Dynamic Suggested Queries** updated based on your dataset columns.

---

## 🛠️ Architecture & Flow Overview

```mermaid
graph TD
    User([User Client]) -->|1. Uploads Custom CSV/Excel| UploadController[routes/api.js: /api/upload-data]
    UploadController -->|2. Inferred Columns & Types| MetaDb[(DatasetMeta Schema)]
    UploadController -->|3. Dynamic Ingestion| SalesDb[(SalesData Schema)]
    
    User -->|4. Request AI Analytics / Ask Questions| ChatController[routes/api.js: /api/chat]
    MetaDb -->|5. Injects Active Schema| ChatController
    ChatController -->|6. Resolves Intent & Prompt| Gemini((Gemini 2.5 Flash API))
    Gemini -->|7a. Returns Aggregation Parameters JSON| ChatController
    Gemini -->|7b. Returns Rich Markdown Text| ChatController
    ChatController -->|8. Executes Mongoose Pipeline| SalesDb
    ChatController -->|9. Outputs Dynamic Chart.js / UI Graphics| User
```

---

## 📁 Repository Directory Structure

```text
AI_Tech_Innovators/
├── client/                     # Frontend SPA (React + Vite + Tailwind CSS 4)
│   ├── src/
│   │   ├── components/         # Reusable UI components (Charts, Panels, Bubbles)
│   │   ├── pages/              # Application Pages (Dashboard, Chat, Auth, Upload)
│   │   ├── context/            # Global State & React Contexts
│   │   ├── layout/             # Shared layout structures (Sidebar, Header)
│   │   └── index.css           # Premium Glassmorphic and Glow UI Tokens
│   ├── package.json            # React project dependencies
│   └── README.md               # Frontend-specific documentation
├── server/                     # Backend API Gateway (Express + Mongoose + Gemini SDK)
│   ├── models/                 # Database Schema definitions (User, DatasetMeta, SalesData)
│   ├── routes/                 # Express REST endpoint router classes
│   ├── utils/                  # Auth Middleware, Multer Parser, Seed Utilities
│   ├── uploads/                # Temp folder for file processing
│   ├── index.js                # Server main entrypoint
│   ├── package.json            # Express server dependencies
│   └── README.md               # Backend-specific documentation
└── README.md                   # Main Project Entry (You are here)
```

---

## 💻 Tech Stack Details

### Frontend
*   **React 19** & **Vite**: Rapid hot-module replacement and compilation.
*   **Tailwind CSS 4**: Next-gen CSS engine utilizing native CSS variables.
*   **Chart.js** & **React-Chartjs-2**: Renders responsive bar, line, pie, and doughnut charts.
*   **Framer Motion**: Super smooth transition and load-in micro-animations.
*   **Axios**: Clean REST client with authorization interceptors.

### Backend
*   **Node.js** & **Express**: Lightweight REST API.
*   **Google GenAI SDK**: Powering advanced contextual operations with Gemini.
*   **Mongoose (MongoDB)**: Scalable database schema configuration supporting dynamic, non-strict collections.
*   **Multer** & **CSV-Parser** & **XLSX**: Parse binary spreadsheets and comma-separated sheets.
*   **JWT (JsonWebToken)**: Secured stateless session management.
*   **Bcrypt**: Heavy hashing algorithm protecting user passwords.

---

## ⚙️ Quick Start Installation

Follow these instructions to run the application in a local development environment.

### Prerequisites
*   [Node.js](https://nodejs.org/en) (v18 or higher recommended)
*   [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (or local MongoDB instance)
*   [Google Gemini API Key](https://aistudio.google.com/)

---

### Step 1: Clone the Repository
```bash
git clone https://github.com/MarsalShyam/HGRD-BI.git
cd HGRD-BI
```

### Step 2: Backend Configuration & Run
1.  Navigate into the `server` directory:
    ```bash
    cd server
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env` file in the `server` directory and fill in your details:
    ```env
    PORT=3001
    MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/hgrd_bi
    JWT_SECRET=your_jwt_signing_secret_here
    GEMINI_API_KEY=AIzaSyYourGeminiApiKeyHere
    FRONTEND_URL=http://localhost:5173
    ```
4.  Start the development server:
    ```bash
    npm run dev
    ```
    *The server will boot up on `http://localhost:3001` and automatically seed a default sales dataset upon database connection.*

---

### Step 3: Frontend Configuration & Run
1.  Open a new terminal and navigate to the `client` directory:
    ```bash
    cd client
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env` file in the `client` directory:
    ```env
    VITE_API_URL=http://localhost:3001
    ```
4.  Launch the client interface:
    ```bash
    npm run dev
    ```
    *The interface will launch at `http://localhost:5173`. Open this URL in your browser to experience the HGRD BI Platform!*

---

## 🧪 Verification & Manual Testing Scenarios

We recommend the following verification path to test the application's capabilities:

1.  **Register a New Account**: Go to the **Sign Up** screen and create a new profile.
2.  **Verify Automatic Seeding**: Upon logging in for the first time, check the **Dashboard**. The system should automatically load the default `sales_data.csv` dataset.
3.  **Test AI Dashboard Charting**: Go to **AI Chat**, click on any suggested query like `"Show sales amount by region"`. The response should display a responsive, beautifully styled Chart.js component.
4.  **Try Custom Upload**: Navigate to **Upload Dataset**, drag and drop any CSV or Excel file containing different column headers (e.g. Employee demographics: `EmployeeName`, `Department`, `MonthlySalary`).
5.  **Check Schema Adaptability**: Return to the **Dashboard** or **AI Chat**. Observe that the column descriptions, schema panel, and suggested questions have automatically updated to correspond with the newly uploaded dataset columns!

---

## 📄 License & Contacts

Distributed under the MIT License. See `LICENSE` for more information.

*   **Author**: Shyam Kumar
*   **Project Link**: [https://github.com/MarsalShyam/HGRD-BI/tree/main/AI_Tech_Innovators/AI_Tech_Innovators](https://github.com/MarsalShyam/HGRD-BI/tree/main/AI_Tech_Innovators/AI_Tech_Innovators)
*   **LinkedIn**: [Marsal Shyam](https:www.linkedin.com/in/shyam-kumar-99bb0133b)

---

*Made with ❤️ by MarsalShyam.*
