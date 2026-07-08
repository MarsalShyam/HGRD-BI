import React from 'react';

const AboutPage = () => {
    return (
        <main className="flex-1 bg-gray-50 py-16 px-6">
            <div className="max-w-4xl mx-auto space-y-12">
                <div className="text-center space-y-4">
                    <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">About HGRD BI</h1>
                    <p className="text-lg text-gray-600">
                        Pioneering accessible, context-aware business intelligence tools.
                    </p>
                </div>

                <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-md space-y-6 leading-relaxed text-sm text-gray-700">
                    <h2 className="text-xl font-bold text-gray-900">Our Mission</h2>
                    <p>
                        We believe that corporate teams shouldn't be bottlenecked by complex database scripts, Excel macros, or manual chart setups. HGRD BI was built to give every member of your business team instant, secure access to analytical summaries.
                    </p>

                    <h2 className="text-xl font-bold text-gray-900">Dynamic AI Analysis</h2>
                    <p>
                        Our integration with Google Gemini ensures that the system doesn't rely on pre-written SQL pipelines. When you upload a dataset, the AI dynamically reads the column structures, determines the dimensions and metrics, and aggregates records based on your queries on-the-fly.
                    </p>

                    <h2 className="text-xl font-bold text-gray-900">Corporate Security</h2>
                    <p>
                        We utilize industry-grade authentication protocols and multi-tenant isolation layers. Your spreadsheets, database records, and chat inquiries are strictly private, locked to your verified account, and deleted immediately when you refresh your data source.
                    </p>
                </div>
            </div>
        </main>
    );
};

export default AboutPage;
