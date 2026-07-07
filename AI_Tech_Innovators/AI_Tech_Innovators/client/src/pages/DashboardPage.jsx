import React, { useState, useEffect, useRef } from 'react';
import { FaChartBar, FaRegFileAlt, FaFilter, FaSyncAlt, FaDownload, FaShare, FaRobot, FaPaperPlane, FaTimes, FaDatabase } from 'react-icons/fa';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { toPng } from 'html-to-image';
import ProfileCard from '../components/ProfileCard';
import SalesPrediction from '../components/SalesPrediction';
import DataChart from '../components/DataChart';
import DatasetInfoPanel from '../components/DatasetInfoPanel';

// Chart.js imports
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.2,
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 100 }
  }
};

const chartVariants = {
  hidden: { scale: 0.95, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { type: "spring", stiffness: 100, delay: 0.3 }
  }
};

const DashboardPage = () => {
    const [chartData, setChartData] = useState(null);
    const [datasetMeta, setDatasetMeta] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [lastUpdated, setLastUpdated] = useState(null);
    const [refreshTrigger, setRefreshTrigger] = useState(0);
    
    const [showShareOptions, setShowShareOptions] = useState(false);
    const [isBotOpen, setIsBotOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [inputMessage, setInputMessage] = useState('');
    const [isBotLoading, setIsBotLoading] = useState(false);
    const chatContainerRef = useRef(null);
    const dashboardRef = useRef(null);

    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

    const fetchInitialReport = async () => {
        try {
            setIsLoading(true);
            setError(null);
            const token = localStorage.getItem('userToken');
            
            // 1. Fetch metadata first to know the column names
            const metaResponse = await axios.get(`${API_URL}/api/dataset-info`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            let query = "show sales by product"; // default fallback
            let activeMeta = null;

            if (metaResponse.data && metaResponse.data.hasDataset) {
                activeMeta = metaResponse.data.meta;
                setDatasetMeta(activeMeta);
                
                const stringCols = activeMeta.columns.filter(c => c.type === 'string');
                const numCols = activeMeta.columns.filter(c => c.type === 'number');
                
                if (stringCols.length > 0 && numCols.length > 0) {
                    // Query for the first string and first numeric columns dynamically
                    query = `show ${numCols[0].name} by ${stringCols[0].name}`;
                }
            } else {
                setDatasetMeta(null);
                setError('No active dataset found. Please upload a CSV file in the Upload page.');
                setIsLoading(false);
                return;
            }

            // 2. Fetch the dynamically selected report
            const response = await axios.post(`${API_URL}/api/chat`, { 
                query 
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            const data = response.data;

            if (data.type === 'chart' && data.data) {
                setChartData(data);
                setLastUpdated(new Date());
            } else {
                setError(data.message || 'Failed to analyze columns. Make sure CSV has valid rows.');
            }
        } catch (error) {
            console.error("Error fetching dashboard data:", error);
            setError('Failed to connect to HGRD BI services. Check server connection.');
            setChartData(null);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchInitialReport();
    }, [refreshTrigger]);

    // Download report as PNG
    const downloadReport = async () => {
        if (dashboardRef.current === null) return;
        try {
            const dataUrl = await toPng(dashboardRef.current, { 
                quality: 0.95,
                backgroundColor: '#0a0b10'
            });
            const link = document.createElement('a');
            link.download = `hgrd-report-${new Date().toISOString().split('T')[0]}.png`;
            link.href = dataUrl;
            link.click();
        } catch (err) {
            console.error('Error downloading report:', err);
        }
    };

    const shareViaWhatsApp = () => {
        const text = `HGRD BI Report for dataset: ${datasetMeta?.fileName || 'Business Data'}`;
        const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank');
    };

    const shareViaGmail = () => {
        const subject = `HGRD BI Report - ${datasetMeta?.fileName || 'Business Data'}`;
        const body = `Automated analysis summary generated on: ${new Date().toLocaleString()}`;
        const url = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.location.href = url;
    };

    // Assistant Bot Chat
    const sendMessage = async () => {
        if (!inputMessage.trim()) return;

        const userMessage = { sender: 'user', text: inputMessage, id: Date.now() };
        setMessages(prev => [...prev, userMessage]);
        setInputMessage('');
        setIsBotLoading(true);

        try {
            const response = await axios.post(`${API_URL}/api/chat`, { 
                query: inputMessage
            }, {
                headers: { Authorization: `Bearer ${localStorage.getItem('userToken')}` }
            });

            const botMessage = { 
                sender: 'bot', 
                text: response.data.message || "Processed successfully.",
                id: Date.now() + 1
            };
            setMessages(prev => [...prev, botMessage]);
        } catch (error) {
            console.error("Error sending message to bot:", error);
            setMessages(prev => [...prev, { 
                sender: 'bot', 
                text: "Failed to fetch response. Make sure backend is running.",
                id: Date.now() + 1,
                isError: true 
            }]);
        } finally {
            setIsBotLoading(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') sendMessage();
    };

    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [messages]);

    // Construct Pie Chart Data
    const pieData = chartData ? {
        labels: chartData.data.slice(0, 6).map(item => item.label),
        datasets: [{
            label: chartData.chartData.metric,
            data: chartData.data.slice(0, 6).map(item => item.value),
            backgroundColor: [
                'rgba(99, 102, 241, 0.8)',  // Indigo
                'rgba(139, 92, 246, 0.8)',  // Purple
                'rgba(59, 130, 246, 0.8)',  // Blue
                'rgba(16, 185, 129, 0.8)',  // Emerald
                'rgba(245, 158, 11, 0.8)',  // Amber
                'rgba(239, 68, 68, 0.8)',   // Rose
            ],
            borderColor: '#0f111a',
            borderWidth: 2,
        }],
    } : null;

    const pieOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    color: '#9ca3af',
                    font: { size: 10, family: 'Inter' },
                    usePointStyle: true,
                }
            },
            tooltip: {
                backgroundColor: '#11131e',
                titleColor: '#ffffff',
                bodyColor: '#cbd5e1',
                borderColor: 'rgba(255,255,255,0.1)',
                borderWidth: 1,
            }
        }
    };

    return (
        <motion.main 
            className="flex-1 p-6 bg-[#0a0b10] text-slate-100 min-h-screen relative overflow-hidden"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
        >
            {/* Background Orbs */}
            <div className="glow-orb w-[500px] h-[500px] bg-indigo-500/5 top-[-10%] left-[-10%]"></div>
            
            {/* Dashboard Header */}
            <motion.div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4 relative z-10" variants={itemVariants}>
                <div>
                    <h1 className="text-3xl font-extrabold text-white flex items-center space-x-2">
                        <span>Executive Dashboard</span>
                    </h1>
                    <p className="text-slate-400 mt-1 text-sm">Real-time dynamic insights and data visualizations</p>
                </div>
                
                <div className="flex flex-wrap gap-2.5">
                    <motion.button
                        className="flex items-center gap-2 px-4 py-2 bg-slate-900 rounded-xl shadow-md border border-white/10 hover:border-white/20 transition-all text-xs font-semibold text-slate-200"
                        onClick={downloadReport}
                        disabled={isLoading}
                        whileHover={{ scale: 1.02, y: -1 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <FaDownload className="text-slate-400" />
                        <span>Download Report</span>
                    </motion.button>

                    <div className="relative">
                        <motion.button
                            className="flex items-center gap-2 px-4 py-2 bg-slate-900 rounded-xl shadow-md border border-white/10 hover:border-white/20 transition-all text-xs font-semibold text-slate-200"
                            onClick={() => setShowShareOptions(!showShareOptions)}
                            whileHover={{ scale: 1.02, y: -1 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <FaShare className="text-slate-400" />
                            <span>Share</span>
                        </motion.button>

                        <AnimatePresence>
                            {showShareOptions && (
                                <motion.div 
                                    className="absolute right-0 mt-2 w-48 bg-slate-900 rounded-xl shadow-2xl border border-white/10 z-50 text-xs py-1"
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                >
                                    <button 
                                        className="w-full text-left px-4 py-2.5 hover:bg-slate-800 flex items-center gap-2 text-slate-300"
                                        onClick={shareViaWhatsApp}
                                    >
                                        <span className="text-emerald-400">🟢</span>
                                        <span>WhatsApp</span>
                                    </button>
                                    <button 
                                        className="w-full text-left px-4 py-2.5 hover:bg-slate-800 flex items-center gap-2 text-slate-300"
                                        onClick={shareViaGmail}
                                    >
                                        <span className="text-red-400">✉️</span>
                                        <span>Gmail</span>
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <motion.button
                        className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg shadow-indigo-500/10 transition-all text-xs font-semibold"
                        onClick={() => setRefreshTrigger(prev => prev + 1)}
                        disabled={isLoading}
                        whileHover={{ scale: 1.02, y: -1 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <FaSyncAlt className={`${isLoading ? 'animate-spin' : ''}`} />
                        <span>{isLoading ? 'Syncing...' : 'Sync Data'}</span>
                    </motion.button>
                </div>
            </motion.div>

            {/* Dashboard Content Container */}
            <div ref={dashboardRef} className="space-y-8 relative z-10">
                
                {/* Profile Card & Dataset Sidebar / Predictive Stats */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-1 space-y-6">
                        <ProfileCard />
                        <DatasetInfoPanel refreshTrigger={refreshTrigger} />
                    </div>
                    <div className="lg:col-span-2">
                        <SalesPrediction />
                    </div>
                </div>

                {/* Data Report Section */}
                <motion.section 
                    className="glass-panel rounded-2xl border border-white/10 shadow-2xl overflow-hidden"
                    variants={itemVariants}
                >
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-6 border-b border-white/5 bg-slate-900/40">
                        <div className="flex items-center mb-4 sm:mb-0">
                            <div className="p-2.5 bg-indigo-500/10 border border-indigo-500/20 rounded-xl mr-3 text-indigo-400">
                                <FaRegFileAlt className="text-lg" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-white">Dynamic AI Aggregations</h2>
                                <p className="text-slate-400 text-xs mt-1">
                                    {lastUpdated ? `Auto-generated metrics: Last synced ${lastUpdated.toLocaleTimeString()}` : 'Data not synchronized'}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="p-6">
                        <AnimatePresence mode="wait">
                            {isLoading ? (
                                <div className="flex flex-col items-center justify-center p-16 text-slate-400">
                                    <div className="w-10 h-10 border-2 border-indigo-500/30 border-t-indigo-500 rounded-full mb-3 animate-spin"></div>
                                    <p className="text-xs">Analyzing columns and querying model insights...</p>
                                </div>
                            ) : error ? (
                                <div className="text-center p-12 bg-slate-900/30 rounded-xl border border-white/5">
                                    <p className="text-sm text-slate-400 mb-4">{error}</p>
                                    <motion.button
                                        className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold"
                                        onClick={() => setRefreshTrigger(prev => prev + 1)}
                                        whileHover={{ scale: 1.05 }}
                                    >
                                        Try Syncing
                                    </motion.button>
                                </div>
                            ) : (
                                <motion.div 
                                    className="grid grid-cols-1 lg:grid-cols-2 gap-8"
                                    variants={containerVariants}
                                    initial="hidden"
                                    animate="visible"
                                >
                                    {/* Bar Chart Panel */}
                                    <motion.div className="bg-slate-900/30 rounded-xl p-4 border border-white/5 h-[360px]" variants={chartVariants}>
                                        <h3 className="text-sm font-semibold mb-3 text-slate-200 flex items-center">
                                            <span className="w-1.5 h-4 bg-indigo-500 rounded mr-2"></span>
                                            <span>{chartData?.chartData?.title || 'Data distribution (Bar)'}</span>
                                        </h3>
                                        <div className="h-[calc(100%-2.5rem)]">
                                            <DataChart data={chartData.data} chartData={chartData.chartData} />
                                        </div>
                                    </motion.div>

                                    {/* Pie Chart Panel */}
                                    <motion.div className="bg-slate-900/30 rounded-xl p-4 border border-white/5 h-[360px] flex flex-col" variants={chartVariants}>
                                        <h3 className="text-sm font-semibold mb-3 text-slate-200 flex items-center">
                                            <span className="w-1.5 h-4 bg-purple-500 rounded mr-2"></span>
                                            <span>Proportional Share (Pie)</span>
                                        </h3>
                                        <div className="flex-1 flex items-center justify-center relative">
                                            {pieData ? (
                                                <div className="w-full h-full max-h-[260px] relative z-10">
                                                    <Pie data={pieData} options={pieOptions} />
                                                </div>
                                            ) : (
                                                <p className="text-xs text-slate-500">Proportion details unavailable</p>
                                            )}
                                        </div>
                                    </motion.div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.section>
            </div>

            {/* AI Assistant Chatbot Overlay */}
            <div className="fixed bottom-6 right-6 z-50">
                <AnimatePresence>
                    {isBotOpen && (
                        <motion.div 
                            className="mb-4 w-80 h-96 bg-slate-950/95 border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden backdrop-blur-xl"
                            initial={{ opacity: 0, y: 20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        >
                            {/* Header */}
                            <div className="p-4 border-b border-white/10 bg-slate-900 flex justify-between items-center">
                                <div className="flex items-center gap-2">
                                    <FaRobot className="text-indigo-400" />
                                    <div>
                                        <h3 className="font-bold text-xs text-slate-200">Dashboard Assistant</h3>
                                        <p className="text-[10px] text-slate-400">Context: {datasetMeta?.fileName || 'No Dataset'}</p>
                                    </div>
                                </div>
                                <button onClick={() => setIsBotOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                                    <FaTimes className="text-xs" />
                                </button>
                            </div>

                            {/* Chat messages */}
                            <div ref={chatContainerRef} className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-900/30 text-xs">
                                {messages.length === 0 ? (
                                    <div className="text-center text-slate-500 h-full flex flex-col justify-center items-center space-y-2">
                                        <FaRobot className="text-2xl text-slate-600 animate-pulse" />
                                        <p>I can answer questions regarding columns and details loaded in your active dataset.</p>
                                    </div>
                                ) : (
                                    messages.map((m) => (
                                        <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                            <div className={`p-3 rounded-xl max-w-[85%] leading-relaxed ${
                                                m.sender === 'user' 
                                                    ? 'bg-indigo-600 text-white rounded-tr-none' 
                                                    : 'bg-slate-900 border border-white/5 text-slate-200 rounded-tl-none'
                                            }`}>
                                                {m.text}
                                            </div>
                                        </div>
                                    ))
                                )}
                                {isBotLoading && (
                                    <div className="flex justify-start">
                                        <div className="bg-slate-900 border border-white/5 p-3 rounded-xl rounded-tl-none flex space-x-1 items-center">
                                            <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></div>
                                            <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                            <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Chat input */}
                            <div className="p-3 border-t border-white/10 bg-slate-950">
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        value={inputMessage}
                                        onChange={(e) => setInputMessage(e.target.value)}
                                        onKeyPress={handleKeyPress}
                                        placeholder="Ask a question..."
                                        className="flex-1 px-3 py-2 bg-slate-900 border border-white/5 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                                        disabled={isBotLoading}
                                    />
                                    <button
                                        onClick={sendMessage}
                                        disabled={!inputMessage.trim() || isBotLoading}
                                        className="p-2 bg-indigo-600 text-white rounded-xl disabled:bg-slate-800 disabled:text-slate-500 transition-colors"
                                    >
                                        <FaPaperPlane className="text-xs" />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <motion.button
                    onClick={() => setIsBotOpen(!isBotOpen)}
                    className="w-12 h-12 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full shadow-lg flex items-center justify-center"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    {isBotOpen ? <FaTimes /> : <FaRobot />}
                </motion.button>
            </div>
        </motion.main>
    );
};

export default DashboardPage;