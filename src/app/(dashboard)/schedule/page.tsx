'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Calendar, Clock, MapPin, Plus, Trash2,
    CheckCircle2, AlertCircle, Car, Navigation,
    ArrowRight, Bell, X
} from 'lucide-react';
import toast from 'react-hot-toast';

interface ScheduledRide {
    id: string;
    pickup: string;
    dropoff: string;
    date: string;
    time: string;
    rideType: string;
    status: 'upcoming' | 'completed' | 'cancelled';
    estimatedFare: number;
    reminderSet: boolean;
}

const defaultScheduled: ScheduledRide[] = [
    {
        id: 'sched-1',
        pickup: 'HITEC City, Hyderabad',
        dropoff: 'RGIA Airport, Shamshabad',
        date: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
        time: '06:30',
        rideType: 'premium',
        status: 'upcoming',
        estimatedFare: 850,
        reminderSet: true,
    },
    {
        id: 'sched-2',
        pickup: 'Banjara Hills, Road No 12',
        dropoff: 'Gachibowli IT Park',
        date: new Date(Date.now() + 86400000 * 5).toISOString().split('T')[0],
        time: '09:00',
        rideType: 'economy',
        status: 'upcoming',
        estimatedFare: 220,
        reminderSet: false,
    },
    {
        id: 'sched-3',
        pickup: 'Secunderabad Railway Station',
        dropoff: 'Charminar',
        date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
        time: '14:00',
        rideType: 'comfort',
        status: 'completed',
        estimatedFare: 180,
        reminderSet: true,
    },
];

const rideTypeConfig: Record<string, { label: string; color: string; bg: string; emoji: string }> = {
    economy: { label: 'Economy', color: 'text-[#55efc4]', bg: 'bg-[#00d2c6]/15', emoji: '🚗' },
    comfort: { label: 'Comfort', color: 'text-[#b3a8ff]', bg: 'bg-[#7c6cf0]/15', emoji: '🚙' },
    premium: { label: 'Premium', color: 'text-[#ffd866]', bg: 'bg-[#fdcb6e]/15', emoji: '🏎️' },
    xl: { label: 'XL', color: 'text-[#74b9ff]', bg: 'bg-[#74b9ff]/15', emoji: '🚐' },
};

