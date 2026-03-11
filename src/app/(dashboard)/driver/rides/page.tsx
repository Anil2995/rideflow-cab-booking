'use client';

import { useAppStore } from '@/store/useAppStore';
import { motion } from 'framer-motion';
import { Clock, MapPin, Star, Car, ArrowRight, Calendar } from 'lucide-react';

export default function DriverRidesPage() {
    const { rideHistory } = useAppStore();

    return (
        <div className="p-4 md:p-8 space-y-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="text-3xl font-black mb-2">My Rides</h1>
                <p className="text-[#8e8ea0]">View all rides you&apos;ve completed as a driver</p>
            </motion.div>

            {rideHistory.length === 0 ? (
                <div className="card text-center py-16">
                    <Car className="w-16 h-16 text-[#8e8ea0] mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-2">No rides yet</h3>
                    <p className="text-[#8e8ea0]">Go online and accept rides to see them here</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {rideHistory.map((ride, idx) => (
                        <motion.div
                            key={ride.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className="card"
                        >
                            <div className="flex items-start gap-4">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl shrink-0 ${ride.status === 'completed' ? 'bg-[#00b894]/15' : 'bg-[#e17055]/15'
                                    }`}>
                                    {ride.status === 'completed' ? '✅' : '❌'}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className={`status-badge ${ride.status === 'completed' ? 'status-completed' : 'status-cancelled'
                                            }`}>{ride.status}</span>
                                        <p className="text-xl font-black text-[#00b894]">₹{Math.round(ride.fare * 0.8)}</p>
                                    </div>

                                    <div className="space-y-1.5 mb-3">
                                        <div className="flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-[#6c5ce7]" />
                                            <p className="text-sm truncate">{ride.pickup.name || ride.pickup.address}</p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-[#00cec9]" />
                                            <p className="text-sm truncate">{ride.dropoff.name || ride.dropoff.address}</p>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-4 text-xs text-[#8e8ea0]">
                                        <span className="flex items-center gap-1">
                                            <Calendar className="w-3 h-3" />
                                            {new Date(ride.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <MapPin className="w-3 h-3" /> {ride.distance} km
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Clock className="w-3 h-3" /> {ride.duration} min
                                        </span>
                                        <span className="capitalize bg-[#1e1e2e] px-2 py-0.5 rounded">{ride.rideType}</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
}
