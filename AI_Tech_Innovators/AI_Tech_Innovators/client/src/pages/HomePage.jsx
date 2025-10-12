// HomePage.jsx - ENHANCED WITH SLIDER AND PROFESSIONAL DESIGN
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaBrain, FaChartArea, FaBolt, FaRocket, FaSync, FaChevronLeft, FaChevronRight, FaShieldAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const featureVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const slideVariants = {
    enter: (direction) => ({
        x: direction > 0 ? 1000 : -1000,
        opacity: 0
    }),
    center: {
        zIndex: 1,
        x: 0,
        opacity: 1
    },
    exit: (direction) => ({
        zIndex: 0,
        x: direction < 0 ? 1000 : -1000,
        opacity: 0
    })
};

const slides = [
    {
        id: 1,
        title: "AI-Powered Business Intelligence",
        description: "Transform raw data into actionable insights with our advanced natural language processing",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
        color: "from-blue-600 to-indigo-700"
    },
    {
        id: 2,
        title: "Real-Time Data Visualization",
        description: "Create stunning interactive dashboards and charts in seconds, not hours",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
        color: "from-purple-600 to-pink-700"
    },
    {
        id: 3,
        title: "Enterprise-Grade Security",
        description: "Bank-level security protocols to keep your business data safe and compliant",
        image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
        color: "from-green-600 to-teal-700"
    }
];

