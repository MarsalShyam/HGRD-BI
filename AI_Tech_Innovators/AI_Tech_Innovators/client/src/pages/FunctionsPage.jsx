import React from 'react';
import { FaTable, FaMagic, FaChartArea, FaFileAlt, FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const FunctionsPage = () => {
    const functionsList = [
        {
            icon: <FaTable className="text-indigo-600 text-3xl" />,
            title: "Dynamic Aggregations & Group By",
            description: "Calculates total counts, sum metrics, and mathematical averages automatically grouped by string/categorical columns detected in your schema."
        },
        {
            icon: <FaMagic className="text-indigo-600 text-3xl" />,
            title: "Automatic Suggestion Generation",
            description: "Scans the headers of your database and generates pre-written questions customized to your specific columns, saving you typing time."
        },
        {
            icon: <FaChartArea className="text-indigo-600 text-3xl" />,
            title: "Interactive Chart Rendering",
            description: "Instruct the AI to visualize parameters. It parses the Mongoose query pipelines and renders responsive, animated Bar and Pie charts instantly."
        },
        {
            icon: <FaFileAlt className="text-indigo-600 text-3xl" />,
            title: "Markdown Formatted Outputs",
            description: "Provides beautifully formatted analyst summaries with bold highlights, bullets, code snippets, and structured layouts."
        }
    ];

    return (
        <main className="flex-1 bg-gray-50 py-12 px-6">
            <div className="max-w-6xl mx-auto space-y-12">
                <div className="text-center max-w-3xl mx-auto space-y-4">
                    <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Interactive Platform Functions</h1>
                    <p className="text-lg text-gray-600">
                        Explore the built-in analytical capabilities of the HGRD BI system.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {functionsList.map((fn, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-2xl border border-gray-200 shadow-md flex flex-col justify-between hover:shadow-lg transition-all">
                            <div className="space-y-4">
                                <div className="p-3 bg-indigo-50 rounded-xl inline-block">
                                    {fn.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900">{fn.title}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">{fn.description}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-3xl p-8 md:p-12 flex flex-col md:flex-row justify-between items-center gap-6 shadow-xl">
                    <div className="space-y-2">
                        <h2 className="text-2xl md:text-3xl font-bold">Try the platform capabilities</h2>
                        <p className="text-indigo-100 text-sm">Upload any CSV, preview columns, and converse with Gemini today.</p>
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

export default FunctionsPage;
