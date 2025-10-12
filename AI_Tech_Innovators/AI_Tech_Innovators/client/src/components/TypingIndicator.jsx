// TypingIndicator.jsx
import React from 'react';
import { motion } from 'framer-motion';

const bubbleVariants = {
    start: { y: "0%" },
    end: { y: "100%" },
};

const TypingIndicator = () => {
    const commonProps = {
        variants: bubbleVariants,
        animate: "end",
        transition: { duration: 0.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }
    };
    return (
        <motion.div 
            className="flex space-x-1 p-2 bg-gray-200 rounded-lg max-w-xs self-start ml-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
        >
            <motion.span
                className="block w-2 h-2 bg-gray-500 rounded-full"
                {...commonProps}
                transition={{...commonProps.transition, delay: 0 }}
            />
            <motion.span
                className="block w-2 h-2 bg-gray-500 rounded-full"
                {...commonProps}
                transition={{...commonProps.transition, delay: 0.15 }}
            />
            <motion.span
                className="block w-2 h-2 bg-gray-500 rounded-full"
                {...commonProps}
                transition={{...commonProps.transition, delay: 0.3 }}
            />
        </motion.div>
    );
};

export default TypingIndicator;