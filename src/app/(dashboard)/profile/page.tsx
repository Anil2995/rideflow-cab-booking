'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/store/useAppStore';
import { motion } from 'framer-motion';
import {
    User, Mail, Phone, Car, Star, Shield,
    Settings, LogOut, ChevronRight, Edit3,
    Save, X, MapPin, CreditCard, Bell,
    Moon, Globe, Lock, CheckCircle2, ArrowRightLeft
} from 'lucide-react';

export default function ProfilePage() {
    const router = useRouter();
    const { currentUser, setCurrentUser, updateUserRole, rideHistory, payments, driverEarnings } = useAppStore();
    const [editing, setEditing] = useState(false);
    const [editForm, setEditForm] = useState({
        name: currentUser?.name || '',
        email: currentUser?.email || '',
        phone: currentUser?.phone || '',
    });

    const totalSpent = rideHistory.filter(r => r.status === 'completed').reduce((s, r) => s + r.fare, 0);
    const completedRides = rideHistory.filter(r => r.status === 'completed').length;

    const handleSave = () => {
        if (currentUser) {
            setCurrentUser({ ...currentUser, ...editForm });
        }
        setEditing(false);
    };

    const handleLogout = () => {
        setCurrentUser(null);
        router.push('/');
    };

    const handleRoleSwitch = () => {
        const newRole = currentUser?.role === 'rider' ? 'driver' : 'rider';
        updateUserRole(newRole);
        router.push(newRole === 'driver' ? '/driver' : '/dashboard');
    };

    const settingsItems = [
        { icon: MapPin, label: 'Saved Places', sublabel: 'Home, Work, Favorites', color: 'text-[#b3a8ff]', bg: 'bg-[#7c6cf0]/15' },
        { icon: CreditCard, label: 'Payment Methods', sublabel: '•••• 4242, UPI', color: 'text-[#55efc4]', bg: 'bg-[#00d2c6]/15' },
        { icon: Bell, label: 'Notifications', sublabel: 'Push, Email, SMS', color: 'text-[#ffd866]', bg: 'bg-[#fdcb6e]/15' },
        { icon: Shield, label: 'Safety', sublabel: 'Emergency contacts, trip sharing', color: 'text-[#ff6b6b]', bg: 'bg-[#ff6b6b]/15' },
        { icon: Lock, label: 'Privacy', sublabel: 'Data, permissions', color: 'text-[#74b9ff]', bg: 'bg-[#74b9ff]/15' },
        { icon: Globe, label: 'Language', sublabel: 'English', color: 'text-[#b3a8ff]', bg: 'bg-[#7c6cf0]/15' },
        { icon: Moon, label: 'Appearance', sublabel: 'Dark mode', color: 'text-[#ffd866]', bg: 'bg-[#fdcb6e]/15' },
    ];

    if (!currentUser) return null;

    return (
        <div className="p-5 md:p-8 space-y-7 max-w-3xl mx-auto">
            {/* Profile Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card p-0 overflow-hidden"
            >
                {/* Cover gradient */}
                <div className="h-28 bg-gradient-to-r from-[#7c6cf0] via-[#5f50e0] to-[#00d2c6] relative">
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wOCkiPjxwYXRoIGQ9Ik0zNiAxOGMwLTkuOTQtOC4wNi0xOC0xOC0xOFMwIDguMDYgMCAxOHM4LjA2IDE4IDE4IDE4IDMtOC4wNiAxOC0xOC0xOHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30" />
                </div>

                <div className="px-6 pb-6 -mt-12">
                    <div className="flex items-end gap-4 mb-6">
                        {/* Avatar */}
                        <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#7c6cf0] to-[#00d2c6] flex items-center justify-center text-white text-3xl font-black border-4 border-[#0c0c1d] shadow-xl">
                            {currentUser.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="pb-1">
                            <h1 className="text-2xl font-black text-white">{currentUser.name}</h1>
                            <div className="flex items-center gap-3 mt-1">
                                <span className="flex items-center gap-1.5 text-sm font-semibold text-[#ffd866]">
                                    <Star className="w-4 h-4 fill-[#ffd866]" /> {currentUser.rating}
                                </span>
                                <span className="text-[#3d3d6a]">·</span>
                                <span className="text-sm text-[#9494b8] font-medium">{currentUser.totalRides} rides</span>
                                <span className="text-[#3d3d6a]">·</span>
                                <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${currentUser.role === 'driver'
                                        ? 'bg-[#00d2c6]/15 text-[#55efc4] border border-[#00d2c6]/30'
                                        : 'bg-[#7c6cf0]/15 text-[#b3a8ff] border border-[#7c6cf0]/30'
                                    }`}>
                                    {currentUser.role}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Edit Button */}
                    {!editing ? (
                        <button
                            onClick={() => setEditing(true)}
                            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#7c6cf0]/15 text-[#b3a8ff] text-sm font-bold hover:bg-[#7c6cf0]/25 transition-all border border-[#7c6cf0]/20"
                        >
                            <Edit3 className="w-4 h-4" /> Edit Profile
                        </button>
                    ) : (
                        <div className="space-y-3 mt-2">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label className="text-xs font-bold text-[#9494b8] uppercase tracking-wider mb-1 block">Full Name</label>
                                    <input
                                        value={editForm.name}
                                        onChange={e => setEditForm({ ...editForm, name: e.target.value })}
                                        className="input-field"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-[#9494b8] uppercase tracking-wider mb-1 block">Phone</label>
                                    <input
                                        value={editForm.phone}
                                        onChange={e => setEditForm({ ...editForm, phone: e.target.value })}
                                        className="input-field"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="text-xs font-bold text-[#9494b8] uppercase tracking-wider mb-1 block">Email</label>
                                <input
                                    value={editForm.email}
                                    onChange={e => setEditForm({ ...editForm, email: e.target.value })}
                                    className="input-field"
                                />
                            </div>
                            <div className="flex gap-2">
                                <button onClick={handleSave} className="btn-primary flex items-center gap-2 py-3 text-sm">
                                    <Save className="w-4 h-4" /> Save Changes
                                </button>
                                <button onClick={() => setEditing(false)} className="btn-secondary py-3 text-sm flex items-center gap-2">
                                    <X className="w-4 h-4" /> Cancel
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </motion.div>

            {/* Quick Info */}
            {!editing && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 }}
                    className="card"
                >
                    <h3 className="text-sm font-bold text-[#9494b8] uppercase tracking-wider mb-4">Contact Info</h3>
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-[#7c6cf0]/15 flex items-center justify-center">
                                <Mail className="w-5 h-5 text-[#b3a8ff]" />
                            </div>
                            <div>
                                <p className="text-xs text-[#6b6b8d] font-semibold">Email</p>
                                <p className="text-sm font-semibold text-white">{currentUser.email}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-[#00d2c6]/15 flex items-center justify-center">
                                <Phone className="w-5 h-5 text-[#55efc4]" />
                            </div>
                            <div>
                                <p className="text-xs text-[#6b6b8d] font-semibold">Phone</p>
                                <p className="text-sm font-semibold text-white">{currentUser.phone}</p>
                            </div>
                        </div>
                        {currentUser.vehicleInfo && (
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-[#fdcb6e]/15 flex items-center justify-center">
                                    <Car className="w-5 h-5 text-[#ffd866]" />
                                </div>
                                <div>
                                    <p className="text-xs text-[#6b6b8d] font-semibold">Vehicle</p>
                                    <p className="text-sm font-semibold text-white">
                                        {currentUser.vehicleInfo.color} {currentUser.vehicleInfo.make} {currentUser.vehicleInfo.model} · {currentUser.vehicleInfo.licensePlate}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </motion.div>
            )}

            {/* Stats */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="grid grid-cols-3 gap-3"
            >
                <div className="card text-center bg-gradient-to-br from-[#7c6cf0]/12 to-transparent border-[#7c6cf0]/20">
                    <p className="text-3xl font-black text-white">{completedRides}</p>
                    <p className="text-xs font-bold text-[#9494b8] mt-1">Rides</p>
                </div>
                <div className="card text-center bg-gradient-to-br from-[#00d2c6]/12 to-transparent border-[#00d2c6]/20">
                    <p className="text-3xl font-black text-[#55efc4]">₹{totalSpent.toLocaleString()}</p>
                    <p className="text-xs font-bold text-[#9494b8] mt-1">{currentUser.role === 'driver' ? 'Earnings' : 'Spent'}</p>
                </div>
                <div className="card text-center bg-gradient-to-br from-[#fdcb6e]/12 to-transparent border-[#fdcb6e]/20">
                    <p className="text-3xl font-black text-[#ffd866]">{currentUser.rating}</p>
                    <p className="text-xs font-bold text-[#9494b8] mt-1">Rating</p>
                </div>
            </motion.div>

            {/* Settings */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="card"
            >
                <h3 className="text-sm font-bold text-[#9494b8] uppercase tracking-wider mb-4">Settings</h3>
                <div className="space-y-1">
                    {settingsItems.map((item, idx) => (
                        <button
                            key={idx}
                            className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-[#1a1a3a] transition-all group"
                        >
                            <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center`}>
                                <item.icon className={`w-5 h-5 ${item.color}`} />
                            </div>
                            <div className="flex-1 text-left">
                                <p className="text-sm font-bold text-white">{item.label}</p>
                                <p className="text-xs text-[#6b6b8d]">{item.sublabel}</p>
                            </div>
                            <ChevronRight className="w-4 h-4 text-[#3d3d6a] group-hover:text-[#7c6cf0] transition-colors" />
                        </button>
                    ))}
                </div>
            </motion.div>

            {/* Role Switch & Logout */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="space-y-3"
            >
                <button
                    onClick={handleRoleSwitch}
                    className="w-full card flex items-center gap-3 p-4 border-[#7c6cf0]/25 hover:border-[#7c6cf0]/50 transition-all"
                >
                    <div className="w-10 h-10 rounded-xl bg-[#7c6cf0]/15 flex items-center justify-center">
                        <ArrowRightLeft className="w-5 h-5 text-[#b3a8ff]" />
                    </div>
                    <div className="flex-1 text-left">
                        <p className="text-sm font-bold text-white">Switch to {currentUser.role === 'rider' ? 'Driver' : 'Rider'} Mode</p>
                        <p className="text-xs text-[#6b6b8d]">Currently in {currentUser.role} mode</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-[#7c6cf0]" />
                </button>

                <button
                    onClick={handleLogout}
                    className="w-full card flex items-center gap-3 p-4 border-[#ff6b6b]/20 hover:border-[#ff6b6b]/50 hover:bg-[#ff6b6b]/5 transition-all"
                >
                    <div className="w-10 h-10 rounded-xl bg-[#ff6b6b]/15 flex items-center justify-center">
                        <LogOut className="w-5 h-5 text-[#ff6b6b]" />
                    </div>
                    <p className="text-sm font-bold text-[#ff6b6b]">Sign Out</p>
                </button>
            </motion.div>
        </div>
    );
}
