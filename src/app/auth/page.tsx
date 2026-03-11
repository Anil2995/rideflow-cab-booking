'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useAppStore } from '@/store/useAppStore';
import { Car, Mail, Lock, User as UserIcon, Phone, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

// Demo credentials
const DEMO_CREDENTIALS = {
    rider: { email: 'rider@rideflow.com', password: 'rider123', name: 'Anil Kumar', phone: '+91 98765 43210' },
    driver: { email: 'driver@rideflow.com', password: 'driver123', name: 'Rajesh Kumar', phone: '+91 91234 56789' },
};

function AuthContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const mode = searchParams.get('mode') || 'login';
    const defaultRole = searchParams.get('role') || 'rider';

    const { setCurrentUser, initializeMockData } = useAppStore();

    const [isLogin, setIsLogin] = useState(mode === 'login');
    const [showPassword, setShowPassword] = useState(false);
    const [role, setRole] = useState<'rider' | 'driver'>(defaultRole as 'rider' | 'driver');
    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
    });

    const createUserAndLogin = async (userRole: 'rider' | 'driver', userName?: string, userEmail?: string, userPhone?: string) => {
        setLoading(true);
        await new Promise(resolve => setTimeout(resolve, 1500));

        const defaults = DEMO_CREDENTIALS[userRole];
        const user = {
            id: 'user-' + Math.random().toString(36).substring(7),
            email: userEmail || defaults.email,
            name: userName || defaults.name,
            phone: userPhone || defaults.phone,
            role: userRole,
            avatar: '',
            rating: 4.8,
            totalRides: userRole === 'rider' ? 24 : 156,
            createdAt: new Date().toISOString(),
            isOnline: userRole === 'driver',
            vehicleInfo: userRole === 'driver' ? {
                make: 'Maruti Suzuki',
                model: 'Swift Dzire',
                year: 2023,
                color: 'White',
                licensePlate: 'TS 09 AB 1234',
                type: 'comfort' as const,
            } : undefined,
        };

        setCurrentUser(user);
        initializeMockData();
        setLoading(false);
        router.push(userRole === 'driver' ? '/driver' : '/dashboard');
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await createUserAndLogin(role, form.name || undefined, form.email || undefined, form.phone || undefined);
    };

    const handleDemoLogin = (demoRole: 'rider' | 'driver') => {
        const creds = DEMO_CREDENTIALS[demoRole];
        createUserAndLogin(demoRole, creds.name, creds.email, creds.phone);
    };

    return (
        <div className="min-h-screen flex bg-[#0a0a0f] bg-dots">
            {/* Left Panel - Branding */}
            <div className="hidden lg:flex lg:w-1/2 relative items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#6c5ce7]/20 to-[#00cec9]/10" />
                <div className="absolute top-1/3 -left-20 w-80 h-80 bg-[#6c5ce7]/20 rounded-full blur-[80px]" />
                <div className="absolute bottom-1/3 -right-20 w-80 h-80 bg-[#00cec9]/20 rounded-full blur-[80px]" />

                <div className="relative z-10 max-w-md px-12">
                    <Link href="/" className="flex items-center gap-3 mb-12">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#6c5ce7] to-[#00cec9] flex items-center justify-center">
                            <Car className="w-7 h-7 text-white" />
                        </div>
                        <h1 className="text-3xl font-bold gradient-text">RideFlow</h1>
                    </Link>

                    <h2 className="text-4xl font-black mb-6 leading-tight">
                        {isLogin ? 'Welcome Back!' : 'Join the Ride Revolution'}
                    </h2>
                    <p className="text-lg text-[#8e8ea0] mb-10 leading-relaxed">
                        {isLogin
                            ? 'Sign in to book rides, track your driver, and manage your journey.'
                            : 'Create an account to start booking rides or earning as a driver.'
                        }
                    </p>

                    <div className="space-y-4">
                        {[
                            '✨ Instant ride booking with live tracking',
                            '🔒 Secure payments via Stripe',
                            '⭐ Rate & review your experiences',
                            '📱 Works on any device',
                        ].map((item, idx) => (
                            <div key={idx} className="flex items-center gap-3 text-[#c0c0d0]">
                                <span className="text-lg">{item.split(' ')[0]}</span>
                                <span className="text-sm">{item.split(' ').slice(1).join(' ')}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right Panel - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-md"
                >
                    {/* Mobile Logo */}
                    <Link href="/" className="flex lg:hidden items-center gap-3 mb-8 justify-center">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6c5ce7] to-[#00cec9] flex items-center justify-center">
                            <Car className="w-6 h-6 text-white" />
                        </div>
                        <h1 className="text-2xl font-bold gradient-text">RideFlow</h1>
                    </Link>

                    <h2 className="text-3xl font-black mb-2">
                        {isLogin ? 'Sign In' : 'Create Account'}
                    </h2>
                    <p className="text-[#8e8ea0] mb-8">
                        {isLogin ? 'Enter your credentials to continue' : 'Fill in your details to get started'}
                    </p>

                    {/* Role Selector */}
                    {!isLogin && (
                        <div className="flex gap-3 mb-6">
                            {(['rider', 'driver'] as const).map((r) => (
                                <button
                                    key={r}
                                    onClick={() => setRole(r)}
                                    className={`flex-1 py-3 px-4 rounded-xl font-semibold text-sm transition-all ${role === r
                                        ? 'bg-gradient-to-r from-[#6c5ce7] to-[#a29bfe] text-white shadow-lg'
                                        : 'bg-[#1e1e2e] text-[#8e8ea0] border border-[#3d3d5c] hover:border-[#6c5ce7]'
                                        }`}
                                >
                                    {r === 'rider' ? '🧑 Rider' : '🚗 Driver'}
                                </button>
                            ))}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {!isLogin && (
                            <div className="relative">
                                <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8e8ea0]" />
                                <input
                                    type="text"
                                    placeholder="Full Name"
                                    value={form.name}
                                    onChange={e => setForm({ ...form, name: e.target.value })}
                                    className="input-field pl-12"
                                />
                            </div>
                        )}

                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8e8ea0]" />
                            <input
                                type="email"
                                placeholder="Email address"
                                value={form.email}
                                onChange={e => setForm({ ...form, email: e.target.value })}
                                className="input-field pl-12"
                            />
                        </div>

                        {!isLogin && (
                            <div className="relative">
                                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8e8ea0]" />
                                <input
                                    type="tel"
                                    placeholder="Phone Number"
                                    value={form.phone}
                                    onChange={e => setForm({ ...form, phone: e.target.value })}
                                    className="input-field pl-12"
                                />
                            </div>
                        )}

                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8e8ea0]" />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Password"
                                value={form.password}
                                onChange={e => setForm({ ...form, password: e.target.value })}
                                className="input-field pl-12 pr-12"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8e8ea0] hover:text-white transition-colors"
                            >
                                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                            </button>
                        </div>

                        {isLogin && (
                            <div className="flex items-center justify-between text-sm">
                                <label className="flex items-center gap-2 text-[#8e8ea0] cursor-pointer">
                                    <input type="checkbox" className="rounded" />
                                    Remember me
                                </label>
                                <a href="#" className="text-[#6c5ce7] hover:text-[#a29bfe] transition-colors">
                                    Forgot password?
                                </a>
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary w-full py-4 text-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <div className="loader w-6 h-6 border-2" />
                            ) : (
                                <>
                                    {isLogin ? 'Sign In' : 'Create Account'}
                                    <ArrowRight className="w-5 h-5" />
                                </>
                            )}
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="flex items-center gap-4 my-6">
                        <div className="flex-1 h-px bg-[#2d2d3f]" />
                        <span className="text-sm text-[#8e8ea0]">or continue with</span>
                        <div className="flex-1 h-px bg-[#2d2d3f]" />
                    </div>

                    {/* Social Auth Buttons */}
                    <div className="grid grid-cols-3 gap-3">
                        {[
                            { label: 'Google', icon: '🔵' },
                            { label: 'GitHub', icon: '⚫' },
                            { label: 'Apple', icon: '🍎' },
                        ].map((provider, idx) => (
                            <button
                                key={idx}
                                onClick={handleSubmit}
                                className="py-3 px-4 rounded-xl bg-[#1e1e2e] border border-[#3d3d5c] text-sm font-medium hover:border-[#6c5ce7] transition-all flex items-center justify-center gap-2"
                            >
                                <span>{provider.icon}</span>
                                <span className="hidden sm:inline">{provider.label}</span>
                            </button>
                        ))}
                    </div>

                    {/* Toggle */}
                    <p className="text-center mt-8 text-[#8e8ea0]">
                        {isLogin ? "Don't have an account? " : 'Already have an account? '}
                        <button
                            onClick={() => setIsLogin(!isLogin)}
                            className="text-[#6c5ce7] hover:text-[#a29bfe] font-semibold transition-colors"
                        >
                            {isLogin ? 'Sign Up' : 'Sign In'}
                        </button>
                    </p>

                    {/* Demo Quick Access */}
                    <div className="mt-6 p-4 rounded-xl bg-[#6c5ce7]/10 border border-[#6c5ce7]/20">
                        <p className="text-xs text-[#8e8ea0] text-center mb-3">Quick Demo Access</p>
                        <div className="space-y-2 mb-3">
                            <div className="flex items-center justify-between text-xs text-[#8e8ea0] bg-[#0a0a0f]/50 rounded-lg px-3 py-2">
                                <span>Rider: <strong className="text-[#a29bfe]">rider@rideflow.com</strong> / <strong className="text-[#a29bfe]">rider123</strong></span>
                            </div>
                            <div className="flex items-center justify-between text-xs text-[#8e8ea0] bg-[#0a0a0f]/50 rounded-lg px-3 py-2">
                                <span>Driver: <strong className="text-[#55efc4]">driver@rideflow.com</strong> / <strong className="text-[#55efc4]">driver123</strong></span>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <button
                                type="button"
                                disabled={loading}
                                onClick={() => handleDemoLogin('rider')}
                                className="flex-1 py-2.5 rounded-lg bg-[#6c5ce7]/20 text-[#a29bfe] text-sm font-semibold hover:bg-[#6c5ce7]/30 transition-all disabled:opacity-50"
                            >
                                🧑 Login as Rider
                            </button>
                            <button
                                type="button"
                                disabled={loading}
                                onClick={() => handleDemoLogin('driver')}
                                className="flex-1 py-2.5 rounded-lg bg-[#00cec9]/20 text-[#55efc4] text-sm font-semibold hover:bg-[#00cec9]/30 transition-all disabled:opacity-50"
                            >
                                🚗 Login as Driver
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

export default function AuthPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
                <div className="loader" />
            </div>
        }>
            <AuthContent />
        </Suspense>
    );
}
