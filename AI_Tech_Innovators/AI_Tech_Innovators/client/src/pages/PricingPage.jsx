import React from 'react';
import { FaCheck } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const PricingPage = () => {
    const tiers = [
        {
            name: "Free Trial",
            price: "$0",
            period: "forever",
            features: ["1 Active Dataset", "CSV File Parsing", "Standard AI Chatbot", "50 query queries/month"],
            cta: "Get Started Free",
            route: "/signup",
            highlighted: false
        },
        {
            name: "Premium Pro",
            price: "$29",
            period: "per month",
            features: ["Unlimited Datasets", "Excel & CSV Support", "Advanced Gemini Forecasting", "Unlimited AI queries", "Automated PDF Reports", "Email reports support"],
            cta: "Start Pro Trial",
            route: "/signup",
            highlighted: true
        },
        {
            name: "Enterprise",
            price: "Custom",
            period: "yearly billing",
            features: ["Dedicated Database Connectors", "Custom AI Fine-tuning", "SLA 99.9% Uptime", "Dedicated account manager", "On-premise deployment support"],
            cta: "Contact Sales",
            route: "/contact",
            highlighted: false
        }
    ];

    return (
        <main className="flex-1 bg-gray-50 py-16 px-6">
            <div className="max-w-6xl mx-auto space-y-12">
                <div className="text-center max-w-3xl mx-auto space-y-4">
                    <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Flexible SaaS Pricing Plans</h1>
                    <p className="text-lg text-gray-600">
                        Choose the plan that fits your corporate analytics scale. Start analyzing in seconds.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {tiers.map((tier, idx) => (
                        <div
                            key={idx}
                            className={`bg-white p-8 rounded-2xl border flex flex-col justify-between hover:shadow-xl transition-all relative ${tier.highlighted
                                ? 'border-indigo-500 shadow-lg ring-2 ring-indigo-500/10'
                                : 'border-gray-200 shadow-md'
                                }`}
                        >
                            {tier.highlighted && (
                                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wide shadow-md">
                                    Most Popular
                                </span>
                            )}

                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900">{tier.name}</h3>
                                    <div className="mt-4 flex items-baseline">
                                        <span className="text-4xl font-extrabold text-gray-950">{tier.price}</span>
                                        <span className="text-gray-500 text-xs ml-1 font-semibold">/ {tier.period}</span>
                                    </div>
                                </div>

                                <ul className="space-y-3.5 border-t border-gray-100 pt-6">
                                    {tier.features.map((feat, fIdx) => (
                                        <li key={fIdx} className="flex items-center space-x-2 text-xs text-gray-600">
                                            <FaCheck className="text-indigo-600 text-[10px]" />
                                            <span>{feat}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <Link
                                to={tier.route}
                                className={`w-full mt-8 py-3 rounded-xl text-xs font-bold text-center transition-all ${tier.highlighted
                                    ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md'
                                    : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                                    }`}
                            >
                                {tier.cta}
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
};

export default PricingPage;
