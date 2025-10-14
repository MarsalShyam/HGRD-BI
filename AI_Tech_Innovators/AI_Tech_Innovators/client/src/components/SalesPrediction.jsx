// SalesPrediction.jsx
import React from 'react';
import { FaCalendarAlt, FaChartLine } from 'react-icons/fa';
import { motion } from 'framer-motion';

const SalesPrediction = () => {
    // Placeholder data for next day prediction
    const predictionAmount = 25600; 
    const currentDay = new Date().toLocaleDateString('en-US', { weekday: 'long' });

    return (
        <motion.div 
            className="p-6 bg-white rounded-xl shadow-lg border border-gray-100 flex flex-col justify-between"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
        >
            <div>
                <div className="flex items-center mb-4">
                    <FaCalendarAlt className="text-yellow-500 text-3xl mr-3" />
                    <h3 className="text-xl font-semibold text-gray-800">Predict Next Day Sales</h3>
                </div>
                <p className="text-gray-600 mb-2">Based on current trends and historical data:</p>
                <p className="text-4xl font-extrabold text-green-600 mb-4">
                    ${predictionAmount.toLocaleString()}
                </p>
                <p className="text-sm text-gray-500">Expected sales for tomorrow ({currentDay})</p>
            </div>
            <button className="mt-4 bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600 transition duration-200 flex items-center justify-center">
                <FaChartLine className="mr-2" /> Generate Predictive Report
            </button>
        </motion.div>
    );
};

export default SalesPrediction;