// ChatBubble.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FaRobot, FaUser } from 'react-icons/fa';
import DataChart from './DataChart';
import MarkdownText from './MarkdownText';

const ChatBubble = ({ message, type, isBot, data, chartData }) => {
    const containerClass = isBot 
        ? 'flex-row' 
        : 'flex-row-reverse';

    const bubbleClass = isBot 
        ? 'bg-slate-900/80 text-slate-100 border border-white/10 shadow-2xl rounded-tl-none border-l-4 border-l-indigo-500' 
        : 'bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/10 rounded-tr-none';

    const avatarClass = isBot 
        ? 'bg-indigo-950 text-indigo-400 border border-indigo-500/20' 
        : 'bg-indigo-600 text-white shadow-md';

    return (
        <motion.div 
            className={`flex items-start max-w-[85%] my-3 ${containerClass}`}
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.3 }}
        >
            <div className={`p-2 rounded-full min-w-8 min-h-8 flex items-center justify-center ${avatarClass} mx-2 mt-1`}>
                {isBot ? <FaRobot className="text-sm" /> : <FaUser className="text-xs" />}
            </div>
            
            <div className={`p-4 rounded-2xl shadow-xl flex flex-col ${bubbleClass} w-full`}>
                {/* 1. Standard Text Message (uses custom markdown renderer) */}
                {type === 'text' && (
                    <MarkdownText content={message} />
                )}
                
                {/* 2. Chart/Visualization Message */}
                {type === 'chart' && data && chartData && (
                    <div className="space-y-3 w-full">
                        {message && <div className="text-sm font-medium border-b border-white/5 pb-2 mb-1"><MarkdownText content={message} /></div>}
                        <div className="bg-slate-950/80 p-3 rounded-xl border border-white/5">
                            <DataChart data={data} chartData={chartData} />
                        </div>
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default ChatBubble;