export default function ScheduleRidePage() {
    const [scheduled, setScheduled] = useState<ScheduledRide[]>(defaultScheduled);
    const [showAddModal, setShowAddModal] = useState(false);
    const [form, setForm] = useState({
        pickup: '', dropoff: '', date: '', time: '', rideType: 'economy',
    });

    const upcoming = scheduled.filter(r => r.status === 'upcoming').sort((a, b) =>
        new Date(`${a.date}T${a.time}`).getTime() - new Date(`${b.date}T${b.time}`).getTime()
    );
    const past = scheduled.filter(r => r.status !== 'upcoming');

    const handleSchedule = () => {
        if (!form.pickup || !form.dropoff || !form.date || !form.time) {
            toast.error('Please fill in all fields');
            return;
        }

        const schedDate = new Date(`${form.date}T${form.time}`);
        if (schedDate <= new Date()) {
            toast.error('Please select a future date and time');
            return;
        }

        const newRide: ScheduledRide = {
            id: `sched-${Date.now()}`,
            ...form,
            status: 'upcoming',
            estimatedFare: Math.round(150 + Math.random() * 500),
            reminderSet: false,
        };

        setScheduled(prev => [...prev, newRide]);
        setShowAddModal(false);
        setForm({ pickup: '', dropoff: '', date: '', time: '', rideType: 'economy' });
        toast.success('Ride scheduled successfully! 🗓️');
    };

    const handleCancel = (id: string) => {
        setScheduled(prev => prev.map(r =>
            r.id === id ? { ...r, status: 'cancelled' as const } : r
        ));
        toast.success('Scheduled ride cancelled');
    };

    const toggleReminder = (id: string) => {
        setScheduled(prev => prev.map(r =>
            r.id === id ? { ...r, reminderSet: !r.reminderSet } : r
        ));
        const ride = scheduled.find(r => r.id === id);
        toast.success(ride?.reminderSet ? 'Reminder removed' : 'Reminder set! 🔔');
    };

    const getTimeUntil = (date: string, time: string) => {
        const target = new Date(`${date}T${time}`);
        const diff = target.getTime() - Date.now();
        if (diff < 0) return 'Past';
        const days = Math.floor(diff / 86400000);
        const hours = Math.floor((diff % 86400000) / 3600000);
        if (days > 0) return `${days}d ${hours}h`;
        const mins = Math.floor((diff % 3600000) / 60000);
        return `${hours}h ${mins}m`;
    };

    const today = new Date().toISOString().split('T')[0];

    return (
        <div className="p-5 md:p-8 space-y-7 max-w-4xl mx-auto">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between flex-wrap gap-4"
            >
                <div>
                    <h1 className="text-3xl md:text-4xl font-black tracking-tight">
                        Schedule <span className="gradient-text">Ride</span>
                    </h1>
                    <p className="text-[#9494b8] text-base mt-1">Plan your rides in advance</p>
                </div>
                <button onClick={() => setShowAddModal(true)}
                    className="btn-primary flex items-center gap-2 text-sm">
                    <Plus className="w-4 h-4" /> Schedule New
                </button>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
                    className="card bg-gradient-to-br from-[#7c6cf0]/15 to-[#7c6cf0]/5 border-[#7c6cf0]/25"
                >
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-11 h-11 rounded-xl bg-[#7c6cf0]/20 flex items-center justify-center">
                            <Calendar className="w-5 h-5 text-[#b3a8ff]" />
                        </div>
                        <span className="text-sm font-semibold text-[#9494b8]">Upcoming</span>
                    </div>
                    <p className="text-3xl font-black text-white">{upcoming.length}</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                    className="card bg-gradient-to-br from-[#00d2c6]/15 to-[#00d2c6]/5 border-[#00d2c6]/25"
                >
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-11 h-11 rounded-xl bg-[#00d2c6]/20 flex items-center justify-center">
                            <CheckCircle2 className="w-5 h-5 text-[#55efc4]" />
                        </div>
                        <span className="text-sm font-semibold text-[#9494b8]">Completed</span>
                    </div>
                    <p className="text-3xl font-black text-[#55efc4]">
                        {past.filter(r => r.status === 'completed').length}
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
                    className="card bg-gradient-to-br from-[#ffd866]/15 to-[#ffd866]/5 border-[#fdcb6e]/25"
                >
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-11 h-11 rounded-xl bg-[#fdcb6e]/20 flex items-center justify-center">
                            <Bell className="w-5 h-5 text-[#ffd866]" />
                        </div>
                        <span className="text-sm font-semibold text-[#9494b8]">Reminders Set</span>
                    </div>
                    <p className="text-3xl font-black text-[#ffd866]">
                        {scheduled.filter(r => r.reminderSet).length}
                    </p>
                </motion.div>
            </div>

            {/* Upcoming Rides */}
            {upcoming.length > 0 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                    <h2 className="text-sm font-bold text-[#9494b8] uppercase tracking-wider mb-4">
                        Upcoming Rides
                    </h2>
                    <div className="space-y-4">
                        {upcoming.map((ride, idx) => {
                            const config = rideTypeConfig[ride.rideType] || rideTypeConfig.economy;
                            return (
                                <motion.div
                                    key={ride.id}
                                    initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.05 * idx }}
                                    className="card border-l-4 border-l-[#7c6cf0]"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#7c6cf0]/20 to-[#7c6cf0]/5 flex items-center justify-center text-2xl shrink-0">
                                            {config.emoji}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            {/* Top row */}
                                            <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                                                <div className="flex items-center gap-2">
                                                    <span className={`text-xs font-bold ${config.color} ${config.bg} px-3 py-1 rounded-lg uppercase tracking-wider`}>
                                                        {config.label}
                                                    </span>
                                                    <span className="text-xs font-bold text-[#ffd866] bg-[#fdcb6e]/10 px-3 py-1 rounded-lg flex items-center gap-1">
                                                        <Clock className="w-3 h-3" />
                                                        {getTimeUntil(ride.date, ride.time)}
                                                    </span>
                                                </div>
                                                <p className="text-xl font-black text-white">₹{ride.estimatedFare}</p>
                                            </div>

                                            {/* Route */}
                                            <div className="bg-[#12122a] rounded-xl p-4 mb-3 border border-[#2d2d5a]/50">
                                                <div className="flex items-center gap-3 mb-2">
                                                    <div className="w-3 h-3 rounded-full bg-[#7c6cf0] shadow-lg shadow-[#7c6cf0]/50" />
                                                    <p className="text-sm font-semibold text-[#d0d0e8] truncate">{ride.pickup}</p>
                                                </div>
                                                <div className="ml-[5px] border-l-2 border-dashed border-[#3d3d6a] h-3 mb-2" />
                                                <div className="flex items-center gap-3">
                                                    <div className="w-3 h-3 rounded-full bg-[#00d2c6] shadow-lg shadow-[#00d2c6]/50" />
                                                    <p className="text-sm font-semibold text-[#d0d0e8] truncate">{ride.dropoff}</p>
                                                </div>
                                            </div>

                                            {/* Meta */}
                                            <div className="flex flex-wrap items-center gap-3 text-sm mb-3">
                                                <span className="flex items-center gap-1.5 text-[#b3a8ff] bg-[#7c6cf0]/10 px-3 py-1.5 rounded-lg font-medium">
                                                    <Calendar className="w-3.5 h-3.5" />
                                                    {new Date(ride.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                                                </span>
                                                <span className="flex items-center gap-1.5 text-[#55efc4] bg-[#00d2c6]/10 px-3 py-1.5 rounded-lg font-medium">
                                                    <Clock className="w-3.5 h-3.5" />
                                                    {ride.time}
                                                </span>
                                            </div>

                                            {/* Actions */}
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => toggleReminder(ride.id)}
                                                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all border ${ride.reminderSet
                                                        ? 'bg-[#fdcb6e]/15 text-[#ffd866] border-[#fdcb6e]/30'
                                                        : 'bg-[#1a1a3a] text-[#9494b8] border-[#2d2d5a]'
                                                        }`}
                                                >
                                                    <Bell className={`w-4 h-4 ${ride.reminderSet ? 'fill-[#ffd866]' : ''}`} />
                                                    {ride.reminderSet ? 'Reminder On' : 'Set Reminder'}
                                                </button>
                                                <button
                                                    onClick={() => handleCancel(ride.id)}
                                                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold bg-[#ff6b6b]/10 text-[#ff6b6b] border border-[#ff6b6b]/20 hover:bg-[#ff6b6b]/20 transition-all"
                                                >
                                                    <X className="w-4 h-4" /> Cancel
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>
            )}

            {/* Past Scheduled Rides */}
            {past.length > 0 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                    <h2 className="text-sm font-bold text-[#9494b8] uppercase tracking-wider mb-4">Past Scheduled Rides</h2>
                    <div className="space-y-3">
                        {past.map((ride, idx) => {
                            const config = rideTypeConfig[ride.rideType] || rideTypeConfig.economy;
                            return (
                                <motion.div
                                    key={ride.id}
                                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                    transition={{ delay: 0.05 * idx }}
                                    className={`card opacity-70 border-l-4 ${ride.status === 'completed' ? 'border-l-[#55efc4]' : 'border-l-[#ff6b6b]'}`}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="text-xl">{config.emoji}</div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-bold text-white truncate">{ride.pickup} → {ride.dropoff}</p>
                                            <p className="text-xs text-[#6b6b8d]">
                                                {new Date(ride.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} at {ride.time}
                                            </p>
                                        </div>
                                        <span className={`text-xs font-bold px-2.5 py-1 rounded-lg capitalize ${ride.status === 'completed'
                                            ? 'bg-[#00d2c6]/15 text-[#55efc4]'
                                            : 'bg-[#ff6b6b]/15 text-[#ff6b6b]'
                                            }`}>
                                            {ride.status}
                                        </span>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>
            )}

            {/* Empty State */}
            {scheduled.length === 0 && (
                <div className="card text-center py-20">
                    <div className="w-20 h-20 rounded-2xl bg-[#7c6cf0]/10 flex items-center justify-center mx-auto mb-5">
                        <Calendar className="w-10 h-10 text-[#7c6cf0]" />
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-white">No scheduled rides</h3>
                    <p className="text-[#9494b8] mb-6">Plan ahead by scheduling your rides in advance</p>
                    <button onClick={() => setShowAddModal(true)} className="btn-primary mx-auto">
                        Schedule Your First Ride
                    </button>
                </div>
            )}

            {/* Schedule Modal */}
            <AnimatePresence>
                {showAddModal && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4"
                        onClick={() => setShowAddModal(false)}
                    >
                        <motion.div
                            initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 100, opacity: 0 }}
                            onClick={e => e.stopPropagation()}
                            className="w-full max-w-lg card border-[#7c6cf0]/30"
                        >
                            <div className="flex items-center justify-between mb-5">
                                <h3 className="text-xl font-black text-white">Schedule a Ride</h3>
                                <button onClick={() => setShowAddModal(false)} className="p-2 rounded-xl hover:bg-[#1a1a3a] transition-colors">
                                    <X className="w-5 h-5 text-[#9494b8]" />
                                </button>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="text-xs font-bold text-[#9494b8] uppercase tracking-wider mb-1.5 block">Pickup Location</label>
                                    <input
                                        value={form.pickup}
                                        onChange={e => setForm({ ...form, pickup: e.target.value })}
                                        placeholder="Enter pickup address"
                                        className="input-field"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-[#9494b8] uppercase tracking-wider mb-1.5 block">Drop-off Location</label>
                                    <input
                                        value={form.dropoff}
                                        onChange={e => setForm({ ...form, dropoff: e.target.value })}
                                        placeholder="Enter destination"
                                        className="input-field"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-xs font-bold text-[#9494b8] uppercase tracking-wider mb-1.5 block">Date</label>
                                        <input
                                            type="date"
                                            value={form.date}
                                            min={today}
                                            onChange={e => setForm({ ...form, date: e.target.value })}
                                            className="input-field"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-xs font-bold text-[#9494b8] uppercase tracking-wider mb-1.5 block">Time</label>
                                        <input
                                            type="time"
                                            value={form.time}
                                            onChange={e => setForm({ ...form, time: e.target.value })}
                                            className="input-field"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-[#9494b8] uppercase tracking-wider mb-2 block">Ride Type</label>
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                        {Object.entries(rideTypeConfig).map(([type, config]) => (
                                            <button
                                                key={type}
                                                onClick={() => setForm({ ...form, rideType: type })}
                                                className={`p-3 rounded-xl text-center transition-all ${form.rideType === type
                                                    ? 'bg-[#7c6cf0] text-white shadow-lg shadow-[#7c6cf0]/30'
                                                    : 'bg-[#1a1a3a] text-[#9494b8] border border-[#2d2d5a]'
                                                    }`}
                                            >
                                                <div className="text-xl mb-1">{config.emoji}</div>
                                                <p className="text-xs font-bold">{config.label}</p>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <button onClick={handleSchedule}
                                    className="btn-primary w-full py-3.5 flex items-center justify-center gap-2 text-base"
                                >
                                    <Calendar className="w-5 h-5" /> Schedule Ride
                                </button>

                                <div className="bg-[#12122a] rounded-xl p-3 border border-[#2d2d5a]/30">
                                    <p className="text-xs text-[#9494b8] flex items-start gap-2">
                                        <AlertCircle className="w-4 h-4 text-[#ffd866] shrink-0 mt-0.5" />
                                        You&apos;ll receive a notification 30 minutes before your scheduled ride. Cancellation is free up to 1 hour before.
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
