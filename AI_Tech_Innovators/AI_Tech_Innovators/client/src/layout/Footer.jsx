// Footer.jsx - ENHANCED PROFESSIONAL DESIGN
import React from 'react';
import { Link } from 'react-router-dom';
import { FaGithub, FaTwitter, FaLinkedin, FaEnvelope, FaShieldAlt, FaRocket, FaChartLine } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="w-full bg-gradient-to-br from-gray-900 to-indigo-900 text-white mt-auto border-t border-indigo-800">
            <div className="max-w-7xl mx-auto px-6 py-12">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    {/* Company Info */}
                    <div className="col-span-1 md:col-span-2">
                        <Link to="/" className="flex items-center space-x-3 mb-6 group">
                            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2 rounded-xl shadow-lg">
                                <FaChartLine className="text-white text-2xl" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-2xl font-bold text-white tracking-tight group-hover:text-indigo-200 transition-colors duration-200">
                                    HGRD BI
                                </span>
                                <span className="text-sm text-indigo-300 font-medium tracking-wide">
                                    Enterprise Intelligence Platform
                                </span>
                            </div>
                        </Link>
                        <p className="text-gray-300 mb-6 max-w-md leading-relaxed">
                            Transforming business data into actionable insights with cutting-edge AI technology. 
                            Trusted by Fortune 500 companies worldwide.
                        </p>
                        <div className="flex space-x-4">
                            <a 
                                href="#" 
                                className="bg-white/10 hover:bg-white/20 p-3 rounded-xl transition-all duration-200 transform hover:-translate-y-1 border border-white/10 hover:border-indigo-400/30"
                            >
                                <FaTwitter className="text-indigo-300 hover:text-white transition-colors duration-200" />
                            </a>
                            <a 
                                href="#" 
                                className="bg-white/10 hover:bg-white/20 p-3 rounded-xl transition-all duration-200 transform hover:-translate-y-1 border border-white/10 hover:border-indigo-400/30"
                            >
                                <FaLinkedin className="text-indigo-300 hover:text-white transition-colors duration-200" />
                            </a>
                            <a 
                                href="#" 
                                className="bg-white/10 hover:bg-white/20 p-3 rounded-xl transition-all duration-200 transform hover:-translate-y-1 border border-white/10 hover:border-indigo-400/30"
                            >
                                <FaGithub className="text-indigo-300 hover:text-white transition-colors duration-200" />
                            </a>
                            <a 
                                href="mailto:contact@hgrdbi.com" 
                                className="bg-white/10 hover:bg-white/20 p-3 rounded-xl transition-all duration-200 transform hover:-translate-y-1 border border-white/10 hover:border-indigo-400/30"
                            >
                                <FaEnvelope className="text-indigo-300 hover:text-white transition-colors duration-200" />
                            </a>
                        </div>
                    </div>

                    {/* Product Links */}
                    <div>
                        <h3 className="font-bold text-lg mb-6 text-white flex items-center">
                            <FaRocket className="mr-2 text-indigo-400" />
                            Product
                        </h3>
                        <ul className="space-y-3">
                            {['AI Chatbot', 'Dashboards', 'Analytics', 'Predictions', 'Reports'].map((item) => (
                                <li key={item}>
                                    <Link 
                                        to={`/features/${item.toLowerCase()}`}
                                        className="text-gray-300 hover:text-white transition-colors duration-200 hover:translate-x-1 transform inline-block"
                                    >
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h3 className="font-bold text-lg mb-6 text-white flex items-center">
                            <FaShieldAlt className="mr-2 text-indigo-400" />
                            Company
                        </h3>
                        <ul className="space-y-3">
                            {['About Us', 'Careers', 'Security', 'Compliance', 'Contact'].map((item) => (
                                <li key={item}>
                                    <Link 
                                        to={`/${item.toLowerCase().replace(' ', '-')}`}
                                        className="text-gray-300 hover:text-white transition-colors duration-200 hover:translate-x-1 transform inline-block"
                                    >
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Trust Badges */}
                <div className="border-t border-indigo-800 pt-8 mb-6">
                    <div className="flex flex-wrap items-center justify-between">
                        <div className="flex items-center space-x-6 text-sm text-gray-400">
                            <div className="flex items-center space-x-2">
                                <FaShieldAlt className="text-green-500" />
                                <span>SOC 2 Certified</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <span>🔒</span>
                                <span>GDPR Compliant</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <span>⚡</span>
                                <span>99.9% Uptime</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-indigo-800 pt-6 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-gray-400 text-sm mb-4 md:mb-0">
                        © {new Date().getFullYear()} HGRD Business Intelligence. All rights reserved.
                    </p>
                    <div className="flex space-x-6 text-sm text-gray-400">
                        <Link to="/privacy" className="hover:text-white transition-colors duration-200">
                            Privacy Policy
                        </Link>
                        <Link to="/terms" className="hover:text-white transition-colors duration-200">
                            Terms of Service
                        </Link>
                        <Link to="/cookies" className="hover:text-white transition-colors duration-200">
                            Cookie Policy
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;