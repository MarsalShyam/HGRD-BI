import React from 'react';
import { FaUpload, FaMagic, FaBrain, FaChartArea, FaLock, FaSync } from 'react-icons/fa';

const FeaturesPage = () => {
    const features = [
        {
            icon: <FaUpload className="text-indigo-600 text-3xl" />,
            title: "Universal File Uploads",
            description: "Drag and drop CSV or Excel (.xlsx, .xls) files. The platform automatically maps all columns and formats."
        },
        {
            icon: <FaBrain className="text-indigo-600 text-3xl" />,
            title: "AI Analytic Insights",
            description: "Google Gemini parses database variables dynamically to explain trends, summarize metrics, and highlight outliers."
        },
        {
            icon: <FaChartArea className="text-indigo-600 text-3xl" />,
            title: "Auto-Visualizations",
            description: "No manual builder needed. The system auto-generates Pie, Bar, and Line charts directly based on your variables."
        },
        {
            icon: <FaMagic className="text-indigo-600 text-3xl" />,
            title: "Smart Suggested Queries",
            description: "AI auto-writes questions customized to your specific columns, enabling one-click deep dives."
        },
        {
            icon: <FaLock className="text-indigo-600 text-3xl" />,
            title: "Secure Multi-Tenancy",
            description: "All uploaded sheets are isolated per account and secured with JWT encryption keys."
        },
        {
            icon: <FaSync className="text-indigo-600 text-3xl" />,
            title: "Real-Time Synchronizations",
            description: "Refresh or re-upload your spreadsheets at any time. The chatbot is instantly updated with the new columns."
        }
    ];

    return (
        <main className="flex-1 bg-gray-50 py-16 px-6">
            <div className="max-w-6xl mx-auto space-y-12">
                <div className="text-center max-w-3xl mx-auto space-y-4">
                    <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">System Features & Modules</h1>
                    <p className="text-lg text-gray-600">
                        HGRD BI integrates advanced AI modeling with dynamic file parsing for robust data insights.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feat, idx) => (
                        <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-md flex flex-col justify-between hover:shadow-lg transition-all">
                            <div className="space-y-4">
                                <div className="p-3.5 bg-indigo-50 rounded-xl inline-block">
                                    {feat.icon}
                                </div>
                                <h3 className="text-lg font-bold text-gray-900">{feat.title}</h3>
                                <p className="text-gray-600 text-xs leading-relaxed">{feat.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
};

export default FeaturesPage;
