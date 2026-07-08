import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { FaChartBar, FaUpload, FaRobot, FaFileAlt, FaCog, FaSearch, FaBell, FaUserCircle, FaSignOutAlt, FaTimes, FaBars } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const DashboardLayout = () => {
    const { user, signOut } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const menuItems = [
        { path: '/app', name: 'Dashboard', icon: <FaChartBar className="text-sm" /> },
        { path: '/app/upload', name: 'Upload Dataset', icon: <FaUpload className="text-sm" /> },
        { path: '/app/chat', name: 'AI Chat', icon: <FaRobot className="text-sm" /> },
        { path: '/app/reports', name: 'Reports', icon: <FaFileAlt className="text-sm" /> },
        { path: '/app/settings', name: 'Settings', icon: <FaCog className="text-sm" /> }
    ];

    const isActive = (path) => {
        if (path === '/app') {
            return location.pathname === '/app';
        }
        return location.pathname === path || location.pathname.startsWith(path + '/');
    };

    const handleSignOut = () => {
        signOut();
        navigate('/signin');
    };

    return (
        <div className="flex h-screen bg-gray-50 overflow-hidden font-sans print:bg-white print:h-auto print:overflow-visible">
            {/* Sidebar */}
            <aside className={`bg-white border-r border-gray-200 z-30 transition-all duration-300 flex flex-col justify-between print:hidden ${isSidebarOpen ? 'w-64' : 'w-20'
                }`}>
                {/* Logo Area */}
                <div>
                    <div className="h-16 flex items-center justify-between px-6 border-b border-gray-100">
                        <Link to="/" className={`flex items-center space-x-3 group ${!isSidebarOpen && 'justify-center w-full'}`}>
                            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2 rounded-lg text-white shadow-md">
                                <FaChartBar className="text-base" />
                            </div>
                            {isSidebarOpen && (
                                <div className="flex flex-col">
                                    <span className="text-base font-bold text-gray-900 tracking-tight">HGRD BI</span>
                                    <span className="text-[10px] text-gray-500 font-medium">Enterprise Intelligence</span>
                                </div>
                            )}
                        </Link>
                        {isSidebarOpen && (
                            <button onClick={() => setIsSidebarOpen(false)} className="text-gray-400 hover:text-gray-600 md:block hidden">
                                <FaTimes className="text-xs" />
                            </button>
                        )}
                    </div>

                    {/* Navigation Menu */}
                    <nav className="p-4 space-y-1">
                        {menuItems.map((item) => {
                            const active = isActive(item.path);
                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={`flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${active
                                        ? 'bg-indigo-50 text-indigo-700'
                                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                        } ${!isSidebarOpen && 'justify-center'}`}
                                >
                                    <div className={`${active ? 'text-indigo-600' : 'text-gray-400'}`}>
                                        {item.icon}
                                    </div>
                                    {isSidebarOpen && <span>{item.name}</span>}
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                {/* Bottom User Area */}
                <div className="p-4 border-t border-gray-100">
                    <button
                        onClick={handleSignOut}
                        className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 transition-all duration-200 ${!isSidebarOpen && 'justify-center'
                            }`}
                    >
                        <FaSignOutAlt className="text-sm" />
                        {isSidebarOpen && <span>Sign Out</span>}
                    </button>
                </div>
            </aside>

            {/* Main Content Side */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Top Navigation */}
                <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 z-10 print:hidden">
                    <div className="flex items-center space-x-4">
                        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-gray-500 hover:text-gray-700">
                            <FaBars className="text-sm" />
                        </button>

                        {/* Search Bar */}
                        <div className="relative md:block hidden">
                            <input
                                type="text"
                                placeholder="Search queries or datasets..."
                                className="pl-9 pr-4 py-1.5 bg-gray-100 border-none rounded-lg text-xs w-64 focus:outline-none focus:ring-1 focus:ring-indigo-500/20 text-gray-700 placeholder-gray-400"
                            />
                            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[10px]" />
                        </div>
                    </div>

                    {/* Right Toolbar */}
                    <div className="flex items-center space-x-4">
                        {/* Notifications */}
                        <button className="relative p-1.5 bg-gray-50 text-gray-500 hover:text-gray-700 rounded-lg border border-gray-100 transition-colors">
                            <FaBell className="text-xs" />
                            <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-indigo-600 rounded-full"></span>
                        </button>

                        {/* User Profile */}
                        <div className="flex items-center space-x-2 border-l border-gray-200 pl-4">
                            <FaUserCircle className="text-indigo-500 text-xl" />
                            <div className="flex flex-col md:block hidden">
                                <span className="text-xs font-bold text-gray-900 block leading-tight">{user?.username || 'User'}</span>
                                <span className="text-[10px] text-gray-500 block leading-tight">{user?.email || 'member'}</span>
                            </div>
                        </div>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto bg-gray-50 print:overflow-visible print:bg-white">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default DashboardLayout;
