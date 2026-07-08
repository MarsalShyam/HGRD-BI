import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaFileAlt, FaDownload, FaDatabase, FaTable, FaHashtag, FaChartBar } from 'react-icons/fa';
import MarkdownText from '../components/MarkdownText';

const ReportsPage = () => {
    const [datasetMeta, setDatasetMeta] = useState(null);
    const [reportText, setReportText] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

    const loadReportData = async () => {
        try {
            setIsLoading(true);
            setError(null);
            const token = localStorage.getItem('userToken');

            // 1. Fetch active dataset details
            const metaResponse = await axios.get(`${API_URL}/api/dataset-info`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (metaResponse.data && metaResponse.data.hasDataset) {
                const meta = metaResponse.data.meta;
                setDatasetMeta(meta);

                // 2. Query Gemini to get a structured executive report
                const aiResponse = await axios.post(`${API_URL}/api/chat`, {
                    query: "Summarize this entire dataset. Outline the file details, list the columns with their inferred types, identify possible numeric correlations, and provide 3 key actionable business recommendations based on the schema structure."
                }, {
                    headers: { Authorization: `Bearer ${token}` }
                });

                if (aiResponse.data && aiResponse.data.message) {
                    setReportText(aiResponse.data.message);
                } else {
                    setReportText("Unable to generate automated AI summary. You can write custom queries in the AI Chat tab.");
                }
            } else {
                setDatasetMeta(null);
                setError("No active dataset found. Please upload a CSV or Excel file in the Upload tab first.");
            }
        } catch (err) {
            console.error("Error generating report:", err);
            setError("Failed to generate report. Make sure the backend server is running.");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        loadReportData();
    }, []);

    const handlePrint = () => {
        window.print();
    };

    if (isLoading) {
        return (
            <div className="p-6 max-w-4xl mx-auto flex flex-col justify-center items-center h-[50vh] text-gray-500 space-y-3">
                <div className="w-10 h-10 border-2 border-indigo-500 border-t-indigo-600 rounded-full animate-spin"></div>
                <p className="text-sm">Synthesizing database columns & prompting HGRD BI models...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-6 max-w-4xl mx-auto text-center space-y-4">
                <div className="text-red-500 text-5xl">⚠️</div>
                <h2 className="text-xl font-bold text-gray-800">No Dataset Loaded</h2>
                <p className="text-sm text-gray-500 max-w-md mx-auto">{error}</p>
            </div>
        );
    }

    return (
        <main className="p-6 max-w-4xl mx-auto space-y-6 print:p-0 print:max-w-full">
            {/* Header Control Panel (hidden on print) */}
            <div className="flex justify-between items-center border-b border-gray-200 pb-4 print:hidden">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Executive Report</h1>
                    <p className="text-sm text-gray-500 mt-1">Generated analytics summary with automated AI summaries.</p>
                </div>
                <button
                    onClick={handlePrint}
                    className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg text-xs font-semibold shadow-sm transition-all"
                >
                    <FaDownload className="text-xs" />
                    <span>Download Report (PDF)</span>
                </button>
            </div>

            {/* Printable Document Sheet */}
            <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8 space-y-8 print:border-none print:shadow-none print:p-0">

                {/* Report Title Header */}
                <div className="text-center border-b-2 border-indigo-600 pb-6 space-y-2">
                    <h2 className="text-3xl font-extrabold text-indigo-900 uppercase tracking-tight">HGRD BI — Executive Analysis Report</h2>
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">
                        Date: {new Date().toLocaleDateString()} • System ID: {datasetMeta?.userId || 'N/A'}
                    </p>
                </div>

                {/* Section 1: Dataset Metadata */}
                <div className="space-y-4">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-700 border-b border-gray-100 pb-1.5 flex items-center">
                        <FaDatabase className="mr-2 text-xs" />
                        1. Source Dataset Specifications
                    </h3>

                    <div className="grid grid-cols-3 gap-4 text-xs">
                        <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                            <span className="text-gray-500 font-semibold uppercase block">File Name</span>
                            <span className="text-sm font-bold text-gray-900 block mt-1 truncate">{datasetMeta?.fileName}</span>
                        </div>
                        <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                            <span className="text-gray-500 font-semibold uppercase block">Total Records</span>
                            <span className="text-sm font-bold text-gray-900 block mt-1">{datasetMeta?.rowCount?.toLocaleString()} rows</span>
                        </div>
                        <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                            <span className="text-gray-500 font-semibold uppercase block">Column Count</span>
                            <span className="text-sm font-bold text-gray-900 block mt-1">{datasetMeta?.columns?.length} columns</span>
                        </div>
                    </div>

                    <div className="border border-gray-200 rounded-xl overflow-hidden mt-3">
                        <table className="w-full text-left text-xs border-collapse">
                            <thead>
                                <tr className="bg-gray-50 border-b border-gray-200 text-gray-600">
                                    <th className="p-3 font-semibold">Column Name</th>
                                    <th className="p-3 font-semibold">Data Type</th>
                                    <th className="p-3 font-semibold">System Classification</th>
                                </tr>
                            </thead>
                            <tbody>
                                {datasetMeta?.columns?.map((col, idx) => (
                                    <tr key={idx} className="border-b border-gray-100 text-gray-800 last:border-b-0">
                                        <td className="p-3 font-mono font-medium">{col.name}</td>
                                        <td className="p-3 font-semibold uppercase text-[10px]">{col.type}</td>
                                        <td className="p-3 text-gray-500">
                                            {col.type === 'number' ? 'Numeric Variable (Aggregatable Metric)' : 'String Variable (Categorical Dimension)'}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Section 2: AI Generated Summary */}
                <div className="space-y-4">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-700 border-b border-gray-100 pb-1.5 flex items-center">
                        <FaFileAlt className="mr-2 text-xs" />
                        2. AI Automated Summary & Recommendations
                    </h3>
                    <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 leading-relaxed text-sm">
                        <MarkdownText content={reportText} />
                    </div>
                </div>

                {/* Section 3: Signature Block (Print Style details) */}
                <div className="pt-8 border-t border-gray-100 flex justify-between items-center text-[10px] text-gray-400 font-semibold uppercase tracking-wider">
                    <span>Generated By HGRD BI Analytics Engine</span>
                    <span>Confidential Corporate Document</span>
                </div>
            </div>
        </main>
    );
};

export default ReportsPage;
