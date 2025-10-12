// App.jsx - CORRECTED
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './layout/Header';
import Footer from './layout/Footer';
import HomePage from './pages/HomePage';
import ChatPage from './pages/ChatPage';
import DataUploadPage from './pages/DataUploadPage'; 
import SignInPage from './pages/SignInPage'; 
import SignUpPage from './pages/SignUpPage'; 
import DashboardPage from './pages/DashboardPage'; 
import ProtectedRoute from './components/ProtectedRoute'; 
import { AuthProvider } from './context/AuthContext'; 

function App() {
    return (
        <AuthProvider>
            <Router>
                <div className="flex flex-col min-h-screen">
                    <Header />
                    <Routes>
                        {/* Public Routes */}
                        <Route path="/" element={<HomePage />} />
                        <Route path="/signin" element={<SignInPage />} />
                        <Route path="/signup" element={<SignUpPage />} />

                        {/* CRITICAL FIX: Define the protected base path (/app) on the parent route.
                            The child routes now use relative paths.
                        */}
                        <Route path="/app" element={<ProtectedRoute />}> 
                            {/* /app (Dashboard) - Use index route for the base path */}
                            <Route index element={<DashboardPage />} /> 

                            {/* /app/chat (Chatbot) */}
                            <Route path="chat" element={<ChatPage />} />
                            
                            {/* /app/upload (Upload) */}
                            <Route path="upload" element={<DataUploadPage />} />
                        </Route>
                        
                        {/* Fallback */}
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                    <Footer />
                </div>
            </Router>
        </AuthProvider>
    );
}

export default App;