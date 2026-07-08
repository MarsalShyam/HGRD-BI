// Header.jsx - Centered Links & Reverted Original Colors
import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FaChartLine, FaSignOutAlt, FaUser, FaChevronDown, FaBars, FaTimes } from 'react-icons/fa';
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
        if (path === '/') {
            return location.pathname === '/';
        }
        return location.pathname === path || location.pathname.startsWith(path + '/');
    };

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
    };

    const navLinks = [
        { path: '/', name: 'Home' },
        { path: '/features', name: 'Features' },
        { path: '/pricing', name: 'Pricing' },
        { path: '/services', name: 'Services' },
        { path: '/functions', name: 'Functions' },
        { path: '/about', name: 'About' },
        { path: '/contact', name: 'Contact' }
    ];

    return (
        <header className="w-full bg-gradient-to-r from-gray-900 to-indigo-900 shadow-2xl sticky top-0 z-50 border-b border-indigo-600">
            <nav className="max-w-7xl mx-auto px-6 py-4">
                <div className="flex justify-between items-center w-full">

                    {/* Left Side: Logo & Brand Name */}
                    <Link
                        to="/"
                        className="flex items-center space-x-3 group min-w-[150px]"
                        onClick={closeMobileMenu}
                    >
                        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2 rounded-xl shadow-lg">
                            <FaChartLine className="text-white text-2xl" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xl font-bold text-white tracking-tight">
                                HGRD BI
                            </span>
                            <span className="text-xs text-indigo-300 font-medium tracking-wide">
                                Business Intelligence
                            </span>
                        </div>
                    </Link>

                    {/* Center: Center Tab Pages (Desktop) */}
                    <div className="hidden lg:flex items-center justify-center flex-1 space-x-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`px-3 py-2 rounded-lg font-medium text-xs transition-all duration-200 ${isActiveRoute(link.path)
                                    ? 'bg-white/10 text-white border-b-2 border-indigo-400'
                                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}

                        {/* Go to Dashboard button if logged in */}
                        {user && (
                            <Link
                                to="/app"
                                className="px-3 py-2 rounded-lg font-semibold text-xs text-indigo-300 hover:text-white hover:bg-white/5 border border-indigo-500/25"
                            >
                                Dashboard App
                            </Link>
                        )}
                    </div>

                    {/* Right Side: Auth / Profile Dropdown (Desktop) */}
                    <div className="hidden lg:flex items-center justify-end min-w-[150px]">
                        {user ? (
                            <div className="relative">
                                <button
                                    onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                                    className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-all duration-200 border border-white/10"
                                >
                                    <div className="w-7 h-7 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
                                        <FaUser className="text-white text-xs" />
                                    </div>
                                    <span className="text-white font-medium text-sm">
                                        {user.username || 'User'}
                                    </span>
                                    <FaChevronDown className={`text-indigo-300 text-[10px] transition-transform duration-200 ${isProfileDropdownOpen ? 'rotate-180' : ''
                                        }`} />
                                </button>

                                {isProfileDropdownOpen && (
                                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-2xl border border-gray-200 py-2 z-50 text-gray-800">
                                        <div className="px-4 py-3 border-b border-gray-100">
                                            <p className="text-sm font-medium text-gray-900">{user.username}</p>
                                            <p className="text-xs text-gray-500 truncate">{user.email}</p>
                                        </div>
                                        <button
                                            onClick={handleSignOut}
                                            className="w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors duration-150 flex items-center space-x-2"
                                        >
                                            <FaSignOutAlt className="text-sm" />
                                            <span>Sign Out</span>
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="flex items-center space-x-2">
                                <Link
                                    to="/signup"
                                    className="px-4 py-2 text-gray-300 hover:text-white font-medium text-sm transition-colors duration-200"
                                >
                                    Sign Up
                                </Link>
                                <Link
                                    to="/signin"
                                    className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-5 py-2 rounded-lg font-semibold hover:from-indigo-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 border border-indigo-400/30 text-sm"
                                >
                                    Sign In
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={toggleMobileMenu}
                        className="lg:hidden text-white p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors duration-200"
                    >
                        {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isMobileMenuOpen && (
                    <div className="lg:hidden mt-4 pb-4 border-t border-white/10 pt-4">
                        <div className="flex flex-col space-y-3">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`px-4 py-3 rounded-lg font-medium transition-all duration-200 ${isActiveRoute(link.path)
                                        ? 'bg-white/10 text-white'
                                        : 'text-gray-300 hover:text-white hover:bg-white/5'
                                        }`}
                                    onClick={closeMobileMenu}
                                >
                                    {link.name}
                                </Link>
                            ))}

                            {user ? (
                                <>
                                    <Link
                                        to="/app"
                                        className="px-4 py-3 rounded-lg font-semibold bg-white/10 text-indigo-300 text-center"
                                        onClick={closeMobileMenu}
                                    >
                                        Dashboard App
                                    </Link>

                                    <div className="px-4 py-3 border-t border-white/10 mt-2 pt-4">
                                        <div className="flex items-center space-x-3 mb-3">
                                            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center">
                                                <FaUser className="text-white text-sm" />
                                            </div>
                                            <div>
                                                <p className="text-white font-medium text-sm">{user.username}</p>
                                                <p className="text-indigo-300 text-xs truncate">{user.email}</p>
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