'use client';

import { useAppStore } from '@/store/useAppStore';
import Link from 'next/link';
import { motion } from 'framer-motion';
import DynamicMap from '@/components/map/DynamicMap';
import { RIDE_OPTIONS } from '@/types';
import {
    MapPin, Car, ArrowRight, Star, Clock,
    CreditCard, Route, TrendingUp, Zap,
    Navigation, ChevronRight, IndianRupee,
    CheckCircle2, Sparkles
} from 'lucide-react';

const quickLocations = [
    { name: 'HITEC City', icon: '🏢', address: 'Cyberabad, Hyderabad' },
    { name: 'Airport', icon: '✈️', address: 'RGIA, Shamshabad' },
    { name: 'Railway Station', icon: '🚂', address: 'Secunderabad Junction' },
    { name: 'Charminar', icon: '🕌', address: 'Old City, Hyderabad' },
];

export default function DashboardPage() {
    const { currentUser, rideHistory, notifications } = useAppStore();

    const totalSpent = rideHistory.filter(r => r.status === 'completed').reduce((s, r) => s + r.fare, 0);
    const completedRides = rideHistory.filter(r => r.status === 'completed').length;
    const recentRides = rideHistory.slice(0, 3);

    return (
        <div className="p-5 md:p-8 space-y-7 max-w-6xl mx-auto">
            {/* Greeting */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between flex-wrap gap-4"
            >
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <Sparkles className="w-5 h-5 text-[#ffd866]" />
                        <span className="text-sm font-bold text-[#ffd866]">Welcome back!</span>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-black tracking-tight">
                        Hello, <span className="gradient-text">{currentUser?.name?.split(' ')[0] || 'Rider'}</span> 👋
                    </h1>
                    <p className="text-[#9494b8] text-base mt-1">Where are you heading today?</p>
                </div>

                <Link
                    href="/book"
                    className="btn-primary flex items-center gap-2 text-base"
                >
                    <Navigation className="w-5 h-5" />
                    Book a Ride
                    <ArrowRight className="w-4 h-4" />
                </Link>
            </motion.div>

            {/* Quick Destinations */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 }}
            >
                <h2 className="text-sm font-bold text-[#9494b8] uppercase tracking-wider mb-3">Quick Destinations</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {quickLocations.map((loc, idx) => (
                        <Link
                            key={idx}
                            href="/book"
                            className="card flex items-center gap-3 p-4 group cursor-pointer hover:border-[#7c6cf0]/40"
                        >
                            <div className="text-2xl">{loc.icon}</div>
                            <div className="min-w-0">
                                <p className="text-sm font-bold text-white group-hover:text-[#b3a8ff] transition-colors truncate">{loc.name}</p>
                                <p className="text-xs text-[#6b6b8d] truncate">{loc.address}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </motion.div>

            {/* Map + Stats Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {/* Map */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="lg:col-span-2"
                >
                    <div className="card p-3 overflow-hidden" style={{ height: '340px' }}>
                        <div className="flex items-center justify-between mb-3 px-2">
                            <h3 className="text-sm font-bold text-white flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-[#55efc4] animate-pulse" />
                                Nearby Drivers
                            </h3>
                            <span className="text-xs text-[#55efc4] font-semibold bg-[#00d2c6]/10 px-3 py-1 rounded-full">Live</span>
                        </div>
                        <div className="rounded-xl overflow-hidden" style={{ height: '280px' }}>
                            <DynamicMap
                                center={{ lat: 17.385, lng: 78.4867 }}
                                zoom={13}
                                showCurrentLocation
                                driverLocations={[
                                    { lat: 17.390, lng: 78.490 },
                                    { lat: 17.380, lng: 78.480 },
                                    { lat: 17.395, lng: 78.495 },
                                    { lat: 17.375, lng: 78.470 },
                                ]}
                            />
                        </div>
                    </div>
                </motion.div>

                {/* Stats Cards */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 }}
                    className="space-y-4"
                >
                    {/* Total Rides */}
                    <div className="card bg-gradient-to-br from-[#7c6cf0]/15 to-[#7c6cf0]/5 border-[#7c6cf0]/25">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-bold text-[#9494b8] uppercase tracking-wider mb-1">Total Rides</p>
                                <p className="text-4xl font-black text-white">{currentUser?.totalRides || completedRides}</p>
                            </div>
                            <div className="w-14 h-14 rounded-2xl bg-[#7c6cf0]/20 flex items-center justify-center">
                                <Car className="w-7 h-7 text-[#b3a8ff]" />
                            </div>
                        </div>
                    </div>

                    {/* Total Spent */}
                    <div className="card bg-gradient-to-br from-[#00d2c6]/15 to-[#00d2c6]/5 border-[#00d2c6]/25">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-bold text-[#9494b8] uppercase tracking-wider mb-1">Total Spent</p>
                                <p className="text-4xl font-black text-[#55efc4]">₹{totalSpent.toLocaleString()}</p>
                            </div>
                            <div className="w-14 h-14 rounded-2xl bg-[#00d2c6]/20 flex items-center justify-center">
                                <IndianRupee className="w-7 h-7 text-[#55efc4]" />
                            </div>
                        </div>
                    </div>

                    {/* Rating */}
                    <div className="card bg-gradient-to-br from-[#fdcb6e]/15 to-[#fdcb6e]/5 border-[#fdcb6e]/25">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-bold text-[#9494b8] uppercase tracking-wider mb-1">Your Rating</p>
                                <div className="flex items-center gap-2">
                                    <p className="text-4xl font-black text-[#ffd866]">{currentUser?.rating || 4.8}</p>
                                    <div className="flex gap-0.5">
                                        {[1, 2, 3, 4, 5].map(i => (
                                            <Star key={i} className={`w-4 h-4 ${i <= (currentUser?.rating || 4.8) ? 'text-[#ffd866] fill-[#ffd866]' : 'text-[#3d3d6a]'}`} />
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <div className="w-14 h-14 rounded-2xl bg-[#fdcb6e]/20 flex items-center justify-center">
                                <Star className="w-7 h-7 text-[#ffd866] fill-[#ffd866]" />
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Recent Rides */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
            >
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-black text-white">Recent Rides</h2>
                    <Link href="/history" className="text-sm font-bold text-[#7c6cf0] hover:text-[#b3a8ff] flex items-center gap-1 transition-colors">
                        View All <ChevronRight className="w-4 h-4" />
                    </Link>
                </div>

                {recentRides.length === 0 ? (
                    <div className="card text-center py-14">
                        <div className="w-16 h-16 rounded-2xl bg-[#7c6cf0]/10 flex items-center justify-center mx-auto mb-4">
                            <Car className="w-8 h-8 text-[#7c6cf0]" />
                        </div>
                        <h3 className="text-lg font-bold text-white mb-1">No rides yet</h3>
                        <p className="text-sm text-[#9494b8] mb-4">Book your first ride to get started!</p>
                        <Link href="/book" className="btn-primary inline-flex items-center gap-2">
                            <Navigation className="w-4 h-4" /> Book Now
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {recentRides.map((ride, idx) => (
                            <div key={ride.id} className={`card p-4 border-l-4 ${ride.status === 'completed' ? 'border-l-[#55efc4]' : 'border-l-[#ff6b6b]'
                                }`}>
                                <div className="flex items-center gap-4">
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${ride.status === 'completed'
                                            ? 'bg-[#00d2c6]/15'
                                            : 'bg-[#ff6b6b]/15'
                                        }`}>
                                        {ride.status === 'completed' ? (
                                            <CheckCircle2 className="w-6 h-6 text-[#55efc4]" />
                                        ) : (
                                            <Clock className="w-6 h-6 text-[#ff6b6b]" />
                                        )}
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-1">
                                            <div className="w-2 h-2 rounded-full bg-[#7c6cf0]" />
                                            <p className="text-sm font-semibold text-[#d0d0e8] truncate">{ride.pickup.name}</p>
                                            <ArrowRight className="w-3 h-3 text-[#6b6b8d] shrink-0" />
                                            <div className="w-2 h-2 rounded-full bg-[#00d2c6]" />
                                            <p className="text-sm font-semibold text-[#d0d0e8] truncate">{ride.dropoff.name}</p>
                                        </div>
                                        <div className="flex items-center gap-3 text-xs text-[#9494b8]">
                                            <span className="font-semibold">{new Date(ride.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
                                            <span>·</span>
                                            <span>{ride.distance} km</span>
                                            <span>·</span>
                                            <span>{ride.duration} min</span>
                                            {ride.driverRating && (
                                                <>
                                                    <span>·</span>
                                                    <span className="flex items-center gap-1 text-[#ffd866]">
                                                        <Star className="w-3 h-3 fill-[#ffd866]" /> {ride.driverRating}
                                                    </span>
                                                </>
                                            )}
                                        </div>
                                    </div>

                                    <p className="text-xl font-black text-white shrink-0">₹{ride.fare}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </motion.div>

            {/* Promo Banner */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="card p-0 overflow-hidden border-[#7c6cf0]/30"
            >
                <div className="bg-gradient-to-r from-[#7c6cf0]/20 via-[#12122a] to-[#00d2c6]/20 p-6 md:p-8">
                    <div className="flex items-center justify-between flex-wrap gap-4">
                        <div className="flex items-center gap-4">
                            <div className="text-4xl">🎉</div>
                            <div>
                                <h3 className="text-xl font-black text-white mb-1">Get 50% Off Your Next Ride!</h3>
                                <p className="text-sm text-[#9494b8]">Use promo code <span className="text-[#ffd866] font-bold bg-[#fdcb6e]/10 px-2 py-0.5 rounded-md">FIRST50</span> at checkout</p>
                            </div>
                        </div>
                        <Link href="/book" className="btn-accent flex items-center gap-2">
                            <Zap className="w-4 h-4" /> Book Now
                        </Link>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
