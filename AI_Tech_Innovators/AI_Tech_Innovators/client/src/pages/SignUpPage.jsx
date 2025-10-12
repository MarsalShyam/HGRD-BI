// SignUpPage.jsx - ENHANCED PROFESSIONAL DESIGN
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaUserPlus, FaEye, FaEyeSlash, FaLock, FaEnvelope, FaUser, FaRocket, FaChartLine, FaCheck, FaShieldAlt } from 'react-icons/fa';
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
        // Clear message when user starts typing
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
            setMessage('Registration successful! Setting up your AI analytics environment...');
            setTimeout(() => navigate('/app'), 1500);
        } else {
            setMessage(result.message || 'An error occurred during registration.');
        }
        setIsLoading(false);
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    const passwordStrength = formData.password.length > 0 ? 
        formData.password.length < 6 ? 'Weak' :
        formData.password.length < 10 ? 'Medium' : 'Strong'
        : '';

    return (
        <main className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-50 flex items-center justify-center p-4">
            <div className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[700px]">
                    {/* Left Side - Image & Content */}
                    <motion.div 
                        className="hidden lg:flex flex-col justify-center items-center p-12 bg-gradient-to-br from-green-600 to-blue-700 text-white relative overflow-hidden"
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        {/* Background Pattern */}
                        <div className="absolute inset-0 opacity-10">
                            <div className="absolute top-0 right-0 w-72 h-72 bg-white rounded-full translate-x-1/2 -translate-y-1/2"></div>
                            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 translate-y-1/2"></div>
                        </div>
                        
                        <div className="relative z-10 text-center max-w-md">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                            >
                                <img 
                                    src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                                    alt="Business Growth Analytics"
                                    className="w-64 h-64 object-cover rounded-2xl shadow-2xl mb-8 mx-auto border-8 border-white/20"
                                />
                                
                                {/* Inspiring Quote */}
                                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-white/20">
                                    <blockquote className="text-lg italic text-white mb-4">
                                        "The goal is to turn data into information, and information into insight."
                                    </blockquote>
                                    <p className="text-green-200 text-sm font-medium">
                                        — Carly Fiorina, Former HP CEO
                                    </p>
                                </div>

                                <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                                    Begin Your Data Revolution
                                </h2>
                                <p className="text-blue-100 text-lg mb-6 leading-relaxed">
                                    Join visionary leaders who are transforming their businesses with AI-powered insights. 
                                    Your journey to data-driven excellence starts here.
                                </p>
                                
                                {/* Feature Highlights */}
                                <div className="space-y-4 text-left">
                                    {[
                                        { icon: FaRocket, text: "Instant AI-powered analytics setup", color: "from-yellow-400 to-orange-500" },
                                        { icon: FaShieldAlt, text: "Enterprise-grade security & compliance", color: "from-green-400 to-teal-500" },
                                        { icon: FaChartLine, text: "Real-time predictive insights", color: "from-purple-400 to-pink-500" },
                                        { icon: FaUser, text: "Personalized business intelligence", color: "from-blue-400 to-cyan-500" }
                                    ].map((feature, index) => (
                                        <motion.div 
                                            key={index}
                                            className="flex items-center space-x-4 text-blue-100"
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.7 + index * 0.1 }}
                                        >
                                            <div className={`bg-gradient-to-r ${feature.color} p-2 rounded-lg shadow-lg`}>
                                                <feature.icon className="text-white text-sm" />
                                            </div>
                                            <span className="text-sm">{feature.text}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Right Side - Form */}
                    <motion.div 
                        className="flex flex-col justify-center p-8 lg:p-12"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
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
                                    Create Your Account
                                </h1>
                                <p className="text-gray-600 text-lg">
                                    Join the future of business intelligence today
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
                                {/* Username Field */}
                                <div className="space-y-2">
                                    <label htmlFor="username" className="text-sm font-medium text-gray-700 flex items-center">
                                        <FaUser className="mr-2 text-indigo-500 text-sm" />
                                        Full Name
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            id="username"
                                            name="username"
                                            value={formData.username}
                                            onChange={handleChange}
                                            required
                                            className="w-full p-4 pl-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-3 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-200 bg-gray-50/50 hover:bg-gray-50/70"
                                            placeholder="Enter your full name"
                                        />
                                        <FaUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
                                    </div>
                                </div>

                                {/* Email Field */}
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-sm font-medium text-gray-700 flex items-center">
                                        <FaEnvelope className="mr-2 text-indigo-500 text-sm" />
                                        Work Email
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full p-4 pl-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-3 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-200 bg-gray-50/50 hover:bg-gray-50/70"
                                            placeholder="your.company@email.com"
                                        />
                                        <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
                                    </div>
                                </div>

                                {/* Password Field */}
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <label htmlFor="password" className="text-sm font-medium text-gray-700 flex items-center">
                                            <FaLock className="mr-2 text-indigo-500 text-sm" />
                                            Secure Password
                                        </label>
                                        {passwordStrength && (
                                            <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                                                passwordStrength === 'Strong' ? 'bg-green-100 text-green-700' :
                                                passwordStrength === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 
                                                'bg-red-100 text-red-700'
                                            }`}>
                                                {passwordStrength}
                                            </span>
                                        )}
                                    </div>
                                    <div className="relative">
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            id="password"
                                            name="password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            required
                                            className="w-full p-4 pl-12 pr-12 border border-gray-300 rounded-xl focus:outline-none focus:ring-3 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-200 bg-gray-50/50 hover:bg-gray-50/70"
                                            placeholder="Create your secure password"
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
                                    <div className="flex items-center space-x-2 text-xs text-gray-500">
                                        <FaCheck className="text-green-500 text-xs" />
                                        <span>Use 8+ characters with letters, numbers & symbols</span>
                                    </div>
                                </div>

                                {/* Terms Agreement */}
                                <div className="space-y-3">
                                    <label className="flex items-start space-x-3 text-sm text-gray-600 cursor-pointer group">
                                        <div className="relative mt-1">
                                            <input 
                                                type="checkbox" 
                                                checked={agreeToTerms}
                                                onChange={(e) => setAgreeToTerms(e.target.checked)}
                                                className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 opacity-0 absolute" 
                                            />
                                            <div className={`w-5 h-5 border-2 rounded flex items-center justify-center transition-all duration-200 ${
                                                agreeToTerms 
                                                    ? 'bg-indigo-600 border-indigo-600' 
                                                    : 'bg-white border-gray-300 group-hover:border-indigo-400'
                                            }`}>
                                                {agreeToTerms && <FaCheck className="text-white text-xs" />}
                                            </div>
                                        </div>
                                        <span className="flex-1">
                                            I agree to the{' '}
                                            <Link to="/terms" className="text-indigo-600 font-medium hover:text-indigo-700 underline hover:no-underline">
                                                Terms of Service
                                            </Link>{' '}
                                            and{' '}
                                            <Link to="/privacy" className="text-indigo-600 font-medium hover:text-indigo-700 underline hover:no-underline">
                                                Privacy Policy
                                            </Link>
                                            . I understand that my data will be processed securely and I can unsubscribe at any time.
                                        </span>
                                    </label>
                                </div>

                                {/* Submit Button */}
                                <motion.button
                                    type="submit"
                                    disabled={isLoading || !agreeToTerms}
                                    className={`w-full py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg ${
                                        isLoading || !agreeToTerms
                                            ? 'bg-gray-400 cursor-not-allowed' 
                                            : 'bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 transform hover:-translate-y-0.5 hover:shadow-xl'
                                    } text-white flex items-center justify-center space-x-3`}
                                    whileHover={(!isLoading && agreeToTerms) ? { scale: 1.02 } : {}}
                                    whileTap={(!isLoading && agreeToTerms) ? { scale: 0.98 } : {}}
                                >
                                    {isLoading ? (
                                        <>
                                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                            <span>Creating Your Account...</span>
                                        </>
                                    ) : (
                                        <>
                                            <FaUserPlus className="text-xl" />
                                            <span>Start My Free Trial</span>
                                        </>
                                    )}
                                </motion.button>
                            </form>

                            {/* Trust Indicators */}
                            <div className="mt-6 text-center">
                                <p className="text-xs text-gray-500 mb-3">
                                    Trusted by 5,000+ businesses worldwide
                                </p>
                                <div className="flex items-center justify-center space-x-4 text-gray-400">
                                    <div className="flex items-center space-x-1">
                                        <FaShieldAlt className="text-green-500 text-xs" />
                                        <span className="text-xs">SOC 2 Certified</span>
                                    </div>
                                    <div className="flex items-center space-x-1">
                                        <FaLock className="text-green-500 text-xs" />
                                        <span className="text-xs">GDPR Compliant</span>
                                    </div>
                                </div>
                            </div>

                            {/* Divider */}
                            <div className="my-8 flex items-center">
                                <div className="flex-1 border-t border-gray-300"></div>
                                <span className="px-4 text-gray-500 text-sm">Already registered?</span>
                                <div className="flex-1 border-t border-gray-300"></div>
                            </div>

                            {/* Sign In Link */}
                            <p className="text-center text-gray-600">
                                Ready to continue your journey?{' '}
                                <Link 
                                    to="/signin" 
                                    className="text-indigo-600 font-bold hover:text-indigo-700 transition-colors duration-200 underline hover:no-underline"
                                >
                                    Sign in to your account
                                </Link>
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </main>
    );
};

export default SignUpPage;