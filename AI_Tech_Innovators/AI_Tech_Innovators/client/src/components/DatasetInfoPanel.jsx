import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaDatabase, FaTable, FaHashtag, FaInfoCircle } from 'react-icons/fa';

const DatasetInfoPanel = ({ refreshTrigger }) => {
    const [datasetInfo, setDatasetInfo] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    const fetchDatasetInfo = async () => {
        try {
            setIsLoading(true);
            const token = localStorage.getItem('userToken');
            if (!token) return;

            const response = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:3001'}/api/dataset-info`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            if (response.data && response.data.hasDataset) {
                setDatasetInfo(response.data.meta);
            } else {
                setDatasetInfo(null);
            }
        } catch (error) {
            console.error("Error fetching dataset metadata:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchDatasetInfo();
    }, [refreshTrigger]);

    if (isLoading) {
        return (
            <div className="p-4 rounded-xl bg-slate-900/50 border border-white/5 animate-pulse flex flex-col space-y-2">
                <div className="h-4 bg-slate-800 rounded w-2/3"></div>
                <div className="h-3 bg-slate-800 rounded w-1/2"></div>
            </div>
        );
    }

    if (!datasetInfo) {
        return (
            <div className="p-4 rounded-xl bg-indigo-950/20 border border-indigo-500/20 flex items-start space-x-3">
                <FaInfoCircle className="text-indigo-400 mt-0.5 min-w-4" />
                <div className="text-xs text-indigo-300">
                    No active dataset. Upload a CSV file in the <strong>Upload</strong> section to start analyzing.
                </div>
            </div>
        );
    }

    return (
        <div className="rounded-xl bg-slate-900/60 border border-white/10 p-4 space-y-4 shadow-xl backdrop-blur-md">
            <div className="flex items-center space-x-2 text-indigo-400 font-semibold text-sm border-b border-white/5 pb-2">
                <FaDatabase className="text-xs" />
                <span className="truncate text-slate-200">{datasetInfo.fileName}</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-slate-800/40 p-2 rounded-lg border border-white/5">
                    <div className="text-slate-400 font-medium">Total Rows</div>
                    <div className="text-base font-bold text-white mt-1 flex items-center space-x-1">
                        <FaHashtag className="text-indigo-500 text-[10px]" />
                        <span>{datasetInfo.rowCount.toLocaleString()}</span>
                    </div>
                </div>
                <div className="bg-slate-800/40 p-2 rounded-lg border border-white/5">
                    <div className="text-slate-400 font-medium">Columns</div>
                    <div className="text-base font-bold text-white mt-1 flex items-center space-x-1">
                        <FaTable className="text-indigo-500 text-[10px]" />
                        <span>{datasetInfo.columns.length}</span>
                    </div>
                </div>
            </div>

            <div>
                <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Detected Schema</div>
                <div className="max-h-48 overflow-y-auto space-y-1.5 pr-1">
                    {datasetInfo.columns.map((col, idx) => (
                        <div key={idx} className="flex justify-between items-center bg-slate-800/25 px-2.5 py-1.5 rounded-md border border-white/5 text-xs">
                            <span className="font-mono text-slate-300 truncate mr-2" title={col.name}>{col.name}</span>
                            <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                                col.type === 'number' 
                                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                                    : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                            }`}>
                                {col.type}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
            
            <div className="text-[10px] text-slate-500 text-right">
                Uploaded: {new Date(datasetInfo.uploadedAt).toLocaleDateString()}
            </div>
        </div>
    );
};

export default DatasetInfoPanel;
