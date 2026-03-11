'use client';

import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { motion } from 'framer-motion';
import {
    Clock, MapPin, ArrowRight, Download,
    Star, CreditCard, Calendar, Search, Car,
    IndianRupee, Route, CheckCircle2, XCircle
} from 'lucide-react';

type FilterType = 'all' | 'completed' | 'cancelled';

export default function RideHistoryPage() {
    const { rideHistory } = useAppStore();
    const [filter, setFilter] = useState<FilterType>('all');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredRides = rideHistory
        .filter(ride => filter === 'all' || ride.status === filter)
        .filter(ride =>
            !searchQuery ||
            ride.pickup.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            ride.dropoff.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            ride.pickup.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
            ride.dropoff.address.toLowerCase().includes(searchQuery.toLowerCase())
        );

    const totalSpent = rideHistory.filter(r => r.status === 'completed').reduce((s, r) => s + r.fare, 0);
    const completedCount = rideHistory.filter(r => r.status === 'completed').length;
    const cancelledCount = rideHistory.filter(r => r.status === 'cancelled').length;

    const generateReceipt = (rideId: string) => {
        const ride = rideHistory.find(r => r.id === rideId);
        if (!ride) return;
        const receipt = `
════════════════════════════════════════
         RIDEFLOW - RIDE RECEIPT
════════════════════════════════════════

Ride ID: ${ride.id}
Date: ${new Date(ride.createdAt).toLocaleString('en-IN')}

PICKUP:   ${ride.pickup.name || ride.pickup.address}
DROP-OFF: ${ride.dropoff.name || ride.dropoff.address}

Ride Type: ${ride.rideType.toUpperCase()}
Distance:  ${ride.distance} km
Duration:  ${ride.duration} min

────────────────────────────────────────
FARE BREAKDOWN
────────────────────────────────────────
Trip Fare:          ₹${ride.fare}
${ride.discount ? `Discount:           -${ride.discount}%` : ''}
────────────────────────────────────────
TOTAL PAID:         ₹${ride.fare}
────────────────────────────────────────

Payment: Card ending ****4242
Rating: ${ride.driverRating ? '⭐'.repeat(ride.driverRating) : 'Not rated'}

Thank you for riding with RideFlow!
════════════════════════════════════════
    `;
        const blob = new Blob([receipt], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `rideflow-receipt-${ride.id}.txt`;
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="p-5 md:p-8 space-y-7 max-w-5xl mx-auto">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h1 className="text-3xl md:text-4xl font-black mb-1 tracking-tight">
                    Ride <span className="gradient-text">History</span>
                </h1>
                <p className="text-[#9494b8] text-base">View all your past rides and download receipts</p>
            </motion.div>

            {/* Stats Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
                    className="card bg-gradient-to-br from-[#7c6cf0]/15 to-[#7c6cf0]/5 border-[#7c6cf0]/25"
                >
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-11 h-11 rounded-xl bg-[#7c6cf0]/20 flex items-center justify-center">
                            <IndianRupee className="w-5 h-5 text-[#b3a8ff]" />
                        </div>
                        <span className="text-sm font-semibold text-[#9494b8]">Total Spent</span>
                    </div>
                    <p className="text-3xl font-black text-white">₹{totalSpent.toLocaleString()}</p>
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
                    <p className="text-3xl font-black text-[#55efc4]">{completedCount}</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
                    className="card bg-gradient-to-br from-[#ff6b6b]/15 to-[#ff6b6b]/5 border-[#ff6b6b]/25"
                >
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-11 h-11 rounded-xl bg-[#ff6b6b]/20 flex items-center justify-center">
                            <XCircle className="w-5 h-5 text-[#ff6b6b]" />
                        </div>
                        <span className="text-sm font-semibold text-[#9494b8]">Cancelled</span>
                    </div>
                    <p className="text-3xl font-black text-[#ff6b6b]">{cancelledCount}</p>
                </motion.div>
            </div>

            {/* Search & Filters */}
            <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                className="flex flex-col sm:flex-row gap-3"
            >
                <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7c6cf0]" />
                    <input
                        type="text"
                        placeholder="Search by location..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        className="input-field pl-12"
                    />
                </div>
                <div className="flex gap-2">
                    {(['all', 'completed', 'cancelled'] as FilterType[]).map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-5 py-3 rounded-xl text-sm font-bold transition-all capitalize ${filter === f
                                    ? 'bg-[#7c6cf0] text-white shadow-lg shadow-[#7c6cf0]/30'
                                    : 'bg-[#1a1a3a] text-[#9494b8] border border-[#2d2d5a] hover:text-white hover:border-[#7c6cf0]/50'
                                }`}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </motion.div>

            {/* Rides List */}
            {filteredRides.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    className="card text-center py-20"
                >
                    <div className="w-20 h-20 rounded-2xl bg-[#7c6cf0]/10 flex items-center justify-center mx-auto mb-5">
                        <Car className="w-10 h-10 text-[#7c6cf0]" />
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-white">No rides found</h3>
                    <p className="text-[#9494b8]">
                        {searchQuery ? 'Try a different search term' : 'Your ride history will appear here'}
                    </p>
                </motion.div>
            ) : (
                <div className="space-y-4">
                    {filteredRides.map((ride, idx) => (
                        <motion.div
                            key={ride.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.05 * idx }}
                            className={`card border-l-4 ${ride.status === 'completed'
                                    ? 'border-l-[#55efc4]'
                                    : 'border-l-[#ff6b6b]'
                                }`}
                        >
                            <div className="flex items-start gap-4">
                                {/* Status Icon */}
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${ride.status === 'completed'
                                        ? 'bg-gradient-to-br from-[#00d2c6]/20 to-[#55efc4]/10'
                                        : 'bg-gradient-to-br from-[#ff6b6b]/20 to-[#ff6b6b]/10'
                                    }`}>
                                    {ride.status === 'completed' ? (
                                        <CheckCircle2 className="w-7 h-7 text-[#55efc4]" />
                                    ) : (
                                        <XCircle className="w-7 h-7 text-[#ff6b6b]" />
                                    )}
                                </div>

                                {/* Ride Details */}
                                <div className="flex-1 min-w-0">
                                    {/* Top row: status + fare */}
                                    <div className="flex items-center justify-between mb-3">
                                        <div className="flex items-center gap-2 flex-wrap">
                                            <span className={`status-badge ${ride.status === 'completed' ? 'status-completed' : 'status-cancelled'
                                                }`}>
                                                {ride.status}
                                            </span>
                                            <span className="text-xs font-bold text-[#b3a8ff] bg-[#7c6cf0]/15 px-3 py-1 rounded-lg uppercase tracking-wider">
                                                {ride.rideType}
                                            </span>
                                        </div>
                                        <p className="text-2xl font-black text-white">₹{ride.fare}</p>
                                    </div>

                                    {/* Route */}
                                    <div className="bg-[#12122a] rounded-xl p-4 mb-3 border border-[#2d2d5a]/50">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="w-3 h-3 rounded-full bg-[#7c6cf0] shadow-lg shadow-[#7c6cf0]/50" />
                                            <p className="text-sm font-semibold text-[#d0d0e8] truncate">
                                                {ride.pickup.name || ride.pickup.address}
                                            </p>
                                        </div>
                                        <div className="ml-[5px] border-l-2 border-dashed border-[#3d3d6a] h-3 mb-2" />
                                        <div className="flex items-center gap-3">
                                            <div className="w-3 h-3 rounded-full bg-[#00d2c6] shadow-lg shadow-[#00d2c6]/50" />
                                            <p className="text-sm font-semibold text-[#d0d0e8] truncate">
                                                {ride.dropoff.name || ride.dropoff.address}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Meta row */}
                                    <div className="flex flex-wrap items-center gap-3 text-sm mb-3">
                                        <span className="flex items-center gap-1.5 text-[#b3a8ff] bg-[#7c6cf0]/10 px-3 py-1.5 rounded-lg font-medium">
                                            <Calendar className="w-3.5 h-3.5" />
                                            {new Date(ride.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                                        </span>
                                        <span className="flex items-center gap-1.5 text-[#55efc4] bg-[#00d2c6]/10 px-3 py-1.5 rounded-lg font-medium">
                                            <Route className="w-3.5 h-3.5" /> {ride.distance} km
                                        </span>
                                        <span className="flex items-center gap-1.5 text-[#ffd866] bg-[#fdcb6e]/10 px-3 py-1.5 rounded-lg font-medium">
                                            <Clock className="w-3.5 h-3.5" /> {ride.duration} min
                                        </span>
                                        {ride.driverRating && (
                                            <span className="flex items-center gap-1.5 text-[#ffd866] bg-[#fdcb6e]/10 px-3 py-1.5 rounded-lg font-medium">
                                                <Star className="w-3.5 h-3.5 fill-[#ffd866]" /> {ride.driverRating}/5
                                            </span>
                                        )}
                                    </div>

                                    {/* Review */}
                                    {ride.driverReview && (
                                        <div className="bg-[#12122a] rounded-xl p-3 mb-3 border border-[#2d2d5a]/30">
                                            <p className="text-xs font-semibold text-[#9494b8] mb-1">Your Review</p>
                                            <p className="text-sm text-[#d0d0e8] italic">&ldquo;{ride.driverReview}&rdquo;</p>
                                        </div>
                                    )}

                                    {/* Cancel reason */}
                                    {ride.cancelReason && (
                                        <div className="bg-[#ff6b6b]/8 rounded-xl p-3 mb-3 border border-[#ff6b6b]/20">
                                            <p className="text-sm text-[#ff6b6b] font-medium">
                                                ⚠️ Reason: {ride.cancelReason}
                                            </p>
                                        </div>
                                    )}

                                    {/* Actions */}
                                    {ride.status === 'completed' && (
                                        <button
                                            onClick={() => generateReceipt(ride.id)}
                                            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#7c6cf0]/15 text-[#b3a8ff] text-sm font-bold hover:bg-[#7c6cf0]/25 transition-all border border-[#7c6cf0]/20"
                                        >
                                            <Download className="w-4 h-4" /> Download Receipt
                                        </button>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
}
