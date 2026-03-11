'use client';

import { useAppStore } from '@/store/useAppStore';
import { motion } from 'framer-motion';
import {
    Wallet, TrendingUp, ArrowDown, ArrowUp,
    Calendar, Car, Clock, CreditCard, BarChart3
} from 'lucide-react';

export default function DriverEarningsPage() {
    const { driverEarnings, rideHistory, payments } = useAppStore();

    const completedRides = rideHistory.filter(r => r.status === 'completed');
    const totalEarnings = completedRides.reduce((s, r) => s + Math.round(r.fare * 0.8), 0) + driverEarnings;
    const totalTrips = completedRides.length;
    const avgEarning = totalTrips > 0 ? Math.round(totalEarnings / totalTrips) : 0;

    // Mock weekly data
    const weeklyData = [
        { day: 'Mon', amount: 450 },
        { day: 'Tue', amount: 680 },
        { day: 'Wed', amount: 520 },
        { day: 'Thu', amount: 890 },
        { day: 'Fri', amount: 1200 },
        { day: 'Sat', amount: 950 },
        { day: 'Sun', amount: 720 },
    ];
    const maxAmount = Math.max(...weeklyData.map(d => d.amount));

    return (
        <div className="p-4 md:p-8 space-y-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="text-3xl font-black mb-2">Earnings</h1>
                <p className="text-[#8e8ea0]">Track your income and payment history</p>
            </motion.div>

            {/* Total Earnings Card */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="card bg-gradient-to-br from-[#6c5ce7]/20 to-[#00cec9]/10 border-[#6c5ce7]/30"
            >
                <div className="text-center py-4">
                    <p className="text-sm text-[#8e8ea0] mb-2">Total Earnings</p>
                    <p className="text-5xl font-black gradient-text mb-3">₹{totalEarnings.toLocaleString()}</p>
                    <div className="flex items-center justify-center gap-2 text-[#00b894]">
                        <TrendingUp className="w-4 h-4" />
                        <span className="text-sm font-semibold">+12% from last week</span>
                    </div>
                </div>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { icon: Car, label: 'Total Trips', value: totalTrips, color: '#6c5ce7' },
                    { icon: Wallet, label: 'Avg per Ride', value: `₹${avgEarning}`, color: '#00cec9' },
                    { icon: Clock, label: 'Online Hours', value: '42h', color: '#fdcb6e' },
                    { icon: CreditCard, label: 'This Week', value: '₹5,410', color: '#00b894' },
                ].map((stat, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 + idx * 0.05 }}
                        className="card"
                    >
                        <div className={`w-10 h-10 rounded-xl mb-3 flex items-center justify-center`}
                            style={{ backgroundColor: `${stat.color}15` }}
                        >
                            <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
                        </div>
                        <p className="text-xs text-[#8e8ea0] mb-1">{stat.label}</p>
                        <p className="text-xl font-black">{stat.value}</p>
                    </motion.div>
                ))}
            </div>

            {/* Weekly Chart */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="card"
            >
                <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-lg flex items-center gap-2">
                        <BarChart3 className="w-5 h-5 text-[#6c5ce7]" />
                        Weekly Overview
                    </h3>
                    <span className="text-sm text-[#8e8ea0]">This Week</span>
                </div>

                <div className="flex items-end justify-between gap-3 h-48">
                    {weeklyData.map((data, idx) => (
                        <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                            <p className="text-xs font-bold text-[#8e8ea0]">₹{data.amount}</p>
                            <motion.div
                                initial={{ height: 0 }}
                                animate={{ height: `${(data.amount / maxAmount) * 100}%` }}
                                transition={{ duration: 0.8, delay: 0.4 + idx * 0.1 }}
                                className="w-full rounded-t-lg bg-gradient-to-t from-[#6c5ce7] to-[#a29bfe] min-h-[8px]"
                            />
                            <p className="text-xs text-[#8e8ea0]">{data.day}</p>
                        </div>
                    ))}
                </div>
            </motion.div>

            {/* Recent Transactions */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
            >
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-[#6c5ce7]" />
                    Recent Transactions
                </h3>

                <div className="space-y-3">
                    {[
                        { type: 'Ride Payment', amount: 480, time: '2 hours ago', positive: true },
                        { type: 'Ride Payment', amount: 350, time: '5 hours ago', positive: true },
                        { type: 'Platform Fee', amount: 120, time: 'Yesterday', positive: false },
                        { type: 'Ride Payment', amount: 620, time: 'Yesterday', positive: true },
                        { type: 'Bonus Reward', amount: 200, time: '2 days ago', positive: true },
                        { type: 'Withdrawal', amount: 2000, time: '3 days ago', positive: false },
                    ].map((tx, idx) => (
                        <div key={idx} className="card flex items-center gap-4 py-3">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${tx.positive ? 'bg-[#00b894]/15' : 'bg-[#e17055]/15'
                                }`}>
                                {tx.positive ? (
                                    <ArrowDown className="w-5 h-5 text-[#00b894]" />
                                ) : (
                                    <ArrowUp className="w-5 h-5 text-[#e17055]" />
                                )}
                            </div>
                            <div className="flex-1">
                                <p className="font-semibold text-sm">{tx.type}</p>
                                <p className="text-xs text-[#8e8ea0]">{tx.time}</p>
                            </div>
                            <p className={`font-bold ${tx.positive ? 'text-[#00b894]' : 'text-[#e17055]'}`}>
                                {tx.positive ? '+' : '-'}₹{tx.amount}
                            </p>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
