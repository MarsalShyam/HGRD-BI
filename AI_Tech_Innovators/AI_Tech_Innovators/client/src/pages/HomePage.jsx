import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBrain, FaChartBar, FaUpload, FaRocket, FaShieldAlt, FaArrowRight, FaDatabase, FaMagic, FaChartArea, FaChevronDown, FaCheck } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const HomePage = () => {
    const { user } = useAuth();
    const targetRoute = user ? "/app" : "/signup";
    const [faqOpen, setFaqOpen] = useState({});

    const toggleFaq = (index) => {
        setFaqOpen(prev => ({ ...prev, [index]: !prev[index] }));
    };

    const trustedCompanies = ["Infynd", "HGRD Analytics", "Tech Innovators", "AI Labs", "SaaS Flow"];

    const steps = [
        { num: "01", title: "Upload Spreadsheet", desc: "Drag and drop any CSV or Excel file. HGRD BI instantly maps the schema." },
        { num: "02", title: "Auto-Visualize", desc: "The platform auto-detects metrics and categories to render interactive charts." },
        { num: "03", title: "Interact with AI", desc: "Ask questions, generate custom charts, or download reports in natural language." }
    ];

    const benefits = [
        "100% Client-Side Multi-Tenant Data Isolation",
        "Context-Aware AI prompts using Gemini 2.5 Flash",
        "Dynamic columns parsing (No layout constraints)",
        "Instant PNG and PDF reports download"
    ];

    const testimonials = [
        {
            quote: "HGRD BI changed how our marketing team runs sales aggregations. No SQL or Excel macros required.",
            author: "Sarah Jenkins",
            role: "Marketing VP, SaaS Flow"
        },
        {
            quote: "Uploading our weekly spreadsheet and asking Gemini for trends saved us hours of dashboard setups.",
            author: "David Chen",
            role: "Operations Lead, Infynd"
        }
    ];

    const faqs = [
        { q: "What file formats does the platform support?", a: "We support CSV and Excel (.xlsx, .xls) files. The schema parser reads column configurations dynamically." },
        { q: "Is my corporate data secure?", a: "Absolutely. All datasets are isolated per user account using Mongoose multi-tenant rules. Your data is never shared or used to train public models." },
        { q: "How does the AI understand my columns?", a: "Our system extracts a schema description of your spreadsheet and injects it as instructions into the Google Gemini LLM context, making all chat replies context-aware." }
    ];

    return (
        <main className="flex-1 bg-[#0a0b10] text-slate-100 relative overflow-hidden min-h-screen">
            {/* Glowing background radial spots */}
            {/* <div className="glow-orb w-[500px] h-[500px] bg-indigo-500/10 top-[-10%] left-[-10%]"></div> */}
            {/* <div className="glow-orb w-[600px] h-[600px] bg-purple-500/10 bottom-[-20%] right-[-10%]"></div> */}

            {/* Hero Section */}
            <section className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 flex flex-col lg:flex-row items-center justify-between gap-12">
                <motion.div
                    className="flex-1 space-y-6 text-left max-w-xl lg:max-w-2xl"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-xs font-semibold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-3.5 py-1.5 rounded-full inline-block border border-indigo-500/20">
                        ✨ Next-Gen Analytics Platform
                    </span>

                    <h1 className="text-4xl sm:text-6xl font-bold leading-tight tracking-tight text-white">
                        AI Business Analyst for <span className="text-indigo-400">Any Dataset</span>
                    </h1>

                    <p className="text-lg text-slate-400 max-w-xl leading-relaxed">
                        Skip the complex SQL and manual charting. Simply upload any CSV or Excel dataset and start conversing with your business data. Ask questions, generate visualizations, and get predictive insights instantly.
                    </p>

                    <div className="flex flex-wrap gap-4 pt-4">
                        <Link
                            to={targetRoute}
                            className="bg-gradient-to-r from-indigo-50 to-indigo-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold px-8 py-4 rounded-xl shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 inline-flex items-center space-x-2 border border-indigo-400/30"
                            style={{ backgroundImage: "linear-gradient(to right, #4f46e5, #7c3aed)" }}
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
                </motion.div>

                {/* Hero Dashboard Graphic Mockup */}
                <motion.div
                    className="flex-1 w-full max-w-md lg:max-w-xl relative"
                    initial={{ opacity: 0, scale: 0.95, y: 30 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <div className="bg-slate-900/60 rounded-2xl border border-white/10 p-5 shadow-2xl relative overflow-hidden backdrop-blur-md">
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
                            <div className="bg-slate-950/40 p-3 rounded-xl border border-white/5">
                                <span className="text-[10px] text-slate-500 block uppercase">Total Revenue</span>
                                <span className="text-sm font-bold text-white block mt-0.5">$3.42M</span>
                                <span className="text-[9px] text-emerald-400 block mt-0.5">▲ +12.4%</span>
                            </div>
                            <div className="bg-slate-950/40 p-3 rounded-xl border border-white/5">
                                <span className="text-[10px] text-slate-500 block uppercase">Units Sold</span>
                                <span className="text-sm font-bold text-white block mt-0.5">85,249</span>
                                <span className="text-[9px] text-indigo-400 block mt-0.5">▲ +8.1%</span>
                            </div>
                            <div className="bg-slate-950/40 p-3 rounded-xl border border-white/5">
                                <span className="text-[10px] text-slate-500 block uppercase">AI Confidence</span>
                                <span className="text-sm font-bold text-indigo-400 block mt-0.5">99.8%</span>
                            </div>
                        </div>

                        {/* Chart Illustration */}
                        <div className="bg-slate-950/85 p-4 rounded-xl border border-white/5 h-36 flex flex-col justify-end space-y-2">
                            <div className="flex justify-between items-end h-full px-2">
                                <div className="w-6 bg-indigo-500/20 rounded-t h-[40%]"></div>
                                <div className="w-6 bg-indigo-500/40 rounded-t h-[65%]"></div>
                                <div className="w-6 bg-indigo-500/65 rounded-t h-[50%]"></div>
                                <div className="w-6 bg-indigo-500 rounded-t h-[90%] shadow-lg shadow-indigo-500/30"></div>
                                <div className="w-6 bg-indigo-500/30 rounded-t h-[30%]"></div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Trusted By Section */}
            <section className="relative z-10 py-10 bg-slate-950/20 border-y border-white/5 text-center">
                <div className="max-w-7xl mx-auto px-6">
                    <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-6">Trusted by Forward-thinking Teams</p>
                    <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-16 opacity-55">
                        {trustedCompanies.map((comp, idx) => (
                            <span key={idx} className="text-sm font-bold tracking-wider uppercase text-slate-300">{comp}</span>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="relative z-10 py-20 bg-slate-950/30">
                <div className="max-w-7xl mx-auto px-6 space-y-12">
                    <div className="text-center max-w-2xl mx-auto space-y-3">
                        <h2 className="text-3xl font-bold text-white">How InsightFlow BI Works</h2>
                        <p className="text-slate-400 text-sm">Three simple steps to unlock deep AI business summaries.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {steps.map((step, idx) => (
                            <div key={idx} className="bg-slate-900/40 p-6 rounded-2xl border border-white/5 space-y-4">
                                <span className="text-3xl font-extrabold text-indigo-500/40 block font-mono">{step.num}</span>
                                <h3 className="text-lg font-bold text-white">{step.title}</h3>
                                <p className="text-slate-400 text-xs leading-relaxed">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Benefits & Testimonials Section */}
            <section className="relative z-10 py-20 bg-slate-950/50 border-t border-white/5">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12">

                    {/* Benefits List */}
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold text-white leading-tight">Designed for Quick, Robust Corporate Work</h2>
                        <p className="text-slate-400 text-sm">Enjoy premium features without any SQL code requirements.</p>

                        <ul className="space-y-3.5">
                            {benefits.map((benefit, idx) => (
                                <li key={idx} className="flex items-center space-x-3 text-xs text-slate-300">
                                    <div className="p-1 bg-indigo-500/20 text-indigo-400 rounded-full">
                                        <FaCheck className="text-[8px]" />
                                    </div>
                                    <span>{benefit}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Testimonials */}
                    <div className="space-y-6 flex flex-col justify-center">
                        {testimonials.map((test, idx) => (
                            <div key={idx} className="bg-slate-900/60 p-5 rounded-2xl border border-white/5 space-y-3.5">
                                <p className="text-xs italic text-slate-300">"{test.quote}"</p>
                                <div className="text-[10px] font-bold">
                                    <span className="text-white">{test.author}</span>
                                    <span className="text-slate-500"> • {test.role}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ Accordion Section */}
            <section className="relative z-10 py-20 bg-slate-950/30 border-t border-white/5">
                <div className="max-w-3xl mx-auto px-6 space-y-12">
                    <div className="text-center space-y-3">
                        <h2 className="text-3xl font-bold text-white">Frequently Asked Questions</h2>
                        <p className="text-slate-400 text-sm">Everything you need to know about files and database security.</p>
                    </div>

                    <div className="space-y-4">
                        {faqs.map((faq, idx) => (
                            <div key={idx} className="bg-slate-900/40 rounded-2xl border border-white/5 overflow-hidden">
                                <button
                                    onClick={() => toggleFaq(idx)}
                                    className="w-full p-5 text-left font-bold text-xs flex justify-between items-center text-white"
                                >
                                    <span>{faq.q}</span>
                                    <FaChevronDown className={`text-slate-500 transition-transform duration-200 ${faqOpen[idx] ? 'rotate-180' : ''}`} />
                                </button>
                                <AnimatePresence>
                                    {faqOpen[idx] && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="px-5 pb-5 text-slate-400 text-xs leading-relaxed"
                                        >
                                            {faq.a}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
};

export default HomePage;