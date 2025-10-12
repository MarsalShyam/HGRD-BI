
import React, { useState, useRef, useEffect } from 'react';
import { FaPaperPlane, FaChartBar, FaLightbulb, FaSignOutAlt, FaUser, FaRobot, FaRegLightbulb, FaRegChartBar, FaHistory } from 'react-icons/fa';
import ChatBubble from '../components/ChatBubble'; 
import TypingIndicator from '../components/TypingIndicator';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const API_URL = 'http://localhost:3001/api/chat';

function ChatPage() {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [suggestions, setSuggestions] = useState([]);
    const chatWindowRef = useRef(null);
    const { user, signOut } = useAuth();

    // Sample suggested queries
    const suggestedQueries = [
        "Show me sales trends for the last quarter",
        "What are our top performing products?",
        "Compare revenue by region",
        "Predict next month's sales",
        "Show customer demographics analysis"
    ];

    // Auto-scroll to the latest message
    useEffect(() => {
        if (chatWindowRef.current) {
            chatWindowRef.current.scrollTop = chatWindowRef.current.scrollHeight;
        }
    }, [messages]);

    // Initial Welcome Message
    useEffect(() => {
        setMessages([
            {
                id: Date.now(),
                message: `Welcome back, ${user.username}! I'm your AI Business Intelligence Assistant. I can help you analyze data, generate insights, and create visualizations. Ask me anything about your business data!`,
                isBot: true,
                type: 'text'
            }
        ]);
        
        // Set initial suggestions
        setSuggestions(suggestedQueries);
    }, [user.username]);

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
            
            if (finalMessageType === 'chart' && botResponse.data && botResponse.chartData) {
                finalMessage = botResponse.message; 
            }
            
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
                     : "A critical API error occurred. Check the console.";
            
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
                message: `Chat cleared! How can I help you analyze your data today, ${user.username}?`,
                isBot: true,
                type: 'text'
            }
        ]);
    };

    return (
        <main className="flex-1 flex bg-gradient-to-br from-gray-50 to-indigo-50">
            <div className="flex w-full max-w-7xl mx-auto h-screen">
                {/* Sidebar */}
                <motion.div 
                    className="hidden lg:flex w-80 bg-white border-r border-gray-200 flex-col"
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    {/* Sidebar Header */}
                    <div className="p-6 border-b border-gray-200">
                        <div className="flex items-center space-x-3">
                            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2 rounded-xl">
                                <FaChartBar className="text-white text-xl" />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-gray-900">AI Analytics</h2>
                                <p className="text-sm text-gray-500">Business Intelligence</p>
                            </div>
                        </div>
                    </div>

                    {/* User Info */}
                    <div className="p-6 border-b border-gray-200">
                        <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center">
                                <FaUser className="text-white text-lg" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-gray-900 truncate">{user.username}</p>
                                <p className="text-xs text-gray-500 truncate">{user.email}</p>
                            </div>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="p-6 border-b border-gray-200">
                        <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center">
                            <FaRegLightbulb className="mr-2 text-indigo-500" />
                            Quick Actions
                        </h3>
                        <div className="space-y-2">
                            <button 
                                onClick={clearChat}
                                className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200 flex items-center"
                            >
                                <FaHistory className="mr-2 text-gray-400" />
                                Clear Chat
                            </button>
                        </div>
                    </div>

                    {/* Suggested Queries */}
                    <div className="flex-1 p-6">
                        <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center">
                            <FaRegChartBar className="mr-2 text-indigo-500" />
                            Try Asking
                        </h3>
                        <div className="space-y-2">
                            {suggestions.map((suggestion, index) => (
                                <motion.button
                                    key={index}
                                    onClick={() => handleSuggestionClick(suggestion)}
                                    className="w-full text-left px-3 py-3 text-sm text-gray-700 bg-gray-50 hover:bg-indigo-50 hover:text-indigo-700 rounded-lg transition-all duration-200 border border-gray-200 hover:border-indigo-300"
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
                <div className="flex-1 flex flex-col h-screen">
                    {/* Chat Header */}
                    <motion.div 
                        className="bg-white border-b border-gray-200 p-6 shadow-sm"
                        initial={{ y: -50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-3 rounded-2xl shadow-lg">
                                    <FaRobot className="text-white text-2xl" />
                                </div>
                                <div>
                                    <h1 className="text-2xl font-bold text-gray-900">AI Business Analyst</h1>
                                    <p className="text-gray-600">Ask questions about your data and get instant insights</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3">
                                <button 
                                    onClick={clearChat}
                                    className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 transition-colors duration-200"
                                >
                                    Clear Chat
                                </button>
                                {/* <button 
                                    onClick={signOut}
                                    className="px-4 py-2 bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-lg hover:from-red-600 hover:to-pink-700 transition-all duration-200 shadow-lg flex items-center space-x-2"
                                >
                                    <FaSignOutAlt className="text-sm" />
                                    <span>Sign Out</span>
                                </button> */}
                            </div>
                        </div>
                    </motion.div>

                    {/* Chat Window */}
                    <div 
                        ref={chatWindowRef} 
                        className="flex-1 p-6 overflow-y-auto bg-white/50 backdrop-blur-sm"
                    >
                        <div className="max-w-4xl mx-auto space-y-6">
                            <AnimatePresence>
                                {messages.map((msg, index) => (
                                    <motion.div
                                        key={msg.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                    >
                                        <ChatBubble {...msg} />
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                            {isLoading && <TypingIndicator />}
                        </div>
                    </div>

                    {/* Input Area */}
                    <motion.div 
                        className="bg-white border-t border-gray-200 p-6 shadow-lg"
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <div className="max-w-4xl mx-auto">
                            <form onSubmit={handleSubmit} className="flex space-x-4">
                                <div className="flex-1 relative">
                                    <input
                                        type="text"
                                        value={input}
                                        onChange={(e) => setInput(e.target.value)}
                                        className="w-full p-4 pl-6 pr-12 border border-gray-300 rounded-2xl focus:outline-none focus:ring-3 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-200 bg-white shadow-inner text-lg"
                                        placeholder={isLoading ? "Analyzing your data..." : "Ask about sales, trends, predictions, or insights..."}
                                        disabled={isLoading || !user}
                                    />
                                    <FaLightbulb className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl" />
                                </div>
                                <motion.button
                                    type="submit"
                                    className={`p-4 rounded-2xl text-white transition-all duration-300 shadow-lg flex items-center justify-center ${
                                        isLoading || !user || !input.trim()
                                            ? 'bg-gray-400 cursor-not-allowed' 
                                            : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 transform hover:-translate-y-0.5 hover:shadow-xl'
                                    }`}
                                    disabled={isLoading || !user || !input.trim()}
                                    whileHover={(!isLoading && user && input.trim()) ? { scale: 1.05 } : {}}
                                    whileTap={(!isLoading && user && input.trim()) ? { scale: 0.95 } : {}}
                                >
                                    <FaPaperPlane className="text-xl" />
                                </motion.button>
                            </form>
                            
                            {/* Quick Suggestions */}
                            {!isLoading && input.length === 0 && (
                                <motion.div 
                                    className="mt-4 flex flex-wrap gap-2"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.5 }}
                                >
                                    {suggestedQueries.slice(0, 3).map((suggestion, index) => (
                                        <motion.button
                                            key={index}
                                            onClick={() => handleSuggestionClick(suggestion)}
                                            className="px-4 py-2 text-sm bg-indigo-50 text-indigo-700 rounded-full hover:bg-indigo-100 transition-all duration-200 border border-indigo-200 hover:border-indigo-300"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                        >
                                            {suggestion}
                                        </motion.button>
                                    ))}
                                </motion.div>
                            )}
                        </div>
                    </motion.div>
                </div>
            </div>
        </main>
    );
}

export default ChatPage;