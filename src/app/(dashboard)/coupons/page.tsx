'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Tag, Copy, CheckCircle2, Clock, Percent,
    Zap, Gift, Star, Sparkles, ArrowRight,
    BadgePercent, Ticket, X
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAppStore } from '@/store/useAppStore';
import { useRouter } from 'next/navigation';

interface Coupon {
    id: string;
    code: string;
    discount: number;
    type: 'percentage' | 'flat';
    title: string;
    description: string;
    minOrder: number;
    maxDiscount?: number;
    validUntil: string;
    usageLimit: number;
    usedCount: number;
    category: 'new_user' | 'seasonal' | 'loyalty' | 'special';
    gradient: string;
    icon: string;
    active: boolean;
}

const coupons: Coupon[] = [
    {
        id: 'c1',
        code: 'FIRST50',
        discount: 50,
        type: 'percentage',
        title: 'First Ride Special',
        description: 'Get 50% off on your very first ride with RideFlow!',
        minOrder: 100,
        maxDiscount: 200,
        validUntil: '2026-04-30',
        usageLimit: 1,
        usedCount: 0,
        category: 'new_user',
        gradient: 'from-[#6c5ce7] to-[#a29bfe]',
        icon: '🎉',
        active: true,
    },
    {
        id: 'c2',
        code: 'RIDE20',
        discount: 20,
        type: 'percentage',
        title: 'Regular Ride Saver',
        description: '20% off on all rides. Save more, ride more!',
        minOrder: 150,
        maxDiscount: 150,
        validUntil: '2026-05-15',
        usageLimit: 5,
        usedCount: 1,
        category: 'loyalty',
        gradient: 'from-[#00cec9] to-[#55efc4]',
        icon: '🚗',
        active: true,
    },
    {
        id: 'c3',
        code: 'WELCOME',
        discount: 30,
        type: 'percentage',
        title: 'Welcome Back',
        description: '30% off to welcome you back! We missed you.',
        minOrder: 200,
        maxDiscount: 250,
        validUntil: '2026-04-15',
        usageLimit: 2,
        usedCount: 0,
        category: 'special',
        gradient: 'from-[#fdcb6e] to-[#f39c12]',
        icon: '👋',
        active: true,
    },
    {
        id: 'c4',
        code: 'NEWYEAR',
        discount: 25,
        type: 'percentage',
        title: 'New Year Offer',
        description: '25% off to kick start the new year with great rides!',
        minOrder: 100,
        maxDiscount: 300,
        validUntil: '2026-03-31',
        usageLimit: 3,
        usedCount: 0,
        category: 'seasonal',
        gradient: 'from-[#e17055] to-[#d63031]',
        icon: '🎊',
        active: true,
    },
    {
        id: 'c5',
        code: 'PREMIUM50',
        discount: 50,
        type: 'flat',
        title: 'Premium Flat ₹50 Off',
        description: 'Flat ₹50 off on Premium and Comfort rides.',
        minOrder: 300,
        validUntil: '2026-06-30',
        usageLimit: 10,
        usedCount: 3,
        category: 'loyalty',
        gradient: 'from-[#fd79a8] to-[#e84393]',
        icon: '✨',
        active: true,
    },
    {
        id: 'c6',
        code: 'WEEKEND30',
        discount: 30,
        type: 'flat',
        title: 'Weekend Special',
        description: 'Flat ₹30 off on all weekend rides. Enjoy your weekends!',
        minOrder: 100,
        validUntil: '2026-05-31',
        usageLimit: 8,
        usedCount: 2,
        category: 'seasonal',
        gradient: 'from-[#74b9ff] to-[#0984e3]',
        icon: '🌟',
        active: true,
    },
    {
        id: 'c7',
        code: 'LOYALTY100',
        discount: 100,
        type: 'flat',
        title: 'Loyalty Reward',
        description: '₹100 off for completing 20+ rides. Thank you for being loyal!',
        minOrder: 250,
        validUntil: '2026-12-31',
        usageLimit: 1,
        usedCount: 0,
        category: 'loyalty',
        gradient: 'from-[#ffd866] to-[#fdcb6e]',
        icon: '🏆',
        active: true,
    },
    {
        id: 'c8',
        code: 'EXPIRED10',
        discount: 10,
        type: 'percentage',
        title: 'Flash Sale (Expired)',
        description: 'This flash sale offer has ended.',
        minOrder: 50,
        validUntil: '2026-01-01',
        usageLimit: 100,
        usedCount: 100,
        category: 'seasonal',
        gradient: 'from-[#636e72] to-[#2d3436]',
        icon: '⏰',
        active: false,
    },
];

