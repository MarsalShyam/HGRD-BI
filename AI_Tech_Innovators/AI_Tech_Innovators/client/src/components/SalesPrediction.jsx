// SalesPrediction.jsx
import React from 'react';
import { FaCalendarAlt, FaChartLine } from 'react-icons/fa';
import { motion } from 'framer-motion';

const SalesPrediction = ({ chartData, datasetMeta }) => {
    // Dynamic prediction based on active dataset values
    let predictionAmount = 45000; // default fallback if no data loaded
    let metricName = "Sales";

    if (chartData && chartData.data && chartData.data.length > 0) {
        const sum = chartData.data.reduce((acc, item) => acc + item.value, 0);
        const avg = sum / chartData.data.length;
        // Project a simple 12% increase for next day prediction
        predictionAmount = Math.round(avg * 1.12);
        metricName = chartData.chartData.metric;
    }

    // Format prediction in Indian Rupees (₹)
    const formattedAmount = new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(predictionAmount);

    const currentDay = new Date().toLocaleDateString('en-US', { weekday: 'long' });

    return (
        <motion.div
            className="p-6 bg-white rounded-xl shadow-lg border border-gray-100 flex flex-col justify-between h-full"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
        >
            <div>
                <div className="flex items-center mb-4">
                    <FaCalendarAlt className="text-yellow-500 text-3xl mr-3" />
                    <h3 className="text-xl font-semibold text-gray-800">Predict Next Day {metricName}</h3>
                </div>
                <p className="text-gray-600 mb-2">Based on current trends and historical data:</p>
                <p className="text-4xl font-extrabold text-green-600 mb-4">
                    {formattedAmount}
                </p>
                <p className="text-sm text-gray-500">Expected {metricName.toLowerCase()} for tomorrow ({currentDay})</p>
            </div>
            <button className="mt-4 bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600 transition duration-200 flex items-center justify-center">
                <FaChartLine className="mr-2" /> Generate Predictive Report
            </button>
        </motion.div>
    );
};

export default SalesPrediction;