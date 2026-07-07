// Header.jsx - ENHANCED PROFESSIONAL DESIGN
import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FaChartLine, FaUpload, FaSignOutAlt, FaUser, FaChevronDown, FaBars, FaTimes } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const Header = () => {
    const { user, signOut } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

    const handleSignOut = () => {
        signOut();
        navigate('/signin');
        setIsProfileDropdownOpen(false);
    };

    const isActiveRoute = (path) => {
        return location.pathname === path || location.pathname.startsWith(path + '/');
    };

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
    };

    return (
        <header className="w-full sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-white/10 shadow-2xl">
            <nav className="max-w-7xl mx-auto px-6 py-4">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <Link 
                        to="/" 
                        className="flex items-center space-x-3 group"
                        onClick={closeMobileMenu}
                    >
                        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2 rounded-xl shadow-lg shadow-indigo-500/20">
                            <FaChartLine className="text-white text-2xl" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xl font-bold text-white tracking-tight">
                                HGRD BI
                            </span>
                            <span className="text-xs text-indigo-400 font-medium tracking-wide">
                                Business Intelligence
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-1">
                        <Link 
                            to="/" 
                            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                                isActiveRoute('/') 
                                    ? 'bg-white/10 text-white border-b-2 border-indigo-400' 
                                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                            }`}
                        >
                            Home
                        </Link>
                        
                        {user ? (
                            <>
                                <Link 
                                    to="/app" 
                                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                                        isActiveRoute('/app') && !isActiveRoute('/app/chat') && !isActiveRoute('/app/upload')
                                            ? 'bg-white/10 text-white border-b-2 border-indigo-400' 
                                            : 'text-gray-300 hover:text-white hover:bg-white/5'
                                    }`}
                                >
                                    Dashboard
                                </Link>

                                <Link 
                                    to="/app/chat" 
                                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                                        isActiveRoute('/app/chat')
                                            ? 'bg-white/10 text-white border-b-2 border-indigo-400' 
                                            : 'text-gray-300 hover:text-white hover:bg-white/5'
                                    }`}
                                >
                                    AI Chatbot
                                </Link>
                                
                                <Link 
                                    to="/app/upload" 
                                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 ${
                                        isActiveRoute('/app/upload')
                                            ? 'bg-white/10 text-white border-b-2 border-indigo-400' 
                                            : 'text-gray-300 hover:text-white hover:bg-white/5'
                                    }`}
                                >
                                    <FaUpload className="text-sm" />
                                    <span>Upload Data</span>
                                </Link>

                                {/* User Profile Dropdown */}
                                <div className="relative ml-2">
                                    <button
                                        onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                                        className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-all duration-200 border border-white/10"
                                    >
                                        <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
                                            <FaUser className="text-white text-sm" />
                                        </div>
                                        <span className="text-white font-medium text-sm">
                                            {user.username || 'User'}
                                        </span>
                                        <FaChevronDown className={`text-indigo-300 text-xs transition-transform duration-200 ${
                                            isProfileDropdownOpen ? 'rotate-180' : ''
                                        }`} />
                                    </button>

                                    {isProfileDropdownOpen && (
                                        <div className="absolute right-0 mt-2 w-48 bg-slate-900 rounded-xl shadow-2xl border border-white/10 py-2 z-50">
                                            <div className="px-4 py-3 border-b border-white/10">
                                                <p className="text-sm font-medium text-slate-100">{user.username}</p>
                                                <p className="text-xs text-slate-400 truncate">{user.email}</p>
                                            </div>
                                            <button
                                                onClick={handleSignOut}
                                                className="w-full text-left px-4 py-3 text-sm text-red-400 hover:bg-red-950/30 transition-colors duration-150 flex items-center space-x-2"
                                            >
                                                <FaSignOutAlt className="text-sm" />
                                                <span>Sign Out</span>
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </>
                        ) : (
                            <div className="flex items-center space-x-3">
                                <Link 
                                    to="/signup" 
                                    className="px-6 py-2 text-gray-300 hover:text-white font-medium transition-colors duration-200"
                                >
                                    Sign Up
                                </Link>
                                <Link 
                                    to="/signin" 
                                    className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:from-indigo-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 border border-indigo-400/30"
                                >
                                    Sign In
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button 
                        onClick={toggleMobileMenu}
                        className="md:hidden text-white p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors duration-200"
                    >
                        {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isMobileMenuOpen && (
                    <div className="md:hidden mt-4 pb-4 border-t border-white/10 pt-4">
                        <div className="flex flex-col space-y-3">
                            <Link 
                                to="/" 
                                className={`px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                                    isActiveRoute('/') 
                                        ? 'bg-white/10 text-white' 
                                        : 'text-gray-300 hover:text-white hover:bg-white/5'
                                }`}
                                onClick={closeMobileMenu}
                            >
                                Home
                            </Link>
                            
                            {user ? (
                                <>
                                    <Link 
                                        to="/app" 
                                        className={`px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                                            isActiveRoute('/app') && !isActiveRoute('/app/chat') && !isActiveRoute('/app/upload')
                                                ? 'bg-white/10 text-white' 
                                                : 'text-gray-300 hover:text-white hover:bg-white/5'
                                        }`}
                                        onClick={closeMobileMenu}
                                    >
                                        Dashboard
                                    </Link>

                                    <Link 
                                        to="/app/chat" 
                                        className={`px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                                            isActiveRoute('/app/chat')
                                                ? 'bg-white/10 text-white' 
                                                : 'text-gray-300 hover:text-white hover:bg-white/5'
                                        }`}
                                        onClick={closeMobileMenu}
                                    >
                                        AI Chatbot
                                    </Link>
                                    
                                    <Link 
                                        to="/app/upload" 
                                        className={`px-4 py-3 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 ${
                                            isActiveRoute('/app/upload')
                                                ? 'bg-white/10 text-white' 
                                                : 'text-gray-300 hover:text-white hover:bg-white/5'
                                        }`}
                                        onClick={closeMobileMenu}
                                    >
                                        <FaUpload className="text-sm" />
                                        <span>Upload Data</span>
                                    </Link>

                                    <div className="px-4 py-3 border-t border-white/10 mt-2 pt-4">
                                        <div className="flex items-center space-x-3 mb-3">
                                            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
                                                <FaUser className="text-white text-sm" />
                                            </div>
                                            <div>
                                                <p className="text-white font-medium text-sm">{user.username}</p>
                                                <p className="text-indigo-300 text-xs">{user.email}</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={handleSignOut}
                                            className="w-full bg-red-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-700 transition-colors duration-200 flex items-center justify-center space-x-2"
                                        >
                                            <FaSignOutAlt className="text-sm" />
                                            <span>Sign Out</span>
                                        </button>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <Link 
                                        to="/signup" 
                                        className="px-4 py-3 text-gray-300 hover:text-white font-medium transition-colors duration-200 text-center border border-white/10 rounded-lg"
                                        onClick={closeMobileMenu}
                                    >
                                        Sign Up
                                    </Link>
                                    <Link 
                                        to="/signin" 
                                        className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-4 py-3 rounded-lg font-semibold hover:from-indigo-600 hover:to-purple-700 transition-all duration-200 text-center"
                                        onClick={closeMobileMenu}
                                    >
                                        Sign In
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
};

export default Header;