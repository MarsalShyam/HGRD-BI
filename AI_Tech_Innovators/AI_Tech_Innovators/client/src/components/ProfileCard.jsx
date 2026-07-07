// ProfileCard.jsx
import React, { useState } from 'react';
import { FaUserCircle, FaEdit, FaCheck, FaTimes } from 'react-icons/fa';
import { motion } from 'framer-motion';

const ProfileCard = () => {
    const [isEditing, setIsEditing] = useState(false);
    const [name, setName] = useState('John Doe');
    const [role, setRole] = useState('Marketing Manager, East Region');
    const [email, setEmail] = useState('john.doe@infynd.com');

    const handleSave = () => {
        setIsEditing(false);
    };

    return (
        <motion.div 
            className="p-6 bg-slate-900/60 border border-white/10 rounded-xl shadow-xl backdrop-blur-md"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
        >
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center min-w-0">
                    <FaUserCircle className="text-indigo-400 text-5xl mr-4 min-w-12" />
                    <div className="min-w-0 flex-1">
                        {isEditing ? (
                            <input 
                                value={name} 
                                onChange={(e) => setName(e.target.value)}
                                className="text-xl font-bold bg-slate-950 border border-indigo-500 rounded px-2 py-0.5 text-white focus:outline-none w-full"
                            />
                        ) : (
                            <h2 className="text-xl font-bold text-white truncate">{name}</h2>
                        )}
                        <div className="mt-1">
                            {isEditing ? (
                                <input 
                                    value={role} 
                                    onChange={(e) => setRole(e.target.value)}
                                    className="text-xs bg-slate-950 border border-white/10 rounded px-2 py-0.5 text-slate-300 focus:outline-none w-full"
                                />
                            ) : (
                                <p className="text-xs text-slate-400 truncate">{role}</p>
                            )}
                        </div>
                    </div>
                </div>
                {isEditing ? (
                    <div className="flex space-x-2 ml-2">
                        <button onClick={handleSave} className="text-emerald-400 hover:text-emerald-500"><FaCheck size={16} /></button>
                        <button onClick={() => setIsEditing(false)} className="text-rose-400 hover:text-rose-500"><FaTimes size={16} /></button>
                    </div>
                ) : (
                    <button onClick={() => setIsEditing(true)} className="text-indigo-400 hover:text-indigo-500 ml-2">
                        <FaEdit size={16} />
                    </button>
                )}
            </div>
            <div className="border-t border-white/5 pt-4 space-y-1">
                <p className="text-xs text-slate-400 font-medium">Email: <span className="text-indigo-400">{email}</span></p>
                <p className="text-xs text-slate-400 font-medium">Last Login: <span className="text-slate-500">Today, 6:00 PM</span></p>
            </div>
        </motion.div>
    );
};

export default ProfileCard;