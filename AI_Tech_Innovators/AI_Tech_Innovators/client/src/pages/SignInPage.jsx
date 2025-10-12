// SignInPage.jsx - ENHANCED PROFESSIONAL DESIGN
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaSignInAlt, FaEye, FaEyeSlash, FaLock, FaEnvelope, FaRocket, FaChartLine } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const SignInPage = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const { signIn } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        // Clear message when user starts typing
        if (message) setMessage('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setIsLoading(true);

        const result = await signIn(formData);

        if (result.success) {
            setMessage('Login successful! Redirecting to your dashboard...');
            setTimeout(() => navigate('/app'), 1000);
        } else {
            setMessage(result.message || 'An error occurred during sign in.');
        }
        setIsLoading(false);
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return (
        <main className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-50 flex items-center justify-center p-4">
            <div className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
                    {/* Left Side - Form */}
                    <motion.div 
                        className="flex flex-col justify-center p-8 lg:p-12"
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="w-full max-w-md mx-auto">
                            {/* Header */}
                            <div className="text-center lg:text-left mb-8">
                                <Link to="/" className="inline-flex items-center space-x-3 mb-6 group">
                                    <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2 rounded-xl shadow-lg">
                                        <FaChartLine className="text-white text-2xl" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-2xl font-bold text-gray-900 tracking-tight group-hover:text-indigo-600 transition-colors duration-200">
                                            HGRD BI
                                        </span>
                                        <span className="text-sm text-indigo-600 font-medium tracking-wide">
                                            Business Intelligence
                                        </span>
                                    </div>
                                </Link>
                                <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
                                    Welcome Back
                                </h1>
                                <p className="text-gray-600 text-lg">
                                    Sign in to your account to continue your analysis
                                </p>
                            </div>

                            {/* Message Alert */}
                            {message && (
                                <motion.div 
                                    className={`mb-6 p-4 rounded-xl border text-sm font-medium ${
                                        message.includes('successful') 
                                            ? 'bg-green-50 border-green-200 text-green-700' 
                                            : 'bg-red-50 border-red-200 text-red-700'
                                    }`}
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                >
                                    {message}
                                </motion.div>
                            )}

                            {/* Form */}
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Email Field */}
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium text-gray-700 flex items-center">
                                        <FaEnvelope className="mr-2 text-indigo-500 text-sm" />
                                        Email Address
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full p-4 pl-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-3 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-200 bg-gray-50/50"
                                            placeholder="Enter your email"
                                        />
                                        <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
                                    </div>
                                </div>

                                {/* Password Field */}
                                <div className="space-y-2">
                                    <label htmlFor="password" className="text-sm font-medium text-gray-700 flex items-center">
                                        <FaLock className="mr-2 text-indigo-500 text-sm" />
                                        Password
                                    </label>
                                    <div className="relative">
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            id="password"
                                            name="password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            required
                                            className="w-full p-4 pl-12 pr-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-3 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-200 bg-gray-50/50"
                                            placeholder="Enter your password"
                                        />
                                        <FaLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
                                        <button
                                            type="button"
                                            onClick={togglePasswordVisibility}
                                            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-indigo-600 transition-colors duration-200"
                                        >
                                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                                        </button>
                                    </div>
                                </div>

                                {/* Remember Me & Forgot Password */}
                                <div className="flex items-center justify-between text-sm">
                                    <label className="flex items-center space-x-2 text-gray-600 cursor-pointer">
                                        <input type="checkbox" className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" />
                                        <span>Remember me</span>
                                    </label>
                                    <Link to="/forgot-password" className="text-indigo-600 font-medium hover:text-indigo-700 transition-colors duration-200">
                                        Forgot password?
                                    </Link>
                                </div>

                                {/* Submit Button */}
                                <motion.button
                                    type="submit"
                                    disabled={isLoading}
                                    className={`w-full py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg ${
                                        isLoading 
                                            ? 'bg-gray-400 cursor-not-allowed' 
                                            : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 transform hover:-translate-y-0.5 hover:shadow-xl'
                                    } text-white flex items-center justify-center space-x-3`}
                                    whileHover={!isLoading ? { scale: 1.02 } : {}}
                                    whileTap={!isLoading ? { scale: 0.98 } : {}}
                                >
                                    {isLoading ? (
                                        <>
                                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                            <span>Signing In...</span>
                                        </>
                                    ) : (
                                        <>
                                            <FaSignInAlt className="text-xl" />
                                            <span>Sign In</span>
                                        </>
                                    )}
                                </motion.button>
                            </form>

                            {/* Divider */}
                            <div className="my-8 flex items-center">
                                <div className="flex-1 border-t border-gray-300"></div>
                                <span className="px-4 text-gray-500 text-sm">or</span>
                                <div className="flex-1 border-t border-gray-300"></div>
                            </div>

                            {/* Sign Up Link */}
                            <p className="text-center text-gray-600">
                                Don't have an account?{' '}
                                <Link 
                                    to="/signup" 
                                    className="text-indigo-600 font-bold hover:text-indigo-700 transition-colors duration-200 underline hover:no-underline"
                                >
                                    Create one now
                                </Link>
                            </p>
                        </div>
                    </motion.div>

                    {/* Right Side - Image & Content */}
                    <motion.div 
                        className="hidden lg:flex flex-col justify-center items-center p-12 bg-gradient-to-br from-indigo-600 to-purple-700 text-white relative overflow-hidden"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        {/* Background Pattern */}
                        <div className="absolute inset-0 opacity-10">
                            <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2"></div>
                        </div>
                        
                        <div className="relative z-10 text-center max-w-md">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                            >
                                <img 
                                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                                    alt="Data Analytics Dashboard"
                                    className="w-64 h-64 object-cover rounded-2xl shadow-2xl mb-8 mx-auto border-8 border-white/20"
                                />
                                <h2 className="text-3xl font-bold mb-4">Unlock Your Business Potential</h2>
                                <p className="text-indigo-100 text-lg mb-6 leading-relaxed">
                                    Access powerful AI-driven insights, real-time analytics, and predictive forecasting tools to drive your business forward.
                                </p>
                                <div className="flex items-center justify-center space-x-4 text-sm text-indigo-200">
                                    <div className="flex items-center space-x-1">
                                        <FaRocket className="text-green-400" />
                                        <span>Fast Setup</span>
                                    </div>
                                    <div className="flex items-center space-x-1">
                                        <FaLock className="text-green-400" />
                                        <span>Secure</span>
                                    </div>
                                    <div className="flex items-center space-x-1">
                                        <FaChartLine className="text-green-400" />
                                        <span>Real-time</span>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </main>
    );
};

export default SignInPage;