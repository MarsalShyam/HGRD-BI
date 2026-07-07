// AuthContext.jsx
import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios'; // We'll use axios for cleaner API calls (install it later)

const AuthContext = createContext();
const AUTH_API_URL = `${import.meta.env.VITE_API_URL || 'http://localhost:3001'}/auth`;

// Helper function to set the Authorization header globally
const setAuthToken = (token) => {
    if (token) {
        // Set token for axios defaults so every API call includes it
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        localStorage.setItem('userToken', token);
    } else {
        delete axios.defaults.headers.common['Authorization'];
        localStorage.removeItem('userToken');
    }
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    // Load user/token from local storage on component mount
    useEffect(() => {
        const storedToken = localStorage.getItem('userToken');
        const storedUser = localStorage.getItem('user');

        if (storedToken && storedUser) {
            const parsedUser = JSON.parse(storedUser);
            setAuthToken(storedToken);
            setUser(parsedUser);
        }
        setIsLoading(false);
    }, []);

    const signIn = async ({ email, password }) => {
        try {
            const response = await axios.post(`${AUTH_API_URL}/signin`, { email, password });
            const { token, userId, username } = response.data;
            
            const userData = { userId, username, email };

            // Store token and user data
            setAuthToken(token);
            localStorage.setItem('user', JSON.stringify(userData));
            setUser(userData);
            return { success: true };

        } catch (error) {
            return { 
                success: false, 
                message: error.response?.data?.message || 'Login failed. Check server.' 
            };
        }
    };

    const signUp = async ({ username, email, password }) => {
        try {
            const response = await axios.post(`${AUTH_API_URL}/signup`, { username, email, password });
            const { token, userId, username: newUsername } = response.data;

            const userData = { userId, username: newUsername, email };

            // Store token and sign user in immediately
            setAuthToken(token);
            localStorage.setItem('user', JSON.stringify(userData));
            setUser(userData);
            return { success: true };

        } catch (error) {
            return { 
                success: false, 
                message: error.response?.data?.message || 'Registration failed. User may exist.' 
            };
        }
    };

    const signOut = () => {
        setAuthToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, signIn, signUp, signOut }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);

