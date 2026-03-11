'use client';

import { useState, useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';
import DynamicMap from '@/components/map/DynamicMap';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Power, MapPin, Clock, Star, Wallet,
    ArrowRight, Navigation, Car, Users,
    Check, X, Phone, MessageSquare, TrendingUp
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function DriverDashboard() {
    const {
        currentUser, isDriverOnline, toggleDriverOnline,
        pendingRides, currentRide, driverEarnings,
        acceptRide, startRide, completeRide, rateRide,
        rideHistory, addNotification,
    } = useAppStore();

    const [greeting, setGreeting] = useState('');
    const [showRating, setShowRating] = useState(false);
    const [rating, setRating] = useState(5);

    useEffect(() => {
        const hour = new Date().getHours();
        if (hour < 12) setGreeting('Good Morning');
        else if (hour < 17) setGreeting('Good Afternoon');
        else setGreeting('Good Evening');
    }, []);

    const todayRides = rideHistory.filter(r => {
        const today = new Date().toDateString();
        return new Date(r.createdAt).toDateString() === today;
    }).length;

    const handleToggleOnline = () => {
        toggleDriverOnline();
        toast.success(isDriverOnline ? 'You are now offline' : 'You are now online! Looking for rides...');
    };

    const handleAcceptRide = (rideId: string) => {
        acceptRide(rideId);
        toast.success('Ride accepted! Navigate to pickup point.');
    };

    const handleStartRide = () => {
        startRide();
        toast.success('Ride started! Navigate to destination.');
    };

    const handleCompleteRide = () => {
        completeRide();
        setShowRating(true);
    };

    const handleRateRider = () => {
        rateRide(rating);
        setShowRating(false);
        toast.success('Ride completed! Earnings updated.');
    };

    return (
        <div className="p-4 md:p-8 space-y-6">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between"
            >
                <div>
                    <h1 className="text-3xl font-black">
                        {greeting},{' '}
                        <span className="gradient-text">{currentUser?.name?.split(' ')[0]}</span> 🚗
                    </h1>
                    <p className="text-[#8e8ea0]">Driver Dashboard</p>
                </div>

                {/* Online Toggle */}
                <button
                    onClick={handleToggleOnline}
                    className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-bold transition-all ${isDriverOnline
                            ? 'bg-[#00b894] text-white shadow-lg shadow-[#00b894]/30'
                            : 'bg-[#1e1e2e] text-[#8e8ea0] border border-[#3d3d5c]'
                        }`}
                >
                    <Power className={`w-5 h-5 ${isDriverOnline ? 'animate-pulse' : ''}`} />
                    {isDriverOnline ? 'Online' : 'Go Online'}
                </button>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                    className="card bg-gradient-to-br from-[#6c5ce7]/10 to-transparent"
                >
                    <div className="flex items-center gap-2 mb-2">
                        <Wallet className="w-5 h-5 text-[#6c5ce7]" />
                        <span className="text-xs text-[#8e8ea0]">Today&apos;s Earnings</span>
                    </div>
                    <p className="text-2xl font-black">₹{driverEarnings.toLocaleString()}</p>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
                    className="card bg-gradient-to-br from-[#00cec9]/10 to-transparent"
                >
                    <div className="flex items-center gap-2 mb-2">
                        <Car className="w-5 h-5 text-[#00cec9]" />
                        <span className="text-xs text-[#8e8ea0]">Today&apos;s Rides</span>
                    </div>
                    <p className="text-2xl font-black">{todayRides}</p>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                    className="card bg-gradient-to-br from-[#fdcb6e]/10 to-transparent"
                >
                    <div className="flex items-center gap-2 mb-2">
                        <Star className="w-5 h-5 text-[#fdcb6e]" />
                        <span className="text-xs text-[#8e8ea0]">Rating</span>
                    </div>
                    <p className="text-2xl font-black">{currentUser?.rating.toFixed(1)}</p>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
                    className="card bg-gradient-to-br from-[#00b894]/10 to-transparent"
                >
                    <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="w-5 h-5 text-[#00b894]" />
                        <span className="text-xs text-[#8e8ea0]">Acceptance Rate</span>
                    </div>
                    <p className="text-2xl font-black">95%</p>
                </motion.div>
            </div>

            {/* Map & Rides */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Map */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <div className="card p-0 overflow-hidden" style={{ height: '400px' }}>
                        <DynamicMap
                            pickup={currentRide?.pickup.coordinates}
                            dropoff={currentRide?.dropoff.coordinates}
                            showRoute={!!currentRide}
                        />
                    </div>
                </motion.div>

                {/* Ride Requests / Active Ride */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 }}
                    className="space-y-4"
                >
                    {/* Active Ride */}
                    {currentRide && currentRide.status !== 'completed' && (
                        <div className="card border-[#6c5ce7]/30 bg-gradient-to-br from-[#6c5ce7]/10 to-transparent">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-3 h-3 rounded-full bg-[#00b894] animate-pulse" />
                                <h3 className="font-bold text-lg">Active Ride</h3>
                                <span className="status-badge status-active capitalize ml-auto">
                                    {currentRide.status.replace('_', ' ')}
                                </span>
                            </div>

                            {/* Rider Info */}
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#00cec9] to-[#55efc4] flex items-center justify-center font-bold text-[#0a0a0f]">
                                    A
                                </div>
                                <div className="flex-1">
                                    <p className="font-semibold">Anil Kumar</p>
                                    <p className="text-xs text-[#8e8ea0] flex items-center gap-1">
                                        <Star className="w-3 h-3 text-[#fdcb6e]" /> 4.8 · Rider
                                    </p>
                                </div>
                                <div className="flex gap-2">
                                    <button className="w-9 h-9 rounded-lg bg-[#6c5ce7]/15 flex items-center justify-center">
                                        <Phone className="w-4 h-4 text-[#6c5ce7]" />
                                    </button>
                                    <button className="w-9 h-9 rounded-lg bg-[#00cec9]/15 flex items-center justify-center">
                                        <MessageSquare className="w-4 h-4 text-[#00cec9]" />
                                    </button>
                                </div>
                            </div>

                            {/* Route */}
                            <div className="bg-[#0a0a0f]/50 rounded-xl p-3 space-y-2 mb-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-[#6c5ce7]" />
                                    <p className="text-sm truncate">{currentRide.pickup.name}</p>
                                </div>
                                <div className="ml-1 border-l border-dashed border-[#3d3d5c] h-3" />
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-[#00cec9]" />
                                    <p className="text-sm truncate">{currentRide.dropoff.name}</p>
                                </div>
                            </div>

                            {/* Ride meta */}
                            <div className="grid grid-cols-3 gap-3 mb-4">
                                <div className="text-center">
                                    <p className="text-xs text-[#8e8ea0]">Distance</p>
                                    <p className="font-bold">{currentRide.distance} km</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-xs text-[#8e8ea0]">Duration</p>
                                    <p className="font-bold">{currentRide.duration} min</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-xs text-[#8e8ea0]">Earnings</p>
                                    <p className="font-bold text-[#00b894]">₹{Math.round(currentRide.fare * 0.8)}</p>
                                </div>
                            </div>

                            {/* Actions */}
                            {(currentRide.status === 'accepted' || currentRide.status === 'arriving') && (
                                <button onClick={handleStartRide} className="btn-accent w-full py-3 flex items-center justify-center gap-2">
                                    <Navigation className="w-5 h-5" /> Start Ride
                                </button>
                            )}
                            {currentRide.status === 'in_progress' && (
                                <button onClick={handleCompleteRide} className="btn-primary w-full py-3 flex items-center justify-center gap-2">
                                    <Check className="w-5 h-5" /> Complete Ride
                                </button>
                            )}
                        </div>
                    )}

                    {/* Pending Ride Requests */}
                    {!currentRide && isDriverOnline && (
                        <div>
                            <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                                <Navigation className="w-5 h-5 text-[#6c5ce7]" />
                                Incoming Requests
                                {pendingRides.length > 0 && (
                                    <span className="ml-2 bg-[#e17055] text-white text-xs font-bold px-2 py-0.5 rounded-full">
                                        {pendingRides.length}
                                    </span>
                                )}
                            </h3>

                            {pendingRides.length === 0 ? (
                                <div className="card text-center py-12">
                                    <div className="w-16 h-16 rounded-full bg-[#6c5ce7]/10 flex items-center justify-center mx-auto mb-3">
                                        <Car className="w-8 h-8 text-[#6c5ce7]" />
                                    </div>
                                    <p className="text-[#8e8ea0]">Waiting for ride requests...</p>
                                    <div className="flex justify-center gap-2 mt-4">
                                        {[0, 1, 2].map(i => (
                                            <div
                                                key={i}
                                                className="w-2 h-2 rounded-full bg-[#6c5ce7]"
                                                style={{ animation: `pulse 1.5s ease-in-out ${i * 0.3}s infinite` }}
                                            />
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {pendingRides.map((ride, idx) => (
                                        <motion.div
                                            key={ride.id}
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: idx * 0.1 }}
                                            className="card border-[#fdcb6e]/20"
                                        >
                                            <div className="flex items-center justify-between mb-3">
                                                <span className="status-badge status-pending">New Request</span>
                                                <p className="text-xl font-black text-[#00b894]">₹{Math.round(ride.fare * 0.8)}</p>
                                            </div>

                                            <div className="space-y-2 mb-3">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-2 h-2 rounded-full bg-[#6c5ce7]" />
                                                    <p className="text-sm truncate">{ride.pickup.name}</p>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <div className="w-2 h-2 rounded-full bg-[#00cec9]" />
                                                    <p className="text-sm truncate">{ride.dropoff.name}</p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-4 text-xs text-[#8e8ea0] mb-4">
                                                <span className="flex items-center gap-1">
                                                    <MapPin className="w-3 h-3" /> {ride.distance} km
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Clock className="w-3 h-3" /> {ride.duration} min
                                                </span>
                                                <span className="capitalize bg-[#1e1e2e] px-2 py-0.5 rounded">
                                                    {ride.rideType}
                                                </span>
                                            </div>

                                            <div className="flex gap-3">
                                                <button
                                                    onClick={() => handleAcceptRide(ride.id)}
                                                    className="flex-1 btn-accent py-3 flex items-center justify-center gap-2 text-sm"
                                                >
                                                    <Check className="w-4 h-4" /> Accept
                                                </button>
                                                <button className="px-4 py-3 rounded-xl border border-[#e17055]/30 text-[#e17055] hover:bg-[#e17055]/10 transition-all">
                                                    <X className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Offline Message */}
                    {!isDriverOnline && !currentRide && (
                        <div className="card text-center py-12 bg-gradient-to-br from-[#1e1e2e] to-transparent">
                            <div className="w-20 h-20 rounded-full bg-[#6c5ce7]/10 flex items-center justify-center mx-auto mb-4">
                                <Power className="w-10 h-10 text-[#8e8ea0]" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">You&apos;re Offline</h3>
                            <p className="text-[#8e8ea0] mb-6">Go online to start accepting ride requests</p>
                            <button onClick={handleToggleOnline} className="btn-primary py-3 px-8 mx-auto">
                                Go Online
                            </button>
                        </div>
                    )}
                </motion.div>
            </div>

            {/* Rating Modal */}
            <AnimatePresence>
                {showRating && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            className="card max-w-sm w-full text-center"
                        >
                            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#00b894] to-[#55efc4] flex items-center justify-center mx-auto mb-4">
                                <Check className="w-8 h-8 text-white" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Ride Completed!</h3>
                            <p className="text-[#8e8ea0] mb-4">Rate your rider</p>

                            <div className="flex justify-center gap-2 mb-6">
                                {[1, 2, 3, 4, 5].map(star => (
                                    <button
                                        key={star}
                                        onClick={() => setRating(star)}
                                        className="text-3xl transition-transform hover:scale-125"
                                    >
                                        {star <= rating ? '⭐' : '☆'}
                                    </button>
                                ))}
                            </div>

                            <button onClick={handleRateRider} className="btn-primary w-full py-3">
                                Submit & Continue
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