const categoryConfig = {
    new_user: { label: 'New User', color: 'text-[#a29bfe]', bg: 'bg-[#6c5ce7]/15', icon: Sparkles },
    seasonal: { label: 'Seasonal', color: 'text-[#74b9ff]', bg: 'bg-[#0984e3]/15', icon: Zap },
    loyalty: { label: 'Loyalty', color: 'text-[#ffd866]', bg: 'bg-[#fdcb6e]/15', icon: Star },
    special: { label: 'Special', color: 'text-[#55efc4]', bg: 'bg-[#00cec9]/15', icon: Gift },
};

export default function CouponsPage() {
    const [filter, setFilter] = useState<string>('all');
    const [copiedCode, setCopiedCode] = useState<string | null>(null);
    const [selectedCoupon, setSelectedCoupon] = useState<Coupon | null>(null);
    const { applyPromo } = useAppStore();
    const router = useRouter();

    const activeCoupons = coupons.filter(c => c.active);
    const expiredCoupons = coupons.filter(c => !c.active);

    const filtered = filter === 'all'
        ? activeCoupons
        : activeCoupons.filter(c => c.category === filter);

    const handleCopy = (code: string) => {
        navigator.clipboard.writeText(code);
        setCopiedCode(code);
        toast.success(`"${code}" copied to clipboard!`);
        setTimeout(() => setCopiedCode(null), 3000);
    };

    const handleApplyAndBook = (code: string) => {
        const success = applyPromo(code);
        if (success) {
            toast.success(`🎉 "${code}" applied! Redirecting to booking...`);
            setTimeout(() => router.push('/book'), 1000);
        } else {
            toast.error('Could not apply this code');
        }
    };

    const daysUntil = (date: string) => {
        const diff = new Date(date).getTime() - Date.now();
        if (diff < 0) return 'Expired';
        const days = Math.floor(diff / 86400000);
        if (days === 0) return 'Expires today';
        if (days === 1) return '1 day left';
        return `${days} days left`;
    };

    return (
        <div className="p-5 md:p-8 space-y-7 max-w-5xl mx-auto">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="text-3xl md:text-4xl font-black tracking-tight">
                    Coupons & <span className="gradient-text">Offers</span>
                </h1>
                <p className="text-[#9494b8] text-base mt-1">Save big on every ride with exclusive discounts</p>
            </motion.div>

            {/* Summary Banner */}
            <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
                className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#6c5ce7] via-[#a29bfe] to-[#00cec9] p-6 md:p-8"
            >
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIxIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz48L3N2Zz4=')] opacity-50" />
                <div className="relative z-10 flex items-center justify-between flex-wrap gap-4">
                    <div>
                        <p className="text-white/70 text-sm font-bold uppercase tracking-wider mb-1">Available Offers</p>
                        <h2 className="text-4xl md:text-5xl font-black text-white">{activeCoupons.length} Coupons</h2>
                        <p className="text-white/80 text-sm mt-2">Up to <span className="text-white font-black text-lg">50% OFF</span> on your next ride</p>
                    </div>
                    <div className="text-7xl md:text-8xl opacity-80">🎟️</div>
                </div>
            </motion.div>

            {/* Category Filters */}
            <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide"
            >
                <button
                    onClick={() => setFilter('all')}
                    className={`px-5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${filter === 'all'
                        ? 'bg-[#7c6cf0] text-white shadow-lg shadow-[#7c6cf0]/30'
                        : 'bg-[#12122a] text-[#9494b8] border border-[#2d2d5a] hover:border-[#7c6cf0]/50'
                        }`}
                >
                    <BadgePercent className="w-4 h-4 inline mr-1.5" />
                    All ({activeCoupons.length})
                </button>
                {(Object.entries(categoryConfig) as [keyof typeof categoryConfig, typeof categoryConfig['new_user']][]).map(([key, config]) => {
                    const count = activeCoupons.filter(c => c.category === key).length;
                    return (
                        <button
                            key={key}
                            onClick={() => setFilter(key)}
                            className={`px-5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${filter === key
                                ? 'bg-[#7c6cf0] text-white shadow-lg shadow-[#7c6cf0]/30'
                                : 'bg-[#12122a] text-[#9494b8] border border-[#2d2d5a] hover:border-[#7c6cf0]/50'
                                }`}
                        >
                            <config.icon className="w-4 h-4" />
                            {config.label} ({count})
                        </button>
                    );
                })}
            </motion.div>

            {/* Coupon Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filtered.map((coupon, idx) => {
                    const catConfig = categoryConfig[coupon.category];
                    const expiry = daysUntil(coupon.validUntil);
                    const isExpiringSoon = new Date(coupon.validUntil).getTime() - Date.now() < 7 * 86400000;

                    return (
                        <motion.div
                            key={coupon.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.05 * idx }}
                            className="card overflow-hidden group hover:scale-[1.02] transition-all cursor-pointer"
                            onClick={() => setSelectedCoupon(coupon)}
                        >
                            {/* Top gradient strip */}
                            <div className={`h-2 bg-gradient-to-r ${coupon.gradient} -mx-5 -mt-5 mb-4`} />

                            <div className="flex items-start gap-4">
                                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${coupon.gradient} flex items-center justify-center text-3xl shrink-0 shadow-lg`}>
                                    {coupon.icon}
                                </div>

                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                                        <h3 className="text-base font-bold text-white">{coupon.title}</h3>
                                        <span className={`text-[10px] font-bold ${catConfig.color} ${catConfig.bg} px-2 py-0.5 rounded-full uppercase`}>
                                            {catConfig.label}
                                        </span>
                                    </div>
                                    <p className="text-xs text-[#9494b8] mb-3 line-clamp-2">{coupon.description}</p>

                                    {/* Discount Badge */}
                                    <div className="flex items-center gap-3 mb-3">
                                        <span className={`text-2xl font-black bg-gradient-to-r ${coupon.gradient} bg-clip-text text-transparent`}>
                                            {coupon.type === 'percentage' ? `${coupon.discount}% OFF` : `₹${coupon.discount} OFF`}
                                        </span>
                                    </div>

                                    {/* Code + Copy */}
                                    <div className="flex items-center gap-2 mb-3">
                                        <div className="flex-1 flex items-center gap-2 bg-[#0a0a1a] border-2 border-dashed border-[#3d3d6a] rounded-xl px-4 py-2.5">
                                            <Ticket className="w-4 h-4 text-[#7c6cf0]" />
                                            <code className="text-sm font-mono font-black tracking-widest text-[#b3a8ff] flex-1">
                                                {coupon.code}
                                            </code>
                                            <button
                                                onClick={(e) => { e.stopPropagation(); handleCopy(coupon.code); }}
                                                className={`p-1.5 rounded-lg transition-all ${copiedCode === coupon.code
                                                    ? 'bg-[#00d2c6]/20 text-[#55efc4]'
                                                    : 'hover:bg-[#7c6cf0]/20 text-[#9494b8]'
                                                    }`}
                                            >
                                                {copiedCode === coupon.code
                                                    ? <CheckCircle2 className="w-4 h-4" />
                                                    : <Copy className="w-4 h-4" />
                                                }
                                            </button>
                                        </div>
                                    </div>

                                    {/* Meta */}
                                    <div className="flex items-center gap-3 text-xs flex-wrap">
                                        <span className="text-[#6b6b8d]">Min: ₹{coupon.minOrder}</span>
                                        {coupon.maxDiscount && (
                                            <span className="text-[#6b6b8d]">Max: ₹{coupon.maxDiscount}</span>
                                        )}
                                        <span className={`flex items-center gap-1 ${isExpiringSoon ? 'text-[#ff6b6b]' : 'text-[#6b6b8d]'}`}>
                                            <Clock className="w-3 h-3" />
                                            {expiry}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Expired Section */}
            {expiredCoupons.length > 0 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                    <h2 className="text-sm font-bold text-[#6b6b8d] uppercase tracking-wider mb-3">Expired Coupons</h2>
                    {expiredCoupons.map(coupon => (
                        <div key={coupon.id} className="card opacity-50 flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-[#1a1a3a] flex items-center justify-center text-xl">{coupon.icon}</div>
                            <div className="flex-1 min-w-0">
                                <h4 className="text-sm font-bold text-[#6b6b8d]">{coupon.title}</h4>
                                <p className="text-xs text-[#4a4a6a]">Code: {coupon.code} • Expired</p>
                            </div>
                            <span className="text-xs font-bold text-[#ff6b6b]/60 bg-[#ff6b6b]/10 px-2.5 py-1 rounded-lg">
                                Expired
                            </span>
                        </div>
                    ))}
                </motion.div>
            )}

            {/* How to Use */}
            <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
                className="card border-[#7c6cf0]/20"
            >
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Tag className="w-5 h-5 text-[#b3a8ff]" />
                    How to Use Coupons
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                        { step: '1', title: 'Copy Code', desc: 'Tap the copy button on any coupon', icon: '📋' },
                        { step: '2', title: 'Book a Ride', desc: 'Go to Book Ride and select your trip', icon: '🚗' },
                        { step: '3', title: 'Apply & Save', desc: 'Paste the code in the promo field', icon: '💰' },
                    ].map((item) => (
                        <div key={item.step} className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-xl bg-[#7c6cf0]/15 flex items-center justify-center text-lg shrink-0">{item.icon}</div>
                            <div>
                                <p className="text-sm font-bold text-white">{item.title}</p>
                                <p className="text-xs text-[#6b6b8d]">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>

            {/* Coupon Detail Modal */}
            <AnimatePresence>
                {selectedCoupon && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4"
                        onClick={() => setSelectedCoupon(null)}
                    >
                        <motion.div
                            initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 100, opacity: 0 }}
                            onClick={e => e.stopPropagation()}
                            className="w-full max-w-md card border-[#7c6cf0]/30 overflow-hidden"
                        >
                            {/* Gradient header */}
                            <div className={`h-32 bg-gradient-to-br ${selectedCoupon.gradient} -mx-5 -mt-5 flex items-center justify-center relative`}>
                                <div className="text-6xl">{selectedCoupon.icon}</div>
                                <button
                                    onClick={() => setSelectedCoupon(null)}
                                    className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/30 flex items-center justify-center"
                                >
                                    <X className="w-4 h-4 text-white" />
                                </button>
                            </div>

                            <div className="pt-5 space-y-4">
                                <div>
                                    <h3 className="text-xl font-black text-white">{selectedCoupon.title}</h3>
                                    <p className="text-sm text-[#9494b8] mt-1">{selectedCoupon.description}</p>
                                </div>

                                <div className={`text-4xl font-black bg-gradient-to-r ${selectedCoupon.gradient} bg-clip-text text-transparent text-center py-3`}>
                                    {selectedCoupon.type === 'percentage'
                                        ? `${selectedCoupon.discount}% OFF`
                                        : `₹${selectedCoupon.discount} OFF`
                                    }
                                </div>

                                {/* Code */}
                                <div className="flex items-center gap-2 bg-[#0a0a1a] border-2 border-dashed border-[#3d3d6a] rounded-xl px-5 py-4">
                                    <Ticket className="w-5 h-5 text-[#7c6cf0]" />
                                    <code className="text-lg font-mono font-black tracking-[0.2em] text-[#b3a8ff] flex-1 text-center">
                                        {selectedCoupon.code}
                                    </code>
                                    <button
                                        onClick={() => handleCopy(selectedCoupon.code)}
                                        className="p-2 rounded-lg hover:bg-[#7c6cf0]/20 text-[#9494b8] transition-all"
                                    >
                                        {copiedCode === selectedCoupon.code
                                            ? <CheckCircle2 className="w-5 h-5 text-[#55efc4]" />
                                            : <Copy className="w-5 h-5" />
                                        }
                                    </button>
                                </div>

                                {/* Details */}
                                <div className="bg-[#12122a] rounded-xl p-4 space-y-2.5 border border-[#2d2d5a]/30">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-[#6b6b8d]">Minimum Order</span>
                                        <span className="text-white font-bold">₹{selectedCoupon.minOrder}</span>
                                    </div>
                                    {selectedCoupon.maxDiscount && (
                                        <div className="flex justify-between text-sm">
                                            <span className="text-[#6b6b8d]">Maximum Discount</span>
                                            <span className="text-white font-bold">₹{selectedCoupon.maxDiscount}</span>
                                        </div>
                                    )}
                                    <div className="flex justify-between text-sm">
                                        <span className="text-[#6b6b8d]">Valid Until</span>
                                        <span className="text-white font-bold">
                                            {new Date(selectedCoupon.validUntil).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-[#6b6b8d]">Uses Left</span>
                                        <span className="text-white font-bold">
                                            {selectedCoupon.usageLimit - selectedCoupon.usedCount} / {selectedCoupon.usageLimit}
                                        </span>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex gap-3">
                                    <button
                                        onClick={() => handleCopy(selectedCoupon.code)}
                                        className="flex-1 py-3.5 rounded-xl bg-[#1a1a3a] text-white font-bold text-sm border border-[#2d2d5a] hover:border-[#7c6cf0]/50 transition-all flex items-center justify-center gap-2"
                                    >
                                        <Copy className="w-4 h-4" /> Copy Code
                                    </button>
                                    <button
                                        onClick={() => { setSelectedCoupon(null); handleApplyAndBook(selectedCoupon.code); }}
                                        className="flex-1 btn-primary py-3.5 flex items-center justify-center gap-2 text-sm"
                                    >
                                        Apply & Book <ArrowRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
