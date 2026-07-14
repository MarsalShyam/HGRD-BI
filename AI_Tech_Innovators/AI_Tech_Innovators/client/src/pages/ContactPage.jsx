import React, { useState } from 'react';
import { FaEnvelope, FaMapMarkerAlt, FaPhone, FaCheckCircle } from 'react-icons/fa';

const ContactPage = () => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <main className="flex-1 bg-gray-50 py-16 px-6">
            <div className="max-w-6xl mx-auto space-y-12">
                <div className="text-center max-w-3xl mx-auto space-y-4">
                    <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Contact Our Team</h1>
                    <p className="text-lg text-gray-600">
                        Have questions about database API connectors or Enterprise licensing? Let's connect.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Contact details */}
                    <div className="md:col-span-1 space-y-4">
                        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-md space-y-6">
                            <div className="flex items-start space-x-4">
                                <FaEnvelope className="text-indigo-600 text-lg mt-1" />
                                <div>
                                    <h4 className="font-bold text-gray-900 text-sm">Email Us</h4>
                                    <p className="text-xs text-gray-600 mt-1">support@hgrdbi.com</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-4">
                                <FaPhone className="text-indigo-600 text-lg mt-1" />
                                <div>
                                    <h4 className="font-bold text-gray-900 text-sm">Call Support</h4>
                                    <p className="text-xs text-gray-600 mt-1">+91 88044 51252</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-4">
                                <FaMapMarkerAlt className="text-indigo-600 text-lg mt-1" />
                                <div>
                                    <h4 className="font-bold text-gray-900 text-sm">HQ Office</h4>
                                    <p className="text-xs text-gray-600 mt-1">Gnanamani College Of Technology, Tamilnadu</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact form */}
                    <div className="md:col-span-2">
                        <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-md">
                            {submitted ? (
                                <div className="text-center py-12 space-y-4">
                                    <FaCheckCircle className="text-emerald-500 text-5xl mx-auto" />
                                    <h3 className="text-xl font-bold text-gray-900">Message Received</h3>
                                    <p className="text-sm text-gray-600 max-w-sm mx-auto">
                                        Thank you for contacting HGRD BI sales. A representative will reach out within 24 business hours.
                                    </p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="space-y-1">
                                            <label className="text-xs font-semibold text-gray-700">Full Name</label>
                                            <input
                                                type="text"
                                                required
                                                className="w-full p-2.5 border border-gray-300 rounded-lg text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                                                placeholder="Shyam Kumar"
                                            />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-xs font-semibold text-gray-700">Business Email</label>
                                            <input
                                                type="email"
                                                required
                                                className="w-full p-2.5 border border-gray-300 rounded-lg text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                                                placeholder="shyam@marsal.com"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold text-gray-700">Message</label>
                                        <textarea
                                            rows="4"
                                            required
                                            className="w-full p-2.5 border border-gray-300 rounded-lg text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                                            placeholder="Tell us about your database connection scale or questions..."
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-6 py-3 rounded-lg shadow-sm transition-all"
                                    >
                                        Submit Inscription
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default ContactPage;
