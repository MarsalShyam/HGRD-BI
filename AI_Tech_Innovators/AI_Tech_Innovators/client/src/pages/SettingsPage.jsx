import React from 'react';
import { useAuth } from '../context/AuthContext';
import { FaUser, FaEnvelope, FaShieldAlt, FaSave } from 'react-icons/fa';

const SettingsPage = () => {
    const { user } = useAuth();

    return (
        <main className="p-6 max-w-4xl mx-auto space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Account Settings</h1>
                <p className="text-sm text-gray-500 mt-1">Manage your profile details and security settings.</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 space-y-6">
                <div className="flex items-center space-x-4 border-b border-gray-100 pb-4">
                    <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 text-lg font-bold">
                        {user?.username ? user.username[0].toUpperCase() : 'U'}
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-900">{user?.username || 'User'}</h3>
                        <p className="text-xs text-gray-500">Workspace Member</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-gray-700 flex items-center">
                            <FaUser className="mr-2 text-gray-400" />
                            Username
                        </label>
                        <input
                            type="text"
                            value={user?.username || ''}
                            readOnly
                            className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-xs text-gray-500 cursor-not-allowed"
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-gray-700 flex items-center">
                            <FaEnvelope className="mr-2 text-gray-400" />
                            Email Address
                        </label>
                        <input
                            type="email"
                            value={user?.email || ''}
                            readOnly
                            className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-xs text-gray-500 cursor-not-allowed"
                        />
                    </div>
                </div>

                <div className="border-t border-gray-150 pt-6 flex justify-end">
                    <button className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg text-xs font-semibold shadow-sm transition-colors">
                        <FaSave className="text-xs" />
                        <span>Save Settings</span>
                    </button>
                </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 space-y-4">
                <h3 className="text-sm font-bold text-gray-900 flex items-center">
                    <FaShieldAlt className="mr-2 text-indigo-500" />
                    Security Settings
                </h3>
                <p className="text-xs text-gray-500">
                    Two-factor authentication and database API connectors are disabled in MVP v1. Contact system administrator for details.
                </p>
            </div>
        </main>
    );
};

export default SettingsPage;
