'use client';

import { useAppStore } from '@/store/useAppStore';
import { motion } from 'framer-motion';
import {
    Bell, Car, CreditCard, Gift,
    AlertTriangle, CheckCircle, Info,
    BellOff, Check
} from 'lucide-react';

const typeConfig: Record<string, { icon: typeof Bell; color: string; bg: string; border: string }> = {
    ride_update: { icon: Car, color: 'text-[#b3a8ff]', bg: 'bg-[#7c6cf0]/15', border: 'border-l-[#7c6cf0]' },
    payment: { icon: CreditCard, color: 'text-[#55efc4]', bg: 'bg-[#00d2c6]/15', border: 'border-l-[#00d2c6]' },
    promo: { icon: Gift, color: 'text-[#ffd866]', bg: 'bg-[#fdcb6e]/15', border: 'border-l-[#fdcb6e]' },
    safety: { icon: AlertTriangle, color: 'text-[#ff6b6b]', bg: 'bg-[#ff6b6b]/15', border: 'border-l-[#ff6b6b]' },
    system: { icon: Info, color: 'text-[#74b9ff]', bg: 'bg-[#74b9ff]/15', border: 'border-l-[#74b9ff]' },
};

export default function NotificationsPage() {
    const { notifications, markNotificationRead } = useAppStore();
    const unreadCount = notifications.filter(n => !n.read).length;

    const markAllRead = () => {
        notifications.filter(n => !n.read).forEach(n => markNotificationRead(n.id));
    };

    const getTimeAgo = (dateString: string) => {
        const diff = Date.now() - new Date(dateString).getTime();
        const mins = Math.floor(diff / 60000);
        if (mins < 1) return 'Just now';
        if (mins < 60) return `${mins}m ago`;
        const hrs = Math.floor(mins / 60);
        if (hrs < 24) return `${hrs}h ago`;
        const days = Math.floor(hrs / 24);
        return `${days}d ago`;
    };

    return (
        <div className="p-5 md:p-8 space-y-7 max-w-3xl mx-auto">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between flex-wrap gap-4"
            >
                <div>
                    <h1 className="text-3xl md:text-4xl font-black tracking-tight">
                        <span className="gradient-text">Notifications</span>
                    </h1>
                    <p className="text-[#9494b8] text-base mt-1">
                        {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'You\'re all caught up!'}
                    </p>
                </div>
                {unreadCount > 0 && (
                    <button
                        onClick={markAllRead}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#7c6cf0]/15 text-[#b3a8ff] text-sm font-bold hover:bg-[#7c6cf0]/25 transition-all border border-[#7c6cf0]/20"
                    >
                        <Check className="w-4 h-4" /> Mark all read
                    </button>
                )}
            </motion.div>

            {/* Notifications List */}
            {notifications.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="card text-center py-20"
                >
                    <div className="w-20 h-20 rounded-2xl bg-[#7c6cf0]/10 flex items-center justify-center mx-auto mb-5">
                        <BellOff className="w-10 h-10 text-[#7c6cf0]" />
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-white">No notifications</h3>
                    <p className="text-[#9494b8]">You&apos;ll see ride updates, payments, and promos here</p>
                </motion.div>
            ) : (
                <div className="space-y-3">
                    {notifications.map((notif, idx) => {
                        const config = typeConfig[notif.type] || typeConfig.system;
                        const Icon = config.icon;
                        return (
                            <motion.div
                                key={notif.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.04 * idx }}
                                onClick={() => !notif.read && markNotificationRead(notif.id)}
                                className={`card border-l-4 ${config.border} cursor-pointer transition-all hover:scale-[1.01] ${!notif.read
                                        ? 'bg-gradient-to-r from-[#171736] to-[#1a1a3a] shadow-lg'
                                        : 'opacity-60 hover:opacity-80'
                                    }`}
                            >
                                <div className="flex items-start gap-4">
                                    <div className={`w-12 h-12 rounded-2xl ${config.bg} flex items-center justify-center shrink-0`}>
                                        <Icon className={`w-6 h-6 ${config.color}`} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between gap-3">
                                            <div>
                                                <h4 className="text-base font-bold text-white mb-0.5">{notif.title}</h4>
                                                <p className="text-sm text-[#b0b0cc] leading-relaxed">{notif.message}</p>
                                            </div>
                                            {!notif.read && (
                                                <div className="w-3 h-3 rounded-full bg-[#7c6cf0] shrink-0 mt-1.5 animate-pulse shadow-lg shadow-[#7c6cf0]/40" />
                                            )}
                                        </div>
                                        <p className="text-xs text-[#6b6b8d] font-semibold mt-2">{getTimeAgo(notif.createdAt)}</p>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
