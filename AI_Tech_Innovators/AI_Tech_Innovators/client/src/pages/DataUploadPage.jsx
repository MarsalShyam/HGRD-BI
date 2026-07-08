// DataUploadPage.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaUpload, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';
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

        const allowedExtensions = ['.csv', '.xlsx', '.xls'];
        const fileExtension = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
        if (!allowedExtensions.includes(fileExtension)) {
            setStatus({ message: 'Only CSV and Excel files are supported.', type: 'error' });
            return;
        }

        setIsLoading(true);
        setStatus({ message: 'Uploading and processing data... This may take a moment.', type: 'info' });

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
                setStatus({ message: result.message + ' Your chatbot now analyzes this new data!', type: 'success' });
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
        <main className="flex-1 bg-gray-50 py-12 px-6">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Upload Form Area */}
                <div className="lg:col-span-2">
                    <motion.div
                        className="w-full bg-white p-8 rounded-xl shadow-2xl border border-gray-100"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-3xl font-bold text-indigo-600 mb-6 flex items-center">
                            <FaUpload className="mr-3" /> User Data Source (CSV / Excel)
                        </h2>
                        <p className="text-gray-600 mb-6">
                            Upload a new CSV or Excel file (.xlsx, .xls) to replace your personal data source. The system dynamically reads any column layout and synchronizes it with HGRD AI.
                        </p>

                        <form onSubmit={handleUpload} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Select Dataset File (CSV or Excel)</label>
                                <input
                                    type="file"
                                    accept=".csv, .xlsx, .xls"
                                    onChange={handleFileChange}
                                    className="w-full p-3 border border-gray-300 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-600 hover:file:bg-indigo-100"
                                />
                            </div>

                            <motion.button
                                type="submit"
                                disabled={isLoading || !file}
                                className={`w-full py-3 rounded-lg text-white font-semibold transition duration-200 shadow-md flex items-center justify-center ${isLoading || !file ? 'bg-gray-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'
                                    }`}
                                whileHover={!isLoading && file ? { scale: 1.02 } : {}}
                                whileTap={!isLoading && file ? { scale: 0.98 } : {}}
                            >
                                {isLoading ? (
                                    "Processing..."
                                ) : (
                                    <>
                                        <FaUpload className="mr-2" /> Upload and Replace Data
                                    </>
                                )}
                            </motion.button>
                        </form>

                        {status.message && (
                            <motion.div
                                className={`mt-6 p-4 rounded-lg shadow-inner flex items-center ${status.type === 'success' ? 'bg-green-100 text-green-700' : status.type === 'error' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                                    }`}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                            >
                                <StatusIcon className="mr-3" />
                                <p className="font-medium text-sm">{status.message}</p>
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