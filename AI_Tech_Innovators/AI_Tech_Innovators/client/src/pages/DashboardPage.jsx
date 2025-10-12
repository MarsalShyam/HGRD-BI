


import React, { useState, useEffect, useRef } from 'react';
import { FaChartBar, FaUserTie, FaRegFileAlt, FaFilter, FaSyncAlt, FaDownload, FaShare, FaRobot, FaPaperPlane, FaTimes } from 'react-icons/fa';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { toPng } from 'html-to-image';
import ProfileCard from '../components/ProfileCard';
import SalesPrediction from '../components/SalesPrediction';
import DataChart from '../components/DataChart';

// Chart.js imports for optimized bundle size
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

// Animation variants for consistent orchestration
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.3,
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100
    }
  }
};

const chartVariants = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      delay: 0.5
    }
  }
};

const DashboardPage = () => {
    const [chartData, setChartData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [lastUpdated, setLastUpdated] = useState(null);
    
    // New states for enhanced features
    const [showShareOptions, setShowShareOptions] = useState(false);
    const [isBotOpen, setIsBotOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [inputMessage, setInputMessage] = useState('');
    const [isBotLoading, setIsBotLoading] = useState(false);
    const chatContainerRef = useRef(null);
    const dashboardRef = useRef(null);

    const fetchInitialReport = async () => {
        try {
            setIsLoading(true);
            setError(null);
            
            const response = await axios.post('http://localhost:3001/api/chat', { 
                query: "show sales by product" 
            });

            const data = response.data;

            if (data.type === 'chart' && data.data) {
                setChartData(data);
                setLastUpdated(new Date());
            } else {
                throw new Error('Invalid data format received');
            }
        } catch (error) {
            console.error("Error fetching dashboard data:", error);
            setError('Failed to load dashboard data. Please try refreshing.');
            setChartData(null);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchInitialReport();
    }, []);

    // Download report as PNG
    const downloadReport = async () => {
        if (dashboardRef.current === null) return;

        try {
            const dataUrl = await toPng(dashboardRef.current, { 
                quality: 0.95,
                backgroundColor: '#ffffff'
            });
            const link = document.createElement('a');
            link.download = `dashboard-report-${new Date().toISOString().split('T')[0]}.png`;
            link.href = dataUrl;
            link.click();
        } catch (err) {
            console.error('Error downloading report:', err);
            alert('Failed to download report. Please try again.');
        }
    };

    // Share via WhatsApp
    const shareViaWhatsApp = () => {
        const text = `Check out this dashboard report from ${new Date().toLocaleDateString()}`;
        const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank');
    };

    // Share via Gmail
    const shareViaGmail = () => {
        const subject = `Dashboard Report - ${new Date().toLocaleDateString()}`;
        const body = `Here is the latest dashboard report.\n\nGenerated on: ${new Date().toLocaleString()}`;
        const url = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.location.href = url;
    };

    // AI Chatbot Functions
    const sendMessage = async () => {
        if (!inputMessage.trim()) return;

        const userMessage = { 
            sender: 'user', 
            text: inputMessage,
            id: Date.now() 
        };
        
        setMessages(prev => [...prev, userMessage]);
        setInputMessage('');
        setIsBotLoading(true);

        try {
            // Use your existing backend API for chatbot responses
            const response = await axios.post('http://localhost:3001/api/chat', { 
                query: inputMessage,
                context: 'dashboard_chat' // Add context for the assistant
            });

            const botMessage = { 
                sender: 'bot', 
                text: response.data.response || response.data.message || "I received your message but couldn't process it properly.",
                id: Date.now() + 1
            };
            
            setMessages(prev => [...prev, botMessage]);
        } catch (error) {
            console.error("Error sending message to bot:", error);
            const errorMessage = { 
                sender: 'bot', 
                text: "Sorry, I'm having trouble connecting to the backend service. Please try again later.",
                id: Date.now() + 1,
                isError: true
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsBotLoading(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    };

    // Auto-scroll chat to bottom
    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [messages]);

    // Enhanced pie chart data with better colors and configuration
    const pieData = chartData ? {
        labels: chartData.data.map(item => item.label),
        datasets: [{
            label: chartData.chartData.metric,
            data: chartData.data.map(item => item.value),
            backgroundColor: [
                'rgba(79, 70, 229, 0.8)', // Indigo
                'rgba(249, 115, 22, 0.8)', // Orange
                'rgba(34, 197, 94, 0.8)',  // Green
                'rgba(236, 72, 153, 0.8)', // Pink
                'rgba(139, 92, 246, 0.8)', // Purple
                'rgba(14, 165, 233, 0.8)', // Sky blue
            ],
            borderColor: '#ffffff',
            borderWidth: 3,
            hoverBorderWidth: 4,
            hoverOffset: 8,
        }],
    } : null;

    // Enhanced chart options with better animations
    const pieOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    padding: 20,
                    usePointStyle: true,
                    font: {
                        size: 11,
                        family: "'Inter', sans-serif"
                    }
                }
            },
            tooltip: {
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                titleColor: '#1f2937',
                bodyColor: '#374151',
                borderColor: '#e5e7eb',
                borderWidth: 1,
                cornerRadius: 8,
                displayColors: true,
                callbacks: {
                    label: function(context) {
                        const label = context.label || '';
                        const value = context.parsed;
                        const total = context.dataset.data.reduce((a, b) => a + b, 0);
                        const percentage = Math.round((value / total) * 100);
                        return `${label}: ${value} (${percentage}%)`;
                    }
                }
            }
        },
        animation: {
            animateScale: true,
            animateRotate: true,
            duration: 2000,
            easing: 'easeOutQuart'
        }
    };

    return (
        <motion.main 
            className="flex-1 p-6 bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
        >
            {/* Header Section with Refresh Controls */}
            <motion.div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4" variants={itemVariants}>
                <div className="flex items-center">
                    <motion.div 
                        className="p-3 bg-white rounded-xl shadow-lg mr-4"
                        whileHover={{ scale: 1.05, rotate: 5 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <FaChartBar className="text-2xl text-indigo-600" />
                    </motion.div>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Executive Dashboard</h1>
                        <p className="text-gray-600 mt-1">Real-time business insights and analytics</p>
                    </div>
                </div>
                
                <div className="flex gap-3">
                    {/* Download Button */}
                    <motion.button
                        className="flex items-center gap-2 px-4 py-2 bg-white text-gray-700 rounded-lg shadow-md hover:shadow-lg border border-gray-200 transition-all"
                        onClick={downloadReport}
                        disabled={isLoading}
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <FaDownload className="text-gray-600" />
                        <span>Download</span>
                    </motion.button>

                    {/* Share Button with Dropdown */}
                    <div className="relative">
                        <motion.button
                            className="flex items-center gap-2 px-4 py-2 bg-white text-gray-700 rounded-lg shadow-md hover:shadow-lg border border-gray-200 transition-all"
                            onClick={() => setShowShareOptions(!showShareOptions)}
                            whileHover={{ scale: 1.02, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <FaShare className="text-gray-600" />
                            <span>Share</span>
                        </motion.button>

                        <AnimatePresence>
                            {showShareOptions && (
                                <motion.div 
                                    className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 z-10"
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                >
                                    <button 
                                        className="w-full text-left px-4 py-3 hover:bg-gray-50 rounded-t-lg flex items-center gap-3"
                                        onClick={shareViaWhatsApp}
                                    >
                                        <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                                            <span className="text-white text-xs">WA</span>
                                        </div>
                                        <span>Share via WhatsApp</span>
                                    </button>
                                    <button 
                                        className="w-full text-left px-4 py-3 hover:bg-gray-50 rounded-b-lg flex items-center gap-3"
                                        onClick={shareViaGmail}
                                    >
                                        <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                                            <span className="text-white text-xs">G</span>
                                        </div>
                                        <span>Share via Gmail</span>
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <motion.button
                        className="flex items-center gap-2 px-4 py-2 bg-white text-gray-700 rounded-lg shadow-md hover:shadow-lg border border-gray-200 transition-all"
                        onClick={fetchInitialReport}
                        disabled={isLoading}
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <FaSyncAlt className={`text-gray-600 ${isLoading ? 'animate-spin' : ''}`} />
                        <span>{isLoading ? 'Refreshing...' : 'Refresh Data'}</span>
                    </motion.button>
                </div>
            </motion.div>

            {/* Main dashboard content wrapped for screenshot */}
            <div ref={dashboardRef}>
                {/* Stats Grid */}
                <motion.div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8" variants={containerVariants}>
                    <motion.div variants={itemVariants}>
                        <ProfileCard />
                    </motion.div>
                    <motion.div className="lg:col-span-2" variants={itemVariants}>
                        <SalesPrediction />
                    </motion.div>
                </motion.div>

                {/* Main Report Section */}
                <motion.section 
                    className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden"
                    variants={itemVariants}
                    layout
                >
                    {/* Section Header with Enhanced UI */}
                    <motion.div 
                        className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-6 border-b border-gray-200 bg-gradient-to-r from-indigo-50 to-white"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <div className="flex items-center mb-4 sm:mb-0">
                            <div className="p-2 bg-indigo-100 rounded-lg mr-3">
                                <FaRegFileAlt className="text-indigo-600 text-lg" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900">Full Sales Report</h2>
                                <div className="flex items-center gap-4 mt-1">
                                    <span className="text-sm text-gray-600">
                                        {lastUpdated ? `Last updated: ${lastUpdated.toLocaleTimeString()}` : 'Data not loaded'}
                                    </span>
                                    {error && (
                                        <span className="text-sm text-red-500 bg-red-50 px-2 py-1 rounded">
                                            {error}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                        
                        <motion.div 
                            className="flex items-center gap-2"
                            whileHover={{ scale: 1.05 }}
                        >
                            <FaFilter className="text-gray-400" />
                            <span className="text-sm text-gray-600">Filters</span>
                        </motion.div>
                    </motion.div>

                    {/* Chart Content Area */}
                    <div className="p-6">
                        <AnimatePresence mode="wait">
                            {isLoading ? (
                                <motion.div 
                                    key="loading"
                                    className="flex flex-col items-center justify-center p-12 text-gray-500"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                >
                                    <motion.div 
                                        className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full mb-4"
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                    />
                                    <p className="text-lg">Loading your dashboard data...</p>
                                    <p className="text-sm mt-2">Fetching latest insights</p>
                                </motion.div>
                            ) : error ? (
                                <motion.div 
                                    key="error"
                                    className="text-center p-12 bg-red-50 rounded-xl"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                >
                                    <div className="text-red-500 text-4xl mb-4">⚠️</div>
                                    <h3 className="text-xl font-semibold text-red-700 mb-2">Data Load Error</h3>
                                    <p className="text-red-600 mb-4">{error}</p>
                                    <motion.button
                                        className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                                        onClick={fetchInitialReport}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        Try Again
                                    </motion.button>
                                </motion.div>
                            ) : (
                                <motion.div 
                                    key="content"
                                    className="grid md:grid-cols-2 gap-8"
                                    variants={containerVariants}
                                    initial="hidden"
                                    animate="visible"
                                >
                                    {/* Bar Chart Section */}
                                    <motion.div 
                                        className="h-[400px] bg-gray-50 rounded-xl p-4 border border-gray-200"
                                        variants={chartVariants}
                                    >
                                        <h3 className="text-xl font-semibold mb-4 text-gray-800 flex items-center">
                                            <span className="w-2 h-6 bg-indigo-600 rounded mr-2"></span>
                                            Sales by Region (Bar)
                                        </h3>
                                        <div className="h-[calc(100%-3rem)]">
                                            <DataChart 
                                                data={chartData.data} 
                                                chartData={{ 
                                                    type: 'Region', 
                                                    metric: 'SalesAmount', 
                                                    title: 'Total Sales by Region' 
                                                }} 
                                            />
                                        </div>
                                    </motion.div>

                                    {/* Pie Chart Section */}
                                    <motion.div 
                                        className="h-[400px] bg-gray-50 rounded-xl p-4 border border-gray-200 flex flex-col"
                                        variants={chartVariants}
                                    >
                                        <h3 className="text-xl font-semibold mb-4 text-gray-800 flex items-center">
                                            <span className="w-2 h-6 bg-orange-500 rounded mr-2"></span>
                                            Sales by Product (Pie)
                                        </h3>
                                        <div className="flex-1 flex items-center justify-center">
                                            {pieData ? (
                                                <div className="w-full h-full max-w-md">
                                                    <Pie data={pieData} options={pieOptions} />
                                                </div>
                                            ) : (
                                                <div className="text-gray-500 text-center">
                                                    No chart data available
                                                </div>
                                            )}
                                        </div>
                                    </motion.div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.section>
            </div>

            {/* AI Assistant Bot */}
            <div className="fixed bottom-6 right-6 z-50">
                <AnimatePresence>
                    {isBotOpen && (
                        <motion.div 
                            className="mb-4 w-80 h-96 bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col"
                            initial={{ opacity: 0, y: 20, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.9 }}
                        >
                            {/* Chat Header */}
                            <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-t-2xl">
                                <div className="flex justify-between items-center">
                                    <div className="flex items-center gap-2">
                                        <FaRobot className="text-lg" />
                                        <h3 className="font-semibold">Dashboard Assistant</h3>
                                    </div>
                                    <button 
                                        onClick={() => setIsBotOpen(false)}
                                        className="p-1 hover:bg-white hover:bg-opacity-20 rounded-full transition-colors"
                                    >
                                        <FaTimes />
                                    </button>
                                </div>
                                <p className="text-sm text-indigo-100 mt-1">Ask me about your data</p>
                            </div>

                            {/* Chat Messages */}
                            <div 
                                ref={chatContainerRef}
                                className="flex-1 p-4 overflow-y-auto bg-gray-50"
                            >
                                {messages.length === 0 ? (
                                    <div className="text-center text-gray-500 h-full flex items-center justify-center">
                                        <div>
                                            <FaRobot className="text-4xl text-gray-300 mx-auto mb-2" />
                                            <p>Hello! I can help you analyze your dashboard data.</p>
                                            <p className="text-sm mt-2">Try asking about sales trends or specific metrics.</p>
                                        </div>
                                    </div>
                                ) : (
                                    messages.map((message) => (
                                        <motion.div 
                                            key={message.id}
                                            className={`mb-3 ${message.sender === 'user' ? 'text-right' : ''}`}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                        >
                                            <div 
                                                className={`inline-block max-w-[80%] p-3 rounded-2xl ${
                                                    message.sender === 'user' 
                                                        ? 'bg-indigo-500 text-white rounded-br-none' 
                                                        : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none'
                                                } ${message.isError ? 'bg-red-100 border-red-300 text-red-800' : ''}`}
                                            >
                                                {message.text}
                                            </div>
                                        </motion.div>
                                    ))
                                )}
                                {isBotLoading && (
                                    <div className="mb-3">
                                        <div className="inline-block max-w-[80%] p-3 rounded-2xl bg-white border border-gray-200 text-gray-800 rounded-bl-none">
                                            <div className="flex gap-1">
                                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Chat Input */}
                            <div className="p-4 border-t border-gray-200 bg-white rounded-b-2xl">
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        value={inputMessage}
                                        onChange={(e) => setInputMessage(e.target.value)}
                                        onKeyPress={handleKeyPress}
                                        placeholder="Ask about your data..."
                                        className="flex-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                        disabled={isBotLoading}
                                    />
                                    <motion.button
                                        onClick={sendMessage}
                                        disabled={!inputMessage.trim() || isBotLoading}
                                        className="p-2 bg-indigo-500 text-white rounded-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
                                        whileHover={{ scale: !inputMessage.trim() || isBotLoading ? 1 : 1.05 }}
                                        whileTap={{ scale: !inputMessage.trim() || isBotLoading ? 1 : 0.95 }}
                                    >
                                        <FaPaperPlane />
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Chat Toggle Button */}
                <motion.button
                    onClick={() => setIsBotOpen(!isBotOpen)}
                    className="w-14 h-14 bg-indigo-500 text-white rounded-full shadow-lg flex items-center justify-center"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                >
                    {isBotOpen ? <FaTimes /> : <FaRobot />}
                </motion.button>
            </div>

            {/* Footer Status Bar */}
            <motion.footer 
                className="mt-8 text-center text-gray-500 text-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
            >
                <p>Dashboard updated in real-time • All data is confidential and proprietary</p>
            </motion.footer>
        </motion.main>
    );
};

export default DashboardPage;