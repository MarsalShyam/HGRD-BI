import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaSignInAlt, FaEye, FaEyeSlash, FaLock, FaEnvelope, FaChartLine } from 'react-icons/fa';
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

    return (
        <main className="min-h-[calc(100vh-70px)] bg-[#0a0b10] flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background glowing effects */}
            <div className="glow-orb w-[400px] h-[400px] bg-indigo-500/5 top-[-10%] left-[-10%]"></div>
            <div className="glow-orb w-[400px] h-[400px] bg-purple-500/5 bottom-[-10%] right-[-10%]"></div>

            <div className="w-full max-w-5xl bg-slate-950/45 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl overflow-hidden relative z-10 grid grid-cols-1 md:grid-cols-2 min-h-[500px]">
                {/* Left Column: Form */}
                <motion.div 
                    className="flex flex-col justify-center p-8 sm:p-12 space-y-6"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="space-y-2">
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Welcome Back</h1>
                        <p className="text-slate-400 text-xs sm:text-sm">Enter your details to access your analytics environment.</p>
                    </div>

                    {message && (
                        <div className={`p-3.5 rounded-xl text-xs font-semibold border ${
                            message.includes('successful') 
                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                                : 'bg-red-500/10 text-red-400 border-red-500/20'
                        }`}>
                            {message}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-slate-300">Email Address</label>
                            <div className="relative">
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full pl-10 pr-4 py-3 bg-slate-900/50 border border-white/10 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                                    placeholder="name@company.com"
                                />
                                <FaEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-xs" />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-slate-300">Password</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    required
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="w-full pl-10 pr-10 py-3 bg-slate-900/50 border border-white/10 rounded-xl text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                                    placeholder="••••••••"
                                />
                                <FaLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-xs" />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                                >
                                    {showPassword ? <FaEyeSlash className="text-xs" /> : <FaEye className="text-xs" />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-3.5 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-xl text-xs font-bold transition-all shadow-lg hover:shadow-indigo-500/20"
                        >
                            {isLoading ? 'Signing In...' : 'Sign In'}
                        </button>
                    </form>

                    <div className="text-center text-xs text-slate-400">
                        Don't have an account?{' '}
                        <Link to="/signup" className="text-indigo-400 hover:underline font-semibold">
                            Sign Up
                        </Link>
                    </div>
                </motion.div>

                {/* Right Column: Teaser Info */}
                <div className="hidden md:flex flex-col justify-between p-12 bg-gradient-to-br from-indigo-950 to-[#0a0b10] border-l border-white/10 relative overflow-hidden">
                    <div className="glow-orb w-[200px] h-[200px] bg-purple-500/10 top-[-20%] right-[-20%]"></div>
                    <div className="relative z-10 space-y-4">
                        <Link to="/" className="flex items-center space-x-2">
                            <div className="bg-indigo-500/10 p-2 rounded-xl text-indigo-400 border border-indigo-500/20">
                                <FaChartLine className="text-base" />
                            </div>
                            <span className="font-extrabold text-white text-lg tracking-tight">HGRD BI</span>
                        </Link>
                        <p className="text-slate-400 text-xs leading-relaxed max-w-xs">
                            Access secure, SOC-2 compliant multi-tenant environment. Connect to Google Gemini core intelligence models immediately.
                        </p>
                    </div>

                    <div className="relative z-10 bg-slate-900/50 p-5 rounded-2xl border border-white/5 space-y-2.5 max-w-xs">
                        <blockquote className="text-xs italic text-slate-300">
                            "The assistant answers data queries directly and builds interactive aggregations automatically."
                        </blockquote>
                        <span className="text-[10px] text-slate-500 font-semibold uppercase block">— BI Analyst Review</span>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default SignInPage;