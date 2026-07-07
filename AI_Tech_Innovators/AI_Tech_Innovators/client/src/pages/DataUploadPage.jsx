// DataUploadPage.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaUpload, FaCheckCircle, FaExclamationTriangle, FaFileCsv } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import DatasetInfoPanel from '../components/DatasetInfoPanel';

const DataUploadPage = () => {
    const [file, setFile] = useState(null);
    const [status, setStatus] = useState({ message: '', type: '' }); // type: 'success', 'error', 'info'
    const [isLoading, setIsLoading] = useState(false);
    const [refreshTrigger, setRefreshTrigger] = useState(0);
    const { user } = useAuth();

    const UPLOAD_API_URL = `${import.meta.env.VITE_API_URL || 'http://localhost:3001'}/api/upload-data`;

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
        setStatus({ message: '', type: '' });
    };

    const handleUpload = async (e) => {
        e.preventDefault();
        if (!file) {
            setStatus({ message: 'Please select a file first.', type: 'error' });
            return;
        }

        if (file.type !== 'text/csv' && !file.name.endsWith('.csv')) {
             setStatus({ message: 'Only CSV files are supported.', type: 'error' });
            return;
        }

        setIsLoading(true);
        setStatus({ message: 'Uploading and dynamically detecting schemas... This may take a moment.', type: 'info' });

        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await fetch(UPLOAD_API_URL, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('userToken')}`
                },
                body: formData,
            });

            const result = await response.json();

            if (response.ok && result.success) {
                setStatus({ message: result.message + ' HGRD AI is now synchronized with this dataset!', type: 'success' });
                setRefreshTrigger(prev => prev + 1); // Trigger schema panel reload
            } else if (response.status === 401) {
                 setStatus({ message: 'Upload failed: Unauthorized. Please sign in again.', type: 'error' });
            } else {
                setStatus({ message: result.message || 'Data upload failed due to a server error.', type: 'error' });
            }
        } catch (error) {
            console.error('Upload error:', error);
            setStatus({ message: 'Network error or server connection failed.', type: 'error' });
        } finally {
            setIsLoading(false);
            setFile(null); // Clear file input
        }
    };
    
    const StatusIcon = status.type === 'success' ? FaCheckCircle : FaExclamationTriangle;

    return (
        <main className="flex-1 bg-[#0a0b10] py-12 px-6 relative overflow-hidden">
            {/* Background Orbs */}
            <div className="glow-orb w-[400px] h-[400px] bg-indigo-500/5 top-[10%] left-[20%]"></div>
            <div className="glow-orb w-[400px] h-[400px] bg-purple-500/5 bottom-[10%] right-[10%]"></div>

            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
                {/* Upload Form Area */}
                <div className="lg:col-span-2 space-y-6">
                    <motion.div 
                        className="glass-panel p-8 rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-3xl font-bold text-white mb-4 flex items-center space-x-3">
                            <div className="bg-indigo-500/10 p-2.5 rounded-xl border border-indigo-500/20 text-indigo-400">
                                <FaUpload className="text-xl"/>
                            </div>
                            <span>Dataset Upload Center</span>
                        </h2>
                        
                        <p className="text-slate-400 text-sm leading-relaxed mb-8">
                            Upload any business dataset in CSV format. Our AI-driven pipeline automatically parses columns, detects numeric metrics, and adjusts prompt structures on the fly. 
                        </p>

                        <form onSubmit={handleUpload} className="space-y-6">
                            <div className="border-2 border-dashed border-white/10 hover:border-indigo-500/30 rounded-2xl p-8 text-center transition-all duration-300 bg-slate-950/40 relative group">
                                <input
                                    type="file"
                                    accept=".csv"
                                    onChange={handleFileChange}
                                    id="file-input"
                                    className="hidden"
                                />
                                <label htmlFor="file-input" className="cursor-pointer flex flex-col items-center justify-center space-y-3">
                                    <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 group-hover:border-indigo-500/20 group-hover:bg-indigo-500/5 transition-all duration-300">
                                        <FaFileCsv className="text-3xl text-slate-400 group-hover:text-indigo-400 transition-colors duration-300" />
                                    </div>
                                    <div className="text-slate-200 font-semibold text-sm">
                                        {file ? file.name : "Choose CSV File"}
                                    </div>
                                    <div className="text-slate-500 text-xs">
                                        {file ? `${(file.size / 1024).toFixed(1)} KB` : "Drag and drop or click to browse files"}
                                    </div>
                                </label>
                            </div>
                            
                            <motion.button
                                type="submit"
                                disabled={isLoading || !file}
                                className={`w-full py-4 rounded-xl text-white font-bold transition-all duration-300 shadow-lg flex items-center justify-center space-x-2 ${
                                    isLoading || !file 
                                        ? 'bg-slate-800/80 text-slate-500 border border-white/5 cursor-not-allowed' 
                                        : 'bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 hover:shadow-indigo-500/20 transform hover:-translate-y-0.5 border border-indigo-400/20'
                                }`}
                                whileHover={!isLoading && file ? { scale: 1.01 } : {}}
                                whileTap={!isLoading && file ? { scale: 0.99 } : {}}
                            >
                                {isLoading ? (
                                    <span>Processing & Structuring...</span>
                                ) : (
                                    <>
                                        <FaUpload className="text-sm" />
                                        <span>Upload and Sync Dataset</span>
                                    </>
                                )}
                            </motion.button>
                        </form>

                        {status.message && (
                            <motion.div 
                                className={`mt-6 p-4 rounded-xl flex items-start space-x-3 border ${
                                    status.type === 'success' 
                                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                                        : status.type === 'error' 
                                            ? 'bg-red-500/10 text-red-400 border-red-500/20' 
                                            : 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20'
                                }`}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                <StatusIcon className="mt-0.5 min-w-4 text-base" />
                                <p className="text-xs font-semibold leading-relaxed">{status.message}</p>
                            </motion.div>
                        )}
                    </motion.div>
                </div>

                {/* Info Panel Area */}
                <div className="lg:col-span-1">
                    <DatasetInfoPanel refreshTrigger={refreshTrigger} />
                </div>
            </div>
        </main>
    );
};

export default DataUploadPage;