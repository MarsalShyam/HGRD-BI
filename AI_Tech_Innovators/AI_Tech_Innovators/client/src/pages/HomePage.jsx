import React from 'react';
import { Link } from 'react-router-dom';
import { FaBrain, FaChartBar, FaUpload, FaRocket, FaShieldAlt, FaArrowRight, FaDatabase, FaMagic, FaChartArea } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const HomePage = () => {
    const { user } = useAuth();
    const targetRoute = user ? "/app" : "/signup";

    return (
        <main className="flex-1 bg-[#0a0b10] text-slate-100 relative overflow-hidden min-h-screen flex flex-col justify-between">
            {/* Glowing background radial spots */}
            <div className="glow-orb w-[500px] h-[500px] bg-indigo-500/10 top-[-10%] left-[-10%]"></div>
            <div className="glow-orb w-[600px] h-[600px] bg-purple-500/10 bottom-[-20%] right-[-10%]"></div>
            <div className="glow-orb w-[400px] h-[400px] bg-blue-500/5 top-[30%] left-[50%] -translate-x-1/2"></div>

            {/* Hero Section */}
            <section className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 flex-1 flex flex-col lg:flex-row items-center justify-between gap-12">
                <motion.div 
                    className="flex-1 space-y-6 text-left max-w-xl lg:max-w-2xl"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-xs font-semibold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-3.5 py-1.5 rounded-full inline-block border border-indigo-500/20">
                        ✨ Next-Gen Analytics Platform
                    </span>
                    
                    <h1 className="text-4xl sm:text-6xl font-bold leading-tight tracking-tight">
                        AI Business Analyst for <span className="gradient-text">Any Dataset</span>
                    </h1>
                    
                    <p className="text-lg text-slate-400 max-w-xl leading-relaxed">
                        Skip the complex SQL and manual charting. Simply upload any CSV dataset and start conversing with your business data. Ask questions, generate visualizations, and get predictive insights instantly.
                    </p>

                    <div className="flex flex-wrap gap-4 pt-4">
                        <Link
                            to={targetRoute}
                            className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold px-8 py-4 rounded-xl shadow-xl shadow-indigo-500/20 hover:shadow-indigo-500/40 transition-all duration-300 transform hover:-translate-y-0.5 inline-flex items-center space-x-2 border border-indigo-400/30"
                        >
                            <span>{user ? "Go to Dashboard" : "Get Started Free"}</span>
                            <FaArrowRight className="text-sm" />
                        </Link>
                        
                        {!user && (
                            <Link
                                to="/signin"
                                className="bg-white/5 hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 border border-white/10 hover:border-white/20 inline-flex items-center"
                            >
                                Sign In
                            </Link>
                        )}
                    </div>

                    <div className="flex items-center space-x-6 text-xs text-slate-500 pt-6">
                        <div className="flex items-center space-x-1.5">
                            <FaShieldAlt className="text-emerald-500" />
                            <span>SOC 2 Certified</span>
                        </div>
                        <div className="flex items-center space-x-1.5">
                            <span>🔒</span>
                            <span>GDPR Compliant</span>
                        </div>
                        <div className="flex items-center space-x-1.5">
                            <span>⚡</span>
                            <span>Universal CSV Parsing</span>
                        </div>
                    </div>
                </motion.div>

                {/* Hero Dashboard Graphic Mockup */}
                <motion.div 
                    className="flex-1 w-full max-w-md lg:max-w-xl relative"
                    initial={{ opacity: 0, scale: 0.95, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <div className="glass-panel rounded-2xl border border-white/10 p-5 shadow-2xl relative overflow-hidden shadow-indigo-500/5">
                        {/* Header controls bar */}
                        <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-3">
                            <div className="flex space-x-1.5">
                                <div className="w-2.5 h-2.5 rounded-full bg-red-500/60"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-green-500/60"></div>
                            </div>
                            <span className="text-[10px] text-slate-500 font-mono tracking-wider">HGRD_BI_DASHBOARD</span>
                        </div>

                        {/* KPI Grid */}
                        <div className="grid grid-cols-3 gap-3 mb-4">
                            <div className="bg-slate-900/50 p-3 rounded-xl border border-white/5">
                                <span className="text-[10px] text-slate-500 block uppercase">Total Revenue</span>
                                <span className="text-sm font-bold text-white block mt-0.5">$3.42M</span>
                                <span className="text-[9px] text-emerald-400 block mt-0.5">▲ +12.4%</span>
                            </div>
                            <div className="bg-slate-900/50 p-3 rounded-xl border border-white/5">
                                <span className="text-[10px] text-slate-500 block uppercase">Units Sold</span>
                                <span className="text-sm font-bold text-white block mt-0.5">85,249</span>
                                <span className="text-[9px] text-indigo-400 block mt-0.5">▲ +8.1%</span>
                            </div>
                            <div className="bg-slate-900/50 p-3 rounded-xl border border-white/5 animate-pulse">
                                <span className="text-[10px] text-slate-500 block uppercase">AI Confidence</span>
                                <span className="text-sm font-bold text-indigo-400 block mt-0.5">99.8%</span>
                                <span className="text-[9px] text-slate-500 block mt-0.5">Model v2.5</span>
                            </div>
                        </div>

                        {/* Chart Illustration */}
                        <div className="bg-slate-950/80 p-4 rounded-xl border border-white/5 h-36 flex flex-col justify-end space-y-2">
                            <div className="flex justify-between items-end h-full px-2">
                                <div className="w-6 bg-indigo-500/20 rounded-t h-[40%]"></div>
                                <div className="w-6 bg-indigo-500/40 rounded-t h-[65%]"></div>
                                <div className="w-6 bg-indigo-500/65 rounded-t h-[50%]"></div>
                                <div className="w-6 bg-indigo-500 rounded-t h-[90%] shadow-lg shadow-indigo-500/30"></div>
                                <div className="w-6 bg-indigo-500/30 rounded-t h-[30%]"></div>
                            </div>
                            <div className="flex justify-between text-[8px] text-slate-500 px-1 border-t border-white/5 pt-1.5">
                                <span>Jan</span>
                                <span>Feb</span>
                                <span>Mar</span>
                                <span>Apr</span>
                                <span>May</span>
                            </div>
                        </div>

                        {/* Chat message mockup */}
                        <div className="mt-4 bg-slate-900/90 rounded-xl border border-white/10 p-3 flex items-start space-x-2">
                            <div className="w-5 h-5 rounded-full bg-indigo-500 flex items-center justify-center text-[9px] font-bold text-white mt-0.5">AI</div>
                            <div>
                                <p className="text-[10px] text-slate-300 font-medium">Why did revenue increase in April?</p>
                                <p className="text-[9px] text-indigo-300 mt-1 leading-relaxed">
                                    April sales rose <strong>25%</strong> driven by the <strong>Laptop</strong> category, peaking in the <strong>East</strong> region.
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Core Features Grid */}
            <section className="relative z-10 py-20 bg-slate-950/60 border-t border-white/5">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
                        <h2 className="text-2xl sm:text-4xl font-bold">
                            Engineered for Modern Business Teams
                        </h2>
                        <p className="text-slate-400 text-sm sm:text-base">
                            Everything you need to turn raw columns into dashboard-ready visualizations and strategic recommendations.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Feature 1 */}
                        <div className="glass-panel p-8 rounded-2xl border border-white/10 space-y-4 hover:border-indigo-500/30 transition-all duration-300">
                            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                                <FaUpload className="text-xl" />
                            </div>
                            <h3 className="text-lg font-semibold text-white">Universal CSV Support</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">
                                Drop any CSV format. Our engine automatically parses columns, detects numeric/string types, and adapts to your custom fields dynamically.
                            </p>
                        </div>

                        {/* Feature 2 */}
                        <div className="glass-panel p-8 rounded-2xl border border-white/10 space-y-4 hover:border-indigo-500/30 transition-all duration-300">
                            <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                                <FaBrain className="text-xl" />
                            </div>
                            <h3 className="text-lg font-semibold text-white">Schema-Aware LLM</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">
                                The AI reads your uploaded schema directly, ensuring all mathematical derivations, aggregations, and business insights are accurately targeted.
                            </p>
                        </div>

                        {/* Feature 3 */}
                        <div className="glass-panel p-8 rounded-2xl border border-white/10 space-y-4 hover:border-indigo-500/30 transition-all duration-300">
                            <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                                <FaChartArea className="text-xl" />
                            </div>
                            <h3 className="text-lg font-semibold text-white">Instant Data Charts</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">
                                Request a chart cut in natural language. The AI parses the request, performs Mongoose queries, and generates a rich Chart.js rendering instantly.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default HomePage;