const HomePage = () => {
    const { user } = useAuth();
    const targetRoute = user ? "/app" : "/signin";
    const [[page, direction], setPage] = useState([0, 0]);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);

    const slideIndex = page % slides.length;

    const paginate = (newDirection) => {
        setIsAutoPlaying(false);
        setPage([page + newDirection, newDirection]);
        setTimeout(() => setIsAutoPlaying(true), 5000);
    };

    useEffect(() => {
        if (!isAutoPlaying) return;
        
        const interval = setInterval(() => {
            paginate(1);
        }, 5000);

        return () => clearInterval(interval);
    }, [isAutoPlaying, page]);

    return (
        <main className="flex-1 bg-gradient-to-br from-gray-50 to-indigo-50">
            {/* Hero Slider Section */}
            <section className="relative h-screen overflow-hidden">
                <motion.div
                    key={page}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                        x: { type: "spring", stiffness: 300, damping: 30 },
                        opacity: { duration: 0.2 }
                    }}
                    className="absolute inset-0"
                >
                    <div className={`absolute inset-0 bg-gradient-to-r ${slides[slideIndex].color} opacity-40`}></div>
                    <img 
                        src={slides[slideIndex].image} 
                        alt={slides[slideIndex].title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40"></div>
                </motion.div>

                {/* Slide Content */}
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-6xl mx-auto px-6 text-center text-white">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <span className="text-sm font-semibold text-indigo-200 uppercase tracking-widest mb-4 block bg-white/10 px-4 py-2 rounded-full inline-block">
                                ENTERPRISE AI SOLUTIONS
                            </span>
                            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                                {slides[slideIndex].title}
                            </h1>
                            <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-3xl mx-auto leading-relaxed">
                                {slides[slideIndex].description}
                            </p>
                            <Link 
                                to={targetRoute}
                                className="group bg-white text-gray-900 text-lg font-bold px-12 py-4 rounded-full hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:shadow-3xl inline-flex items-center space-x-3 transform hover:-translate-y-1"
                            >
                                <FaRocket className="mr-2 group-hover:scale-110 transition-transform duration-300" />
                                <span>{user ? "Launch Dashboard" : "Start Free Trial"}</span>
                            </Link>
                        </motion.div>
                    </div>
                </div>

                {/* Slider Controls */}
                <button 
                    onClick={() => paginate(-1)}
                    className="absolute left-6 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 text-white p-4 rounded-full transition-all duration-200 backdrop-blur-sm"
                >
                    <FaChevronLeft />
                </button>
                <button 
                    onClick={() => paginate(1)}
                    className="absolute right-6 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 text-white p-4 rounded-full transition-all duration-200 backdrop-blur-sm"
                >
                    <FaChevronRight />
                </button>

                {/* Slider Indicators */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-3">
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => {
                                const direction = index > slideIndex ? 1 : -1;
                                setPage([index, direction]);
                            }}
                            className={`w-3 h-3 rounded-full transition-all duration-300 ${
                                index === slideIndex 
                                    ? 'bg-white w-8' 
                                    : 'bg-white/50 hover:bg-white/80'
                            }`}
                        />
                    ))}
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-amber-100">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="p-6"
                        >
                            <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">99.9%</div>
                            <div className="text-gray-600 font-medium">Uptime SLA</div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="p-6"
                        >
                            <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">2.5s</div>
                            <div className="text-gray-600 font-medium">Avg Response Time</div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="p-6"
                        >
                            <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">500+</div>
                            <div className="text-gray-600 font-medium">Enterprise Clients</div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="p-6"
                        >
                            <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">24/7</div>
                            <div className="text-gray-600 font-medium">AI Support</div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-gradient-to-br from-gray-900 to-indigo-900">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                            Enterprise-Grade AI Capabilities
                        </h2>
                        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                            Transform your business intelligence with our comprehensive suite of AI-powered tools and analytics
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: FaBrain,
                                title: "Predictive Analytics",
                                description: "Advanced machine learning models forecast trends and identify opportunities with 95% accuracy",
                                features: ["Sales Forecasting", "Market Trend Analysis", "Risk Assessment"]
                            },
                            {
                                icon: FaChartArea,
                                title: "Real-Time Dashboards",
                                description: "Interactive visualizations that update in real-time with automated insights and alerts",
                                features: ["Live Data Streams", "Custom Metrics", "Automated Reporting"]
                            },
                            {
                                icon: FaShieldAlt,
                                title: "Secure Infrastructure",
                                description: "Enterprise-grade security with end-to-end encryption and compliance certifications",
                                features: ["SOC 2 Certified", "GDPR Compliant", "Bank-Level Security"]
                            }
                        ].map((feature, index) => (
                            <motion.div
                                key={feature.title}
                                className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:border-indigo-400/30 transition-all duration-300 group hover:transform hover:-translate-y-2"
                                variants={featureVariants}
                                initial="hidden"
                                whileInView="visible"
                                transition={{ delay: index * 0.2 }}
                                viewport={{ once: true }}
                            >
                                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                    <feature.icon className="text-white text-2xl" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                                <p className="text-gray-300 mb-6 leading-relaxed">{feature.description}</p>
                                <ul className="space-y-2">
                                    {feature.features.map((item, idx) => (
                                        <li key={idx} className="flex items-center text-gray-300 text-sm">
                                            <FaBolt className="text-indigo-400 mr-3 text-xs" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-700">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                            Ready to Transform Your Business?
                        </h2>
                        <p className="text-xl text-indigo-100 mb-10 max-w-2xl mx-auto">
                            Join thousands of enterprises that trust HGRD BI for their data intelligence needs
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <Link 
                                to={targetRoute}
                                className="bg-white text-indigo-600 text-lg font-bold px-8 py-4 rounded-full hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:shadow-3xl inline-flex items-center space-x-3 transform hover:-translate-y-1"
                            >
                                <FaRocket className="mr-2" />
                                <span>{user ? "Go to Dashboard" : "Start Free Trial"}</span>
                            </Link>
                            <Link 
                                to="/contact"
                                className="border-2 border-white text-white text-lg font-bold px-8 py-4 rounded-full hover:bg-white hover:text-indigo-600 transition-all duration-300 inline-flex items-center space-x-3"
                            >
                                <span>Schedule Demo</span>
                            </Link>
                        </div>
                        <p className="text-indigo-200 text-sm mt-6">
                            No credit card required • 30-day free trial • Setup in minutes
                        </p>
                    </motion.div>
                </div>
            </section>
        </main>
    );
};

export default HomePage;