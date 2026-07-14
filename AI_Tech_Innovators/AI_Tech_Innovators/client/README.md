# 🎨 HGRD BI — Frontend Client SPA

[![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Chart.js](https://img.shields.io/badge/Chart.js-4.5-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white)](https://www.chartjs.org/)

This package contains the **Frontend Single Page Application (SPA)** for the HGRD BI Enterprise Platform. Built using **React 19**, **Vite**, and **Tailwind CSS 4**, it delivers a high-fidelity glassmorphism dark interface designed to feel responsive, sleek, and highly interactive.

---

## 🎨 Premium Theme & UI Design

Our interface is built using a modern **Glassmorphism Design System** specified in `src/index.css`:
*   **Radial Glow Effects**: Background gradient glow-orbs (`glow-orb`) that move or float subtly to create visual depth.
*   **Glass Containers**: Translucent panels (`glass-panel`) with blur filters and light borders to overlay content elegantly.
*   **Aesthetic Typography**: Styled headers and text using modern san-serif typography (Outfit, Inter) with custom gradient fills (`gradient-text`).
*   **Dark-Mode Focus**: Rich indigo, deep navy, violet, and charcoal palettes replacing standard gray scales.

---

## 📁 Folder Structure & Main Modules

```text
client/
├── src/
│   ├── components/             # Reusable Visual Widgets
│   │   ├── ChatBubble.jsx      # Chat bubbles that support rich markdown formatting
│   │   ├── DataChart.jsx       # Wrapper for Chart.js rendering (Bar, Line, etc.)
│   │   ├── DatasetInfoPanel.jsx# Side panel showing columns, types, and counts
│   │   ├── MarkdownText.jsx    # Custom renderer for styled lists, headers, and code
│   │   ├── ProfileCard.jsx     # User management card
│   │   ├── ProtectedRoute.jsx  # Route guard for secured views
│   │   └── TypingIndicator.jsx # Animated pulse dots when Gemini is processing
│   ├── pages/                  # Route views
│   │   ├── HomePage.jsx        # Premium product landing page with pricing
│   │   ├── DashboardPage.jsx   # Layout dashboard showing visualizations & schema
│   │   ├── ChatPage.jsx        # AI Chatbot dashboard client
│   │   ├── DataUploadPage.jsx  # Drag-and-drop CSV/Excel upload page
│   │   ├── SignInPage.jsx      # Glassmorphic user login
│   │   └── SignUpPage.jsx      # Glassmorphic user registration
│   ├── context/                # Authentication & Data Global Context
│   ├── layout/                 # Main Dashboard Navigations & Sidebars
│   ├── App.jsx                 # Routing configuration
│   ├── main.jsx                # SPA Entrypoint
│   └── index.css               # Styling definitions
├── vite.config.js              # Vite build setup
└── package.json                # Dependencies manifest
```

---

## ⚙️ Dependencies Highlight

*   **`react` & `react-dom` (v19.1)**: Modern React API featuring optimized rendering and event handlers.
*   **`react-router-dom` (v7.9)**: Declarative, nested routing structure with automatic auth-state protection.
*   **`tailwindcss` & `@tailwindcss/vite` (v4.1)**: Utility-first styling utilizing next-gen CSS variables and native compiler hooks.
*   **`chart.js` & `react-chartjs-2` (v4.5 & v5.3)**: High-performance canvas chart engines with custom grids and responsive layouts.
*   **`framer-motion` (v12.2)**: Orchestrates fluid hover animations, sidebar transitions, and page fade-ins.
*   **`axios`**: Communicates with the Backend API, injecting JWT authorization headers automatically.

---

## 🚀 Running Locally

### Step 1: Install Dependencies
Navigate to the `client/` folder and install packages:
```bash
npm install
```

### Step 2: Environment Setup
Create a `.env` file in the `client/` folder:
```env
VITE_API_URL=http://localhost:3001
```
*Note: Make sure the port matches your backend server execution configuration.*

### Step 3: Run the Development Server
Launch Vite's dev server:
```bash
npm run dev
```
*   The application will run locally on `http://localhost:5173`.
*   Changes to components will trigger instant Hot Module Replacement (HMR).

### Step 4: Build for Production
To bundle assets for a static hosting server (Vercel, Netlify, AWS S3):
```bash
npm run build
```
*   Output files will be generated in the `dist/` directory.
*   Preview the production build locally using `npm run preview`.

---

## 💻 Key Component Configurations

### Dynamic Chart Canvas (`DataChart.jsx`)
The `DataChart` widget takes a formatted payload (array of labels and metric values) and generates Chart.js structures. Grid lines, labels, and bar gradients are styled to match the dark theme:
```jsx
// Custom Bar Chart setup inside DataChart.jsx
const data = {
  labels: labels,
  datasets: [{
    label: metricTitle,
    data: values,
    backgroundColor: 'rgba(99, 102, 241, 0.65)', // Indigo gradient
    borderColor: 'rgba(99, 102, 241, 1)',
    borderWidth: 1,
  }]
};
```

### Ingestion Interface (`DataUploadPage.jsx`)
Features a stateful drag-and-drop zone using HTML5 drag events. Once the file is verified (supporting `.csv`, `.xlsx`, `.xls`), it triggers a `FormData` POST request to the `/api/upload-data` endpoint. Progress state updates dynamically.
