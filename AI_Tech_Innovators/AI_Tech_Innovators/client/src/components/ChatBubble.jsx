// ChatBubble.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FaRobot, FaUser } from 'react-icons/fa';
import DataChart from './DataChart';
import MarkdownText from './MarkdownText';

const ChatBubble = ({ message, type, isBot, data, chartData }) => {
    const bubbleClass = isBot
        ? 'bg-gray-100 text-gray-800 self-start border-l-4 border-indigo-500'
        : 'bg-indigo-500 text-white self-end';
    const icon = isBot ? <FaRobot className="text-indigo-500 min-w-4" /> : <FaUser className="text-white min-w-4" />;

    return (
        <motion.div
            className={`flex items-start max-w-[85%] my-3 ${isBot ? 'flex-row' : 'flex-row-reverse'}`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
        >
            <div className={`p-2 rounded-full min-w-8 min-h-8 flex items-center justify-center ${isBot ? 'bg-indigo-100' : 'bg-indigo-600'} mx-2 mt-1 shadow-md`}>
                {icon}
            </div>

            <div className={`p-4 rounded-2xl shadow-lg flex flex-col ${bubbleClass} ${isBot ? 'rounded-tl-none' : 'rounded-tr-none'} w-full`}>
                {/* 1. Standard Text Message (uses custom MarkdownText for robust formatted output) */}
                {type === 'text' && (
                    <div className={isBot ? "text-gray-850" : "text-white"}>
                        <MarkdownText content={message} />
                    </div>
                )}

                {/* 2. Chart/Visualization Message */}
                {type === 'chart' && data && chartData && (
                    <div className="w-full">
                        {message && (
                            <div className={`mb-2 font-semibold ${isBot ? 'text-gray-800' : 'text-white'}`}>
                                <MarkdownText content={message} />
                            </div>
                        )}
                        <DataChart data={data} chartData={chartData} />
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default ChatBubble;