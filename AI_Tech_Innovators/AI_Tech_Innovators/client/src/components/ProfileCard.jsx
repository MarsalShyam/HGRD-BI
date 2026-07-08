// ProfileCard.jsx
import React, { useState, useEffect } from 'react';
import { FaUserCircle, FaEdit, FaCheck, FaTimes } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const ProfileCard = () => {
    const { user } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [name, setName] = useState('Member');
    const [role, setRole] = useState('Business Analyst');
    const [email, setEmail] = useState('member@company.com');

    // Update states when user object loads
    useEffect(() => {
        if (user) {
            setName(user.username || 'Member');
            setEmail(user.email || 'member@company.com');
        }
    }, [user]);

    const handleSave = () => {
        setIsEditing(false);
    };

    return (
        <motion.div
            className="p-6 bg-white rounded-xl shadow-lg border border-gray-100"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
        >
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                    <FaUserCircle className="text-indigo-500 text-5xl mr-4" />
                    <div>
                        {isEditing ? (
                            <input
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="text-2xl font-bold border-b border-indigo-400 focus:outline-none"
                            />
                        ) : (
                            <h2 className="text-2xl font-bold text-gray-800">{name}</h2>
                        )}
                        {isEditing ? (
                            <input
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                className="text-sm text-gray-500 border-b focus:outline-none"
                            />
                        ) : (
                            <p className="text-sm text-gray-500">{role}</p>
                        )}
                    </div>
                </div>
                {isEditing ? (
                    <div className="flex space-x-2">
                        <button onClick={handleSave} className="text-green-500 hover:text-green-600"><FaCheck size={20} /></button>
                        <button onClick={() => setIsEditing(false)} className="text-red-500 hover:text-red-600"><FaTimes size={20} /></button>
                    </div>
                ) : (
                    <button onClick={() => setIsEditing(true)} className="text-indigo-500 hover:text-indigo-600">
                        <FaEdit size={20} />
                    </button>
                )}
            </div>
            <div className="border-t pt-4">
                <p className="text-sm text-gray-600 font-medium">Email: <span className="text-indigo-600">{email}</span></p>
                <p className="text-sm text-gray-600 font-medium">Last Login: <span className="text-gray-500">Today, 6:00 PM</span></p>
            </div>
        </motion.div>
    );
};

export default ProfileCard;