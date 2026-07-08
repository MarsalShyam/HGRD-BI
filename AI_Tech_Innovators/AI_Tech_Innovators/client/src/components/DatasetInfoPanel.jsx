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
            <div className="p-4 rounded-xl bg-white border border-gray-200 shadow-md animate-pulse flex flex-col space-y-2">
                <div className="h-4 bg-gray-100 rounded w-2/3"></div>
                <div className="h-3 bg-gray-100 rounded w-1/2"></div>
            </div>
        );
    }

    if (!datasetInfo) {
        return (
            <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-100 flex items-start space-x-3 shadow-md">
                <FaInfoCircle className="text-indigo-500 mt-0.5 min-w-4" />
                <div className="text-xs text-indigo-700">
                    No active dataset. Upload a CSV file in the <strong>Upload</strong> section to start analyzing.
                </div>
            </div>
        );
    }

    return (
        <div className="rounded-xl bg-white border border-gray-200 p-4 space-y-4 shadow-lg text-gray-800">

            <div className="flex items-center space-x-2 text-indigo-600 font-semibold text-sm border-b border-gray-100 pb-2">
                <FaDatabase className="text-xs text-indigo-500" />
                <span className="truncate text-gray-800">{datasetInfo.fileName}</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">

                <div className="bg-gray-50 p-2 rounded-lg border border-gray-100">
                    <div className="text-gray-500 font-medium">Total Rows</div>
                    <div className="text-base font-bold text-gray-900 mt-0.5 flex items-center space-x-1">
                        <FaHashtag className="text-indigo-500 text-[10px]" />
                        <span>{datasetInfo.rowCount.toLocaleString()}</span>
                    </div>
                </div>
                <div className="bg-gray-50 p-2 rounded-lg border border-gray-100">
                    <div className="text-gray-500 font-medium">Columns</div>
                    <div className="text-base font-bold text-gray-900 mt-0.5 flex items-center space-x-1">
                        <FaTable className="text-indigo-500 text-[10px]" />
                        <span>{datasetInfo.columns.length}</span>
                    </div>
                </div>
            </div>

            {/* <div>
                <div className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-2">Detected Schema</div>
                <div className="max-h-48 overflow-y-auto space-y-1.5 pr-1">
                    {datasetInfo.columns.map((col, idx) => (
                        <div key={idx} className="flex justify-between items-center bg-gray-50/50 px-2.5 py-1.5 rounded-md border border-gray-100 text-xs">
                            <span className="font-mono text-gray-700 truncate mr-2" title={col.name}>{col.name}</span>
                            <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                                col.type === 'number' 
                                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' 
                                    : 'bg-indigo-50 text-indigo-700 border border-indigo-100'
                            }`}>
                                {col.type}
                            </span>
                        </div>
                    ))}
                </div>
            </div> */}

            <div className="text-[10px] text-gray-400 text-right">
                Uploaded: {new Date(datasetInfo.uploadedAt).toLocaleDateString()}
            </div>

        </div>
    );
};

export default DatasetInfoPanel;
