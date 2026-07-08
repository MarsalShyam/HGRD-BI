import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaUserPlus, FaEye, FaEyeSlash, FaLock, FaEnvelope, FaUser, FaChartLine } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const SignUpPage = () => {
    const [formData, setFormData] = useState({ username: '', email: '', password: '' });
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [agreeToTerms, setAgreeToTerms] = useState(false);
    const { signUp } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (message) setMessage('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!agreeToTerms) {
            setMessage('Please agree to the Terms of Service and Privacy Policy.');
            return;
        }

        setMessage('');
        setIsLoading(true);

        const result = await signUp(formData);

        if (result.success) {
            setMessage('Registration successful! Redirecting to your dashboard...');
            setTimeout(() => navigate('/app'), 1000);
        } else {
            setMessage(result.message || 'An error occurred during registration.');
        }
        setIsLoading(false);
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return (
        <main className="min-h-[calc(100vh-70px)] bg-gradient-to-br from-gray-50 to-indigo-50 flex items-center justify-center p-4">
            <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-150">
                <div className="grid grid-cols-1 md:grid-cols-2 min-h-[500px]">

                    {/* Left Column: Form */}
                    <motion.div
                        className="flex flex-col justify-center p-8 sm:p-12 space-y-6"
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="text-left">
                            <Link to="/" className="inline-flex items-center space-x-2.5 mb-4 group">
                                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2 rounded-xl shadow-md">
                                    <FaChartLine className="text-white text-lg" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-xl font-bold text-gray-900 tracking-tight group-hover:text-indigo-600 transition-colors">
                                        HGRD BI
                                    </span>
                                </div>
                            </Link>
                            <h1 className="text-3xl font-extrabold text-gray-900">Create Account</h1>
                            <p className="text-gray-500 text-sm mt-1">Start analyzing your datasets with AI today.</p>
                        </div>

                        {message && (
                            <div className={`p-4 rounded-xl text-xs font-semibold border ${message.includes('successful')
                                ? 'bg-green-50 border-green-200 text-green-700'
                                : 'bg-red-50 border-red-200 text-red-700'
                                }`}>
                                {message}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-700">Username</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        name="username"
                                        required
                                        value={formData.username}
                                        onChange={handleChange}
                                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                                        placeholder="Enter your name"
                                    />
                                    <FaUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-700">Email Address</label>
                                <div className="relative">
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                                        placeholder="name@company.com"
                                    />
                                    <FaEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-semibold text-gray-700">Password</label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        name="password"
                                        required
                                        value={formData.password}
                                        onChange={handleChange}
                                        className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-xl text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                                        placeholder="••••••••"
                                    />
                                    <FaLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />
                                    <button
                                        type="button"
                                        onClick={togglePasswordVisibility}
                                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                    >
                                        {showPassword ? <FaEyeSlash className="text-xs" /> : <FaEye className="text-xs" />}
                                    </button>
                                </div>
                            </div>

                            <div className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    id="terms"
                                    checked={agreeToTerms}
                                    onChange={(e) => setAgreeToTerms(e.target.checked)}
                                    className="bg-white border-gray-300 text-indigo-600 focus:ring-indigo-500 h-3.5 w-3.5 rounded"
                                />
                                <label htmlFor="terms" className="text-[10px] text-gray-500">
                                    I agree to the <span className="text-indigo-600 hover:underline cursor-pointer">Terms of Service</span> and <span className="text-indigo-600 hover:underline cursor-pointer">Privacy Policy</span>.
                                </label>
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-xl text-xs font-bold transition-all shadow-md"
                            >
                                {isLoading ? 'Creating Account...' : 'Sign Up'}
                            </button>
                        </form>

                        <div className="text-center text-xs text-gray-500">
                            Already have an account?{' '}
                            <Link to="/signin" className="text-indigo-600 hover:underline font-semibold">
                                Sign In
                            </Link>
                        </div>
                    </motion.div>

                    {/* Right Column: Illustration Banner */}
                    <div className="hidden md:flex flex-col justify-between p-12 bg-gradient-to-br from-indigo-600 to-indigo-900 text-white relative">
                        <div className="space-y-4">
                            <span className="text-[10px] font-semibold tracking-wider bg-white/20 px-3 py-1 rounded-full uppercase">
                                Unified Database Platform
                            </span>
                            <h2 className="text-3xl font-extrabold leading-tight">Start Your Analytics Journey</h2>
                            <p className="text-indigo-200 text-xs leading-relaxed">
                                Upload any customized spreadsheets. Instantly get suggested aggregations and predictions.
                            </p>
                        </div>

                        <div className="bg-white/10 p-5 rounded-2xl border border-white/20">
                            <p className="text-[11px] text-indigo-100">
                                Dynamic type-inferrer handles strings, integers, floats, dates, and boolean variables automatically.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default SignUpPage;