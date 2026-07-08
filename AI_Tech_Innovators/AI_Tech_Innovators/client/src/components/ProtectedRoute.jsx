// ProtectedRoute.jsx
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaLock } from 'react-icons/fa';
import DashboardLayout from '../layout/DashboardLayout';

const ProtectedRoute = () => {
    const { user, isLoading } = useAuth();

    if (isLoading) {
        // Simple loading state while checking local storage
        return (
            <div className="flex-1 flex flex-col justify-center items-center text-xl p-20 min-h-[80vh]">
                <p className="text-indigo-600 font-semibold">Loading user session...</p>
            </div>
        );
    }

    if (!user) {
        // If not logged in, show a polite lock screen before redirecting
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
                <FaLock className="text-red-500 text-6xl mb-4" />
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Access Denied</h1>
                <p className="text-lg text-gray-600 mb-6">You must be signed in to view this page.</p>
                <Navigate to="/signin" replace />
            </div>
        );
    }

    // If logged in, render the dashboard layout
    return <DashboardLayout />;
};

export default ProtectedRoute;