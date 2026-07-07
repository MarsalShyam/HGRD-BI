// SalesPrediction.jsx
import React from 'react';
import { FaCalendarAlt, FaChartLine } from 'react-icons/fa';
import { motion } from 'framer-motion';

const SalesPrediction = () => {
    const predictionAmount = 25600; 
    const currentDay = new Date().toLocaleDateString('en-US', { weekday: 'long' });

    return (
        <motion.div 
            className="p-6 bg-slate-900/60 border border-white/10 rounded-xl shadow-xl backdrop-blur-md h-full flex flex-col justify-between"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
        >
            <div>
                <div className="flex items-center mb-4">
                    <div className="p-2 bg-amber-500/10 border border-amber-500/20 rounded-xl mr-3 text-amber-400">
                        <FaCalendarAlt className="text-xl" />
                    </div>
                    <h3 className="text-lg font-bold text-white">AI Trend Forecasting</h3>
                </div>
                <p className="text-xs text-slate-400 mb-2">Predicted next day performance metric based on historical patterns:</p>
                <div className="text-3xl font-extrabold text-emerald-400 mb-2 flex items-baseline">
                    <span>${predictionAmount.toLocaleString()}</span>
                    <span className="text-xs text-emerald-500 ml-1.5 font-semibold">▲ +4.2%</span>
                </div>
                <p className="text-[10px] text-slate-500">Auto-regressive model prediction for tomorrow ({currentDay})</p>
            </div>
            
            <button className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-xl text-xs font-semibold shadow-lg shadow-indigo-500/10 transition duration-200 flex items-center justify-center space-x-2 border border-indigo-400/20">
                <FaChartLine />
                <span>Generate Predictive Model Report</span>
            </button>
        </motion.div>
    );
};

export default SalesPrediction;