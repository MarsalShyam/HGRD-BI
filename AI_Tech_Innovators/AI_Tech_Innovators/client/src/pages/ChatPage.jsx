import React, { useState, useRef, useEffect } from 'react';
import { FaPaperPlane, FaChartBar, FaLightbulb, FaSignOutAlt, FaUser, FaRobot, FaRegLightbulb, FaRegChartBar, FaHistory } from 'react-icons/fa';
import axios from 'axios';
import ChatBubble from '../components/ChatBubble'; 
import TypingIndicator from '../components/TypingIndicator';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import DatasetInfoPanel from '../components/DatasetInfoPanel';

const ChatPage = () => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [datasetMeta, setDatasetMeta] = useState(null);
    const [suggestions, setSuggestions] = useState([]);
    const [refreshTrigger, setRefreshTrigger] = useState(0);
    const chatWindowRef = useRef(null);
    const { user, signOut } = useAuth();

    const API_URL = `${import.meta.env.VITE_API_URL || 'http://localhost:3001'}/api/chat`;
    const META_URL = `${import.meta.env.VITE_API_URL || 'http://localhost:3001'}/api/dataset-info`;

    // Fetch dataset meta to build dynamic suggested queries
    useEffect(() => {
        const fetchMeta = async () => {
            try {
                const response = await axios.get(META_URL, {
                    headers: { Authorization: `Bearer ${localStorage.getItem('userToken')}` }
                });
                if (response.data && response.data.hasDataset) {
                    setDatasetMeta(response.data.meta);
                } else {
                    setDatasetMeta(null);
                }
            } catch (err) {
                console.error("Error fetching dataset metadata in Chat:", err);
            }
        };
        fetchMeta();
    }, [refreshTrigger]);

    // Generate dynamic suggestions based on loaded columns
    useEffect(() => {
        if (datasetMeta) {
            const stringCols = datasetMeta.columns.filter(c => c.type === 'string');
            const numCols = datasetMeta.columns.filter(c => c.type === 'number');

            const dynamicSuggestions = [];
            if (stringCols.length > 0 && numCols.length > 0) {
                dynamicSuggestions.push(`Show total ${numCols[0].name} by ${stringCols[0].name}`);
                if (stringCols.length > 1) {
                    dynamicSuggestions.push(`Compare ${numCols[0].name} across different ${stringCols[1].name}s`);
                }
                if (numCols.length > 1) {
                    dynamicSuggestions.push(`Analyze relationship between ${numCols[0].name} and ${numCols[1].name}`);
                }
                dynamicSuggestions.push(`Strategic recommendations based on ${numCols[0].name}`);
                dynamicSuggestions.push(`Predict trends for ${numCols[0].name}`);
            } else {
                dynamicSuggestions.push("Explain the dataset structure");
                dynamicSuggestions.push("Give me key takeaways from this data");
            }
            setSuggestions(dynamicSuggestions.slice(0, 5));
        } else {
            setSuggestions([
                "Explain the data requirements",
                "How do I upload custom CSV files?",
            ]);
        }
    }, [datasetMeta]);

    // Auto-scroll to the latest message
    useEffect(() => {
        if (chatWindowRef.current) {
            chatWindowRef.current.scrollTop = chatWindowRef.current.scrollHeight;
        }
    }, [messages]);

    // Initial Welcome Message
    useEffect(() => {
        const welcomeText = datasetMeta 
            ? `Welcome back, ${user.username}! I have loaded your active dataset **"${datasetMeta.fileName}"** (${datasetMeta.rowCount.toLocaleString()} rows). I can help you aggregate fields, visualize metrics, and extract business predictions. Ask me anything!`
            : `Welcome back, ${user.username}! I am HGRD BI, your AI Business Analyst. Currently, no custom dataset is loaded. Please upload a CSV file in the **Upload** page to unlock full interactive reporting!`;

        setMessages([
            {
                id: Date.now(),
                message: welcomeText,
                isBot: true,
                type: 'text'
            }
        ]);
    }, [user.username, datasetMeta?.fileName]);

    // Helper to format history for the Gemini API
    const getHistory = () => {
        return messages
            .filter(msg => msg.type === 'text') 
            .map(msg => ({
                role: msg.isBot ? 'model' : 'user', 
                parts: [{ text: msg.message }]
            }));
    };

    const sendMessage = async (query = input) => {
        const finalQuery = query.trim();
        if (!finalQuery || isLoading) return;

        const userMessage = { id: Date.now(), message: finalQuery, isBot: false, type: 'text' };
        const historyToSend = getHistory(); 
        
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('userToken')}` 
                },
                body: JSON.stringify({ 
                    query: finalQuery, 
                    history: historyToSend,
                }),
            });

            if (!response.ok) {
                if (response.status === 401) {
                     throw new Error('Unauthorized. Session expired.');
                }
                throw new Error('Network response was not ok');
            }

            const botResponse = await response.json();
            
            let finalMessageType = botResponse.type || 'text';
            let finalMessage = botResponse.message || "I'm sorry, I couldn't process that request. Please try rephrasing.";
            
            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                isBot: true,
                message: finalMessage, 
                type: finalMessageType, 
                data: botResponse.data, 
                chartData: botResponse.chartData 
            }]);

        } catch (error) {
            console.error("Error sending message:", error);
            const errorMessage = error.message.includes('Unauthorized') 
                     ? "Session expired. Please sign in again." 
                     : "Failed to connect to HGRD AI API services. Make sure backend is running.";
            
            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                isBot: true,
                message: errorMessage,
                type: 'text'
            }]);
            if (error.message.includes('Unauthorized')) {
                signOut();
            }
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        sendMessage();
    };

    const handleSuggestionClick = (suggestion) => {
        sendMessage(suggestion);
    };

    const clearChat = () => {
        setMessages([
            {
                id: Date.now(),
                message: `Chat session refreshed. How can I help you analyze your data today, ${user.username}?`,
                isBot: true,
                type: 'text'
            }
        ]);
    };

    return (
        <main className="flex-1 flex bg-[#0a0b10] text-slate-100 min-h-[calc(100vh-70px)] relative overflow-hidden">
            {/* Background glowing effects */}
            <div className="glow-orb w-[400px] h-[400px] bg-indigo-500/5 top-[10%] left-[20%]"></div>

            <div className="flex w-full max-w-7xl mx-auto relative z-10">
                {/* Left Sidebar (Dataset Details & Suggestions) */}
                <motion.div 
                    className="hidden lg:flex w-80 bg-slate-950/40 border-r border-white/5 flex-col p-6 space-y-6"
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    {/* Header */}
                    <div className="flex items-center space-x-2 pb-4 border-b border-white/5">
                        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2 rounded-xl text-white">
                            <FaChartBar className="text-sm" />
                        </div>
                        <div>
                            <h2 className="text-sm font-bold text-white">AI Data Analyst</h2>
                            <p className="text-[10px] text-slate-400">Context-Aware Inference</p>
                        </div>
                    </div>

                    {/* Dataset Info Sidebar */}
                    <DatasetInfoPanel refreshTrigger={refreshTrigger} />

                    {/* Dynamic Suggestions */}
                    <div className="flex-1 flex flex-col justify-end">
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center space-x-1.5">
                            <FaRegLightbulb className="text-indigo-400 text-xs" />
                            <span>Try Asking</span>
                        </h3>
                        <div className="space-y-2">
                            {suggestions.map((suggestion, index) => (
                                <motion.button
                                    key={index}
                                    onClick={() => handleSuggestionClick(suggestion)}
                                    className="w-full text-left px-3.5 py-3 text-xs text-slate-300 bg-slate-900/50 hover:bg-indigo-500/10 hover:text-white rounded-xl transition-all duration-200 border border-white/5 hover:border-indigo-500/20 text-ellipsis overflow-hidden"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    {suggestion}
                                </motion.button>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Main Chat Area */}
                <div className="flex-1 flex flex-col h-[calc(100vh-70px)] bg-slate-950/20">
                    {/* Chat Header */}
                    <div className="bg-slate-950/50 border-b border-white/5 p-4 flex justify-between items-center shadow-lg backdrop-blur-md">
                        <div className="flex items-center space-x-3">
                            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2.5 rounded-xl shadow-lg text-white">
                                <FaRobot className="text-lg" />
                            </div>
                            <div>
                                <h1 className="text-base font-bold text-white">HGRD BI Assistant</h1>
                                <p className="text-[10px] text-slate-400">Powered by Gemini 2.5 Flash</p>
                            </div>
                        </div>
                        <button 
                            onClick={clearChat}
                            className="px-3.5 py-2 bg-slate-900 border border-white/5 text-xs text-slate-300 hover:text-white hover:border-white/10 rounded-xl transition-all"
                        >
                            Clear Chat
                        </button>
                    </div>

                    {/* Chat Messages Window */}
                    <div 
                        ref={chatWindowRef} 
                        className="flex-1 p-6 overflow-y-auto chat-container"
                    >
                        <div className="max-w-4xl mx-auto space-y-6">
                            {messages.map((msg, index) => (
                                <ChatBubble key={msg.id} {...msg} />
                            ))}
                            {isLoading && <TypingIndicator />}
                        </div>
                    </div>

                    {/* Input Area */}
                    <div className="p-6 bg-slate-950/60 border-t border-white/5 shadow-2xl backdrop-blur-md">
                        <div className="max-w-4xl mx-auto">
                            <form onSubmit={handleSubmit} className="flex space-x-3">
                                <div className="flex-1 relative">
                                    <input
                                        type="text"
                                        value={input}
                                        onChange={(e) => setInput(e.target.value)}
                                        className="w-full p-4 pl-5 pr-12 bg-slate-900 border border-white/5 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 text-sm text-slate-100 placeholder-slate-500"
                                        placeholder={isLoading ? "Inference models computing..." : "Ask a question about your columns, metrics, or insights..."}
                                        disabled={isLoading || !user}
                                    />
                                    <FaLightbulb className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-500 text-lg" />
                                </div>
                                <motion.button
                                    type="submit"
                                    className={`p-4 rounded-xl text-white transition-all duration-300 shadow-lg flex items-center justify-center ${
                                        isLoading || !user || !input.trim()
                                            ? 'bg-slate-800 text-slate-600 cursor-not-allowed border border-white/5' 
                                            : 'bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700'
                                    }`}
                                    disabled={isLoading || !user || !input.trim()}
                                    whileHover={(!isLoading && user && input.trim()) ? { scale: 1.05 } : {}}
                                    whileTap={(!isLoading && user && input.trim()) ? { scale: 0.95 } : {}}
                                >
                                    <FaPaperPlane className="text-sm" />
                                </motion.button>
                            </form>
                            
                            {/* Mobile Quick Suggestions */}
                            {!isLoading && input.length === 0 && (
                                <div className="mt-3.5 flex flex-wrap gap-2 lg:hidden">
                                    {suggestions.slice(0, 3).map((suggestion, index) => (
                                        <button
                                            key={index}
                                            onClick={() => handleSuggestionClick(suggestion)}
                                            className="px-3.5 py-2 text-xs bg-slate-900 border border-white/5 text-slate-300 rounded-full hover:bg-indigo-500/10 hover:text-white transition-all"
                                        >
                                            {suggestion}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default ChatPage;