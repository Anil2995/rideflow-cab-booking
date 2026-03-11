'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DEFAULT_SAVED_PAYMENTS, PAYMENT_OPTIONS, PaymentMethodType } from '@/types';
import {
    CreditCard, Plus, Trash2, Star, Check,
    ChevronRight, Shield, Smartphone, Building2,
    Wallet, Banknote, X, CheckCircle2, Search
} from 'lucide-react';

const typeConfig: Record<PaymentMethodType, { icon: typeof CreditCard; label: string; color: string; bg: string }> = {
    upi: { icon: Smartphone, label: 'UPI', color: 'text-[#b3a8ff]', bg: 'bg-[#7c6cf0]/15' },
    card: { icon: CreditCard, label: 'Cards', color: 'text-[#55efc4]', bg: 'bg-[#00d2c6]/15' },
    wallet: { icon: Wallet, label: 'Wallets', color: 'text-[#ffd866]', bg: 'bg-[#fdcb6e]/15' },
    netbanking: { icon: Building2, label: 'Net Banking', color: 'text-[#74b9ff]', bg: 'bg-[#74b9ff]/15' },
    cash: { icon: Banknote, label: 'Cash', color: 'text-[#55efc4]', bg: 'bg-[#00d2c6]/15' },
};

export default function PaymentsPage() {
    const [savedPayments, setSavedPayments] = useState(DEFAULT_SAVED_PAYMENTS);
    const [showAddModal, setShowAddModal] = useState(false);
    const [addStep, setAddStep] = useState<'select_type' | 'enter_details' | 'success'>('select_type');
    const [selectedType, setSelectedType] = useState<PaymentMethodType | null>(null);
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [upiId, setUpiId] = useState('');
    const [cardNumber, setCardNumber] = useState('');
    const [cardExpiry, setCardExpiry] = useState('');
    const [cardCvv, setCardCvv] = useState('');
    const [cardName, setCardName] = useState('');
    const [searchTerm, setSearchTerm] = useState('');

    const defaultPayment = savedPayments.find(p => p.isDefault);
    const recentPayments = [...savedPayments].sort((a, b) => {
        if (!a.lastUsed) return 1;
        if (!b.lastUsed) return -1;
        return new Date(b.lastUsed).getTime() - new Date(a.lastUsed).getTime();
    });

    const setDefault = (id: string) => {
        setSavedPayments(prev => prev.map(p => ({ ...p, isDefault: p.id === id })));
    };

    const removePayment = (id: string) => {
        setSavedPayments(prev => prev.filter(p => p.id !== id));
    };

    const handleAddPayment = () => {
        const option = PAYMENT_OPTIONS.find(o => o.id === selectedOption);
        if (!option) return;

        let detail = '';
        if (option.type === 'upi') {
            detail = upiId || `user@${option.id}`;
        } else if (option.type === 'card') {
            detail = `•••• •••• •••• ${cardNumber.slice(-4) || '0000'}`;
        } else if (option.type === 'wallet') {
            detail = 'Linked';
        } else if (option.type === 'netbanking') {
            detail = 'Verified';
        } else {
            detail = 'Cash payment';
        }

        const newMethod = {
            id: `sp-${Date.now()}`,
            type: option.type,
            label: option.label,
            detail,
            icon: option.icon,
            isDefault: savedPayments.length === 0,
            lastUsed: new Date().toISOString().split('T')[0],
        };

        setSavedPayments(prev => [...prev, newMethod]);
        setAddStep('success');
        setTimeout(() => {
            setShowAddModal(false);
            setAddStep('select_type');
            setSelectedType(null);
            setSelectedOption(null);
            setUpiId('');
            setCardNumber('');
            setCardExpiry('');
            setCardCvv('');
            setCardName('');
        }, 2000);
    };

    const closeModal = () => {
        setShowAddModal(false);
        setAddStep('select_type');
        setSelectedType(null);
        setSelectedOption(null);
        setSearchTerm('');
    };

    const filteredOptions = PAYMENT_OPTIONS.filter(o =>
        (!selectedType || o.type === selectedType) &&
        (!searchTerm || o.label.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    const popularOptions = PAYMENT_OPTIONS.filter(o => o.popular);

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
                        <span className="gradient-text">Payments</span>
                    </h1>
                    <p className="text-[#9494b8] text-base mt-1">Manage your payment methods securely</p>
                </div>
                <button
                    onClick={() => setShowAddModal(true)}
                    className="btn-primary flex items-center gap-2 text-sm"
                >
                    <Plus className="w-4 h-4" /> Add Method
                </button>
            </motion.div>

            {/* Default Payment */}
            {defaultPayment && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 }}
                    className="card p-0 overflow-hidden border-[#7c6cf0]/30"
                >
                    <div className="bg-gradient-to-r from-[#7c6cf0]/20 via-[#1a1a3a] to-[#00d2c6]/15 p-5">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#7c6cf0] to-[#00d2c6] flex items-center justify-center text-2xl shadow-lg shadow-[#7c6cf0]/25">
                                    {defaultPayment.icon}
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 mb-0.5">
                                        <span className="text-xs font-bold text-[#ffd866] bg-[#fdcb6e]/15 px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
                                            <Star className="w-3 h-3 fill-[#ffd866]" /> Default
                                        </span>
                                    </div>
                                    <h3 className="text-lg font-bold text-white">{defaultPayment.label}</h3>
                                    <p className="text-sm text-[#b0b0cc] font-medium">{defaultPayment.detail}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <Shield className="w-4 h-4 text-[#55efc4]" />
                                <span className="text-xs font-semibold text-[#55efc4]">Secured</span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}

            {/* Payment Type Quick Filters */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="grid grid-cols-2 sm:grid-cols-5 gap-3"
            >
                {(Object.entries(typeConfig) as [PaymentMethodType, typeof typeConfig[PaymentMethodType]][]).map(([type, config]) => {
                    const count = savedPayments.filter(p => p.type === type).length;
                    return (
                        <div
                            key={type}
                            className={`card p-3 text-center border-${type === 'upi' ? '[#7c6cf0]' : type === 'card' ? '[#00d2c6]' : type === 'wallet' ? '[#fdcb6e]' : type === 'netbanking' ? '[#74b9ff]' : '[#55efc4]'}/20`}
                        >
                            <div className={`w-10 h-10 rounded-xl ${config.bg} flex items-center justify-center mx-auto mb-2`}>
                                <config.icon className={`w-5 h-5 ${config.color}`} />
                            </div>
                            <p className="text-xs font-bold text-white">{config.label}</p>
                            <p className="text-[10px] text-[#6b6b8d] font-semibold mt-0.5">{count} saved</p>
                        </div>
                    );
                })}
            </motion.div>

            {/* Saved Payment Methods */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
            >
                <h2 className="text-sm font-bold text-[#9494b8] uppercase tracking-wider mb-4">Saved Methods</h2>
                <div className="space-y-3">
                    {recentPayments.map((method, idx) => {
                        const config = typeConfig[method.type];
                        return (
                            <motion.div
                                key={method.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.04 * idx }}
                                className="card flex items-center gap-4 group"
                            >
                                <div className={`w-12 h-12 rounded-2xl ${config.bg} flex items-center justify-center text-xl shrink-0`}>
                                    {method.icon}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2">
                                        <h4 className="text-sm font-bold text-white">{method.label}</h4>
                                        {method.isDefault && (
                                            <span className="text-[10px] font-bold text-[#ffd866] bg-[#fdcb6e]/10 px-2 py-0.5 rounded-full">
                                                DEFAULT
                                            </span>
                                        )}
                                        <span className={`text-[10px] font-bold ${config.color} ${config.bg} px-2 py-0.5 rounded-full uppercase`}>
                                            {config.label}
                                        </span>
                                    </div>
                                    <p className="text-xs text-[#9494b8] font-medium mt-0.5">{method.detail}</p>
                                    {method.lastUsed && (
                                        <p className="text-[10px] text-[#6b6b8d] mt-1">Last used: {new Date(method.lastUsed).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</p>
                                    )}
                                </div>
                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    {!method.isDefault && (
                                        <button
                                            onClick={() => setDefault(method.id)}
                                            className="p-2 rounded-lg hover:bg-[#7c6cf0]/15 transition-colors"
                                            title="Set as default"
                                        >
                                            <Star className="w-4 h-4 text-[#9494b8] hover:text-[#ffd866]" />
                                        </button>
                                    )}
                                    <button
                                        onClick={() => removePayment(method.id)}
                                        className="p-2 rounded-lg hover:bg-[#ff6b6b]/15 transition-colors"
                                        title="Remove"
                                    >
                                        <Trash2 className="w-4 h-4 text-[#9494b8] hover:text-[#ff6b6b]" />
                                    </button>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </motion.div>

            {/* Recent Transactions */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
            >
                <h2 className="text-sm font-bold text-[#9494b8] uppercase tracking-wider mb-4">Recent Transactions</h2>
                <div className="space-y-2">
                    {[
                        { id: 1, desc: 'Ride to HITEC City', amount: -185, method: 'Google Pay', date: '24 Feb', status: 'completed' },
                        { id: 2, desc: 'Ride to Charminar', amount: -120, method: 'Visa Card', date: '22 Feb', status: 'completed' },
                        { id: 3, desc: 'Wallet Top-up', amount: 500, method: 'Net Banking', date: '20 Feb', status: 'completed' },
                        { id: 4, desc: 'Ride to Airport', amount: -450, method: 'PhonePe', date: '18 Feb', status: 'completed' },
                        { id: 5, desc: 'Refund - Cancelled', amount: 85, method: 'Google Pay', date: '15 Feb', status: 'refunded' },
                    ].map((txn, idx) => (
                        <div key={txn.id} className="card py-3 px-5 flex items-center gap-4">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${txn.amount > 0 ? 'bg-[#00d2c6]/15' : 'bg-[#7c6cf0]/15'
                                }`}>
                                {txn.amount > 0 ? (
                                    <Plus className="w-5 h-5 text-[#55efc4]" />
                                ) : (
                                    <CreditCard className="w-5 h-5 text-[#b3a8ff]" />
                                )}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-bold text-white">{txn.desc}</p>
                                <p className="text-xs text-[#6b6b8d]">{txn.method} · {txn.date}</p>
                            </div>
                            <div className="text-right">
                                <p className={`text-sm font-black ${txn.amount > 0 ? 'text-[#55efc4]' : 'text-white'}`}>
                                    {txn.amount > 0 ? '+' : ''}₹{Math.abs(txn.amount)}
                                </p>
                                <p className={`text-[10px] font-semibold uppercase ${txn.status === 'refunded' ? 'text-[#ffd866]' : 'text-[#55efc4]'
                                    }`}>{txn.status}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>

            {/* Security Banner */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="card p-0 overflow-hidden border-[#00d2c6]/25"
            >
                <div className="bg-gradient-to-r from-[#00d2c6]/10 to-transparent p-5">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-[#00d2c6]/15 flex items-center justify-center">
                            <Shield className="w-6 h-6 text-[#55efc4]" />
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-white mb-0.5">Your payments are secure</h3>
                            <p className="text-xs text-[#9494b8]">All transactions are encrypted with 256-bit SSL/TLS. RBI compliant payment processing.</p>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Add Payment Modal */}
            <AnimatePresence>
                {showAddModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4"
                        onClick={closeModal}
                    >
                        <motion.div
                            initial={{ y: 100, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 100, opacity: 0 }}
                            onClick={e => e.stopPropagation()}
                            className="w-full max-w-lg card border-[#7c6cf0]/30 max-h-[80vh] overflow-y-auto"
                        >
                            {/* Modal Header */}
                            <div className="flex items-center justify-between mb-5">
                                <h3 className="text-xl font-black text-white">
                                    {addStep === 'select_type' && 'Add Payment Method'}
                                    {addStep === 'enter_details' && 'Enter Details'}
                                    {addStep === 'success' && 'Added Successfully!'}
                                </h3>
                                <button onClick={closeModal} className="p-2 rounded-xl hover:bg-[#1a1a3a] transition-colors">
                                    <X className="w-5 h-5 text-[#9494b8]" />
                                </button>
                            </div>

                            {/* Step 1: Select Type */}
                            {addStep === 'select_type' && (
                                <div className="space-y-5">
                                    {/* Search */}
                                    <div className="relative">
                                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7c6cf0]" />
                                        <input
                                            type="text"
                                            placeholder="Search payment methods..."
                                            value={searchTerm}
                                            onChange={e => setSearchTerm(e.target.value)}
                                            className="input-field pl-11 py-3 text-sm"
                                        />
                                    </div>

                                    {/* Type Filters */}
                                    <div className="flex gap-2 flex-wrap">
                                        <button
                                            onClick={() => setSelectedType(null)}
                                            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${!selectedType ? 'bg-[#7c6cf0] text-white shadow-lg shadow-[#7c6cf0]/30' : 'bg-[#1a1a3a] text-[#9494b8] border border-[#2d2d5a]'
                                                }`}
                                        >
                                            All
                                        </button>
                                        {(Object.entries(typeConfig) as [PaymentMethodType, typeof typeConfig[PaymentMethodType]][]).map(([type, config]) => (
                                            <button
                                                key={type}
                                                onClick={() => setSelectedType(type)}
                                                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${selectedType === type
                                                        ? 'bg-[#7c6cf0] text-white shadow-lg shadow-[#7c6cf0]/30'
                                                        : 'bg-[#1a1a3a] text-[#9494b8] border border-[#2d2d5a]'
                                                    }`}
                                            >
                                                <config.icon className="w-3.5 h-3.5" /> {config.label}
                                            </button>
                                        ))}
                                    </div>

                                    {/* Popular */}
                                    {!selectedType && !searchTerm && (
                                        <div>
                                            <p className="text-xs font-bold text-[#9494b8] uppercase tracking-wider mb-2">Popular</p>
                                            <div className="grid grid-cols-3 gap-2">
                                                {popularOptions.map(opt => {
                                                    const config = typeConfig[opt.type];
                                                    return (
                                                        <button
                                                            key={opt.id}
                                                            onClick={() => { setSelectedOption(opt.id); setAddStep('enter_details'); }}
                                                            className="card p-3 text-center border-transparent hover:border-[#7c6cf0]/40 transition-all"
                                                        >
                                                            <div className={`w-10 h-10 rounded-xl ${config.bg} flex items-center justify-center mx-auto mb-2 text-lg`}>
                                                                {opt.icon}
                                                            </div>
                                                            <p className="text-xs font-bold text-white">{opt.label}</p>
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    )}

                                    {/* All Options */}
                                    <div>
                                        <p className="text-xs font-bold text-[#9494b8] uppercase tracking-wider mb-2">
                                            {selectedType ? typeConfig[selectedType].label : 'All Methods'}
                                        </p>
                                        <div className="space-y-1.5">
                                            {filteredOptions.map(opt => {
                                                const config = typeConfig[opt.type];
                                                return (
                                                    <button
                                                        key={opt.id}
                                                        onClick={() => { setSelectedOption(opt.id); setAddStep('enter_details'); }}
                                                        className="w-full card py-3 px-4 flex items-center gap-3 border-transparent hover:border-[#7c6cf0]/30 transition-all group"
                                                    >
                                                        <div className={`w-10 h-10 rounded-xl ${config.bg} flex items-center justify-center text-lg shrink-0`}>
                                                            {opt.icon}
                                                        </div>
                                                        <div className="text-left flex-1">
                                                            <p className="text-sm font-bold text-white group-hover:text-[#b3a8ff] transition-colors">{opt.label}</p>
                                                            <p className="text-xs text-[#6b6b8d]">{opt.description}</p>
                                                        </div>
                                                        <ChevronRight className="w-4 h-4 text-[#3d3d6a] group-hover:text-[#7c6cf0] transition-colors" />
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Step 2: Enter Details */}
                            {addStep === 'enter_details' && selectedOption && (() => {
                                const option = PAYMENT_OPTIONS.find(o => o.id === selectedOption)!;
                                return (
                                    <div className="space-y-5">
                                        <button
                                            onClick={() => { setAddStep('select_type'); setSelectedOption(null); }}
                                            className="text-sm text-[#7c6cf0] font-bold hover:text-[#b3a8ff] transition-colors"
                                        >
                                            ← Back to methods
                                        </button>

                                        <div className="flex items-center gap-3 mb-2">
                                            <div className={`w-12 h-12 rounded-xl ${typeConfig[option.type].bg} flex items-center justify-center text-xl`}>
                                                {option.icon}
                                            </div>
                                            <div>
                                                <h4 className="text-lg font-bold text-white">{option.label}</h4>
                                                <p className="text-xs text-[#6b6b8d]">{option.description}</p>
                                            </div>
                                        </div>

                                        {/* UPI form */}
                                        {option.type === 'upi' && (
                                            <div className="space-y-3">
                                                <div>
                                                    <label className="text-xs font-bold text-[#9494b8] uppercase tracking-wider mb-1.5 block">UPI ID</label>
                                                    <input
                                                        value={upiId}
                                                        onChange={e => setUpiId(e.target.value)}
                                                        placeholder="yourname@upi"
                                                        className="input-field"
                                                    />
                                                </div>
                                                <div className="bg-[#12122a] rounded-xl p-3 border border-[#2d2d5a]/30">
                                                    <p className="text-xs text-[#9494b8]">💡 Enter your UPI ID linked to {option.label}. We&apos;ll send a verification request to your app.</p>
                                                </div>
                                            </div>
                                        )}

                                        {/* Card form */}
                                        {option.type === 'card' && (
                                            <div className="space-y-3">
                                                <div>
                                                    <label className="text-xs font-bold text-[#9494b8] uppercase tracking-wider mb-1.5 block">Card Number</label>
                                                    <input
                                                        value={cardNumber}
                                                        onChange={e => setCardNumber(e.target.value.replace(/\D/g, '').slice(0, 16))}
                                                        placeholder="1234 5678 9012 3456"
                                                        className="input-field tracking-widest"
                                                        maxLength={16}
                                                    />
                                                </div>
                                                <div>
                                                    <label className="text-xs font-bold text-[#9494b8] uppercase tracking-wider mb-1.5 block">Cardholder Name</label>
                                                    <input
                                                        value={cardName}
                                                        onChange={e => setCardName(e.target.value)}
                                                        placeholder="As shown on card"
                                                        className="input-field"
                                                    />
                                                </div>
                                                <div className="grid grid-cols-2 gap-3">
                                                    <div>
                                                        <label className="text-xs font-bold text-[#9494b8] uppercase tracking-wider mb-1.5 block">Expiry</label>
                                                        <input
                                                            value={cardExpiry}
                                                            onChange={e => setCardExpiry(e.target.value)}
                                                            placeholder="MM/YY"
                                                            className="input-field"
                                                            maxLength={5}
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="text-xs font-bold text-[#9494b8] uppercase tracking-wider mb-1.5 block">CVV</label>
                                                        <input
                                                            type="password"
                                                            value={cardCvv}
                                                            onChange={e => setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 3))}
                                                            placeholder="•••"
                                                            className="input-field"
                                                            maxLength={3}
                                                        />
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2 text-xs text-[#55efc4]">
                                                    <Shield className="w-3.5 h-3.5" />
                                                    <span className="font-medium">Card details are encrypted and secure</span>
                                                </div>
                                            </div>
                                        )}

                                        {/* Wallet */}
                                        {option.type === 'wallet' && (
                                            <div className="bg-[#12122a] rounded-xl p-4 border border-[#2d2d5a]/30 text-center">
                                                <div className="text-4xl mb-3">{option.icon}</div>
                                                <p className="text-sm text-[#d0d0e8] font-medium">You&apos;ll be redirected to <span className="text-white font-bold">{option.label}</span> to link your account.</p>
                                                <p className="text-xs text-[#6b6b8d] mt-2">No charges will be made during linking.</p>
                                            </div>
                                        )}

                                        {/* Net Banking */}
                                        {option.type === 'netbanking' && (
                                            <div className="bg-[#12122a] rounded-xl p-4 border border-[#2d2d5a]/30 text-center">
                                                <div className="text-4xl mb-3">{option.icon}</div>
                                                <p className="text-sm text-[#d0d0e8] font-medium">You&apos;ll be redirected to <span className="text-white font-bold">{option.label}</span> secure login page.</p>
                                                <p className="text-xs text-[#6b6b8d] mt-2">Complete a ₹1 verification transaction (auto-refunded).</p>
                                            </div>
                                        )}

                                        {/* Cash */}
                                        {option.type === 'cash' && (
                                            <div className="bg-[#12122a] rounded-xl p-4 border border-[#2d2d5a]/30">
                                                <div className="flex items-center gap-3 mb-3">
                                                    <div className="text-3xl">💵</div>
                                                    <div>
                                                        <p className="text-sm font-bold text-white">Pay in Cash</p>
                                                        <p className="text-xs text-[#9494b8]">Pay the driver directly at the end of your ride</p>
                                                    </div>
                                                </div>
                                                <ul className="space-y-1.5 text-xs text-[#b0b0cc]">
                                                    <li className="flex items-start gap-2"><Check className="w-3.5 h-3.5 text-[#55efc4] mt-0.5 shrink-0" /> Please carry exact change</li>
                                                    <li className="flex items-start gap-2"><Check className="w-3.5 h-3.5 text-[#55efc4] mt-0.5 shrink-0" /> Tip is not included in fare</li>
                                                    <li className="flex items-start gap-2"><Check className="w-3.5 h-3.5 text-[#55efc4] mt-0.5 shrink-0" /> Receipts sent via email</li>
                                                </ul>
                                            </div>
                                        )}

                                        <button
                                            onClick={handleAddPayment}
                                            className="btn-primary w-full py-3.5 text-base flex items-center justify-center gap-2"
                                        >
                                            <Plus className="w-5 h-5" />
                                            {option.type === 'wallet' || option.type === 'netbanking' ? `Link ${option.label}` : `Add ${option.label}`}
                                        </button>
                                    </div>
                                );
                            })()}

                            {/* Step 3: Success */}
                            {addStep === 'success' && (
                                <div className="text-center py-8">
                                    <div className="w-20 h-20 rounded-2xl bg-[#00d2c6]/15 flex items-center justify-center mx-auto mb-5">
                                        <CheckCircle2 className="w-10 h-10 text-[#55efc4]" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-2">Payment Method Added! 🎉</h3>
                                    <p className="text-sm text-[#9494b8]">You can now use this method for your rides.</p>
                                </div>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
