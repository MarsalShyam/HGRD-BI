import React from 'react';
import { FaBrain, FaUpload, FaDatabase, FaChartLine, FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const ServicesPage = () => {
    const services = [
        {
            icon: <FaBrain className="text-indigo-600 text-3xl" />,
            title: "AI Business Intelligence",
            description: "Interact with your databases using natural language. Query statistics, compute aggregations, and derive business insights instantly."
        },
        {
            icon: <FaUpload className="text-indigo-600 text-3xl" />,
            title: "Universal CSV Schematization",
            description: "No strict column rules. Upload any corporate data in CSV format, and our engines dynamically map variables and datatypes on-the-fly."
        },
        {
            icon: <FaDatabase className="text-indigo-600 text-3xl" />,
            title: "Multi-Tenant Isolated Data Store",
            description: "Industry-standard authentication and JWT token security guarantees that your corporate records are completely isolated and private."
        },
        {
            icon: <FaChartLine className="text-indigo-600 text-3xl" />,
            title: "Predictive Trend Analysis",
            description: "Forecast sales metrics, expected conversions, and future KPIs based on historical trends using Google Gemini intelligence models."
        }
    ];

    return (
        <main className="flex-1 bg-gray-50 py-12 px-6">
            <div className="max-w-6xl mx-auto space-y-12">
                <div className="text-center max-w-3xl mx-auto space-y-4">
                    <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Our Enterprise Services</h1>
                    <p className="text-lg text-gray-600">
                        HGRD BI powers corporate decision-making with context-aware artificial intelligence.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {services.map((srv, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-2xl border border-gray-200 shadow-md flex flex-col justify-between hover:shadow-lg transition-all">
                            <div className="space-y-4">
                                <div className="p-3 bg-indigo-50 rounded-xl inline-block">
                                    {srv.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900">{srv.title}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">{srv.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="bg-indigo-900 text-white rounded-3xl p-8 md:p-12 flex flex-col md:flex-row justify-between items-center gap-6 shadow-xl">
                    <div className="space-y-2">
                        <h2 className="text-2xl md:text-3xl font-bold">Ready to synchronize your data?</h2>
                        <p className="text-indigo-200 text-sm">Create a free account and upload your CSV files within seconds.</p>
                    </div>
                    <Link
                        to="/signup"
                        className="bg-white text-indigo-900 hover:bg-gray-100 font-bold px-8 py-3.5 rounded-xl flex items-center space-x-2 transition-all shadow-md"
                    >
                        <span>Start Analyzing Free</span>
                        <FaArrowRight className="text-xs" />
                    </Link>
                </div>
            </div>
        </main>
    );
};

export default ServicesPage;
