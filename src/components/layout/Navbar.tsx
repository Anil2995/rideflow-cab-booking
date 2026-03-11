'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAppStore } from '@/store/useAppStore';
import {
    Home, MapPin, Clock, User, Bell,
    Car, DollarSign, Menu, X,
    HelpCircle, CreditCard, Star, Calendar, MapPinned, Tag
} from 'lucide-react';

const riderNav = [
    { href: '/dashboard', label: 'Home', icon: Home },
    { href: '/book', label: 'Book Ride', icon: MapPin },
    { href: '/schedule', label: 'Schedule', icon: Calendar },
    { href: '/history', label: 'History', icon: Clock },
    { href: '/payments', label: 'Payments', icon: CreditCard },
    { href: '/coupons', label: 'Coupons', icon: Tag },
    { href: '/saved-places', label: 'Places', icon: MapPinned },
    { href: '/profile', label: 'Profile', icon: User },
];

const driverNav = [
    { href: '/driver', label: 'Dashboard', icon: Home },
    { href: '/driver/rides', label: 'Rides', icon: Car },
    { href: '/driver/earnings', label: 'Earnings', icon: DollarSign },
    { href: '/payments', label: 'Payments', icon: CreditCard },
    { href: '/saved-places', label: 'Places', icon: MapPinned },
    { href: '/profile', label: 'Profile', icon: User },
];

export default function Navbar() {
    const pathname = usePathname();
    const { currentUser, notifications } = useAppStore();
    const [mobileOpen, setMobileOpen] = useState(false);

    const isDriver = currentUser?.role === 'driver';
    const navItems = isDriver ? driverNav : riderNav;
    const unread = notifications.filter(n => !n.read).length;

    // Close mobile sidebar on route change
    useEffect(() => {
        setMobileOpen(false);
    }, [pathname]);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (mobileOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [mobileOpen]);

    const SidebarContent = () => (
        <>
            {/* Logo */}
            <div style={{ padding: '16px 20px', borderBottom: '1px solid #2d2d5a' }}>
                <Link href={isDriver ? '/driver' : '/dashboard'} style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
                    <div style={{
                        width: 40, height: 40, borderRadius: 12,
                        background: 'linear-gradient(135deg, #7c6cf0, #00d2c6)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: '0 4px 15px rgba(124, 108, 240, 0.25)'
                    }}>
                        <Car style={{ width: 20, height: 20, color: 'white' }} />
                    </div>
                    <div>
                        <h2 className="gradient-text" style={{ fontSize: 18, fontWeight: 800, lineHeight: 1.2 }}>RideFlow</h2>
                        <p style={{ fontSize: 10, fontWeight: 600, color: '#7c6cf0', letterSpacing: '0.1em', textTransform: 'uppercase' as const }}>
                            {isDriver ? 'Driver Mode' : 'Rider Mode'}
                        </p>
                    </div>
                </Link>
            </div>

            {/* Nav Links */}
            <nav style={{ flex: 1, padding: '16px 12px', overflowY: 'auto' as const }}>
                <div style={{ display: 'flex', flexDirection: 'column' as const, gap: 4 }}>
                    {navItems.map((item) => {
                        const active = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                style={{
                                    display: 'flex', alignItems: 'center', gap: 12,
                                    padding: '12px 16px', borderRadius: 12,
                                    fontSize: 14, fontWeight: 600, textDecoration: 'none',
                                    position: 'relative' as const,
                                    color: active ? '#fff' : '#9494b8',
                                    background: active ? 'rgba(124, 108, 240, 0.15)' : 'transparent',
                                    transition: 'all 0.2s'
                                }}
                                onMouseEnter={e => { if (!active) { (e.target as HTMLElement).style.background = '#1a1a3a'; (e.target as HTMLElement).style.color = '#fff'; } }}
                                onMouseLeave={e => { if (!active) { (e.target as HTMLElement).style.background = 'transparent'; (e.target as HTMLElement).style.color = '#9494b8'; } }}
                            >
                                {active && (
                                    <div style={{
                                        position: 'absolute' as const, left: 0, top: '50%', transform: 'translateY(-50%)',
                                        width: 3, height: 28, borderRadius: '0 4px 4px 0',
                                        background: 'linear-gradient(to bottom, #7c6cf0, #00d2c6)'
                                    }} />
                                )}
                                <item.icon style={{ width: 18, height: 18, flexShrink: 0, color: active ? '#b3a8ff' : 'inherit' }} />
                                <span>{item.label}</span>
                            </Link>
                        );
                    })}
                </div>

                <div style={{ height: 1, background: '#2d2d5a', margin: '12px 0', opacity: 0.6 }} />

                {/* Notifications */}
                <Link
                    href="/notifications"
                    onClick={() => setMobileOpen(false)}
                    style={{
                        display: 'flex', alignItems: 'center', gap: 12,
                        padding: '12px 16px', borderRadius: 12,
                        fontSize: 14, fontWeight: 600, textDecoration: 'none',
                        position: 'relative' as const,
                        color: pathname === '/notifications' ? '#fff' : '#9494b8',
                        background: pathname === '/notifications' ? 'rgba(124, 108, 240, 0.15)' : 'transparent',
                    }}
                >
                    {pathname === '/notifications' && (
                        <div style={{
                            position: 'absolute' as const, left: 0, top: '50%', transform: 'translateY(-50%)',
                            width: 3, height: 28, borderRadius: '0 4px 4px 0',
                            background: 'linear-gradient(to bottom, #7c6cf0, #00d2c6)'
                        }} />
                    )}
                    <Bell style={{ width: 18, height: 18, flexShrink: 0, color: pathname === '/notifications' ? '#b3a8ff' : 'inherit' }} />
                    <span>Notifications</span>
                    {unread > 0 && (
                        <span style={{
                            marginLeft: 'auto', minWidth: 22, height: 22, fontSize: 11, fontWeight: 700,
                            background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
                            color: 'white', borderRadius: 11,
                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>
                            {unread}
                        </span>
                    )}
                </Link>

                {/* Support */}
                <Link
                    href="/support"
                    onClick={() => setMobileOpen(false)}
                    style={{
                        display: 'flex', alignItems: 'center', gap: 12,
                        padding: '12px 16px', borderRadius: 12, marginTop: 4,
                        fontSize: 14, fontWeight: 600, textDecoration: 'none',
                        position: 'relative' as const,
                        color: pathname === '/support' ? '#fff' : '#9494b8',
                        background: pathname === '/support' ? 'rgba(124, 108, 240, 0.15)' : 'transparent',
                    }}
                >
                    {pathname === '/support' && (
                        <div style={{
                            position: 'absolute' as const, left: 0, top: '50%', transform: 'translateY(-50%)',
                            width: 3, height: 28, borderRadius: '0 4px 4px 0',
                            background: 'linear-gradient(to bottom, #7c6cf0, #00d2c6)'
                        }} />
                    )}
                    <HelpCircle style={{ width: 18, height: 18, flexShrink: 0, color: pathname === '/support' ? '#b3a8ff' : 'inherit' }} />
                    <span>Support</span>
                </Link>
            </nav>

            {/* User Card */}
            {currentUser && (
                <div style={{ padding: '0 12px 16px' }}>
                    <div style={{
                        padding: 12, borderRadius: 12,
                        background: 'linear-gradient(135deg, rgba(124,108,240,0.1), rgba(0,210,198,0.05))',
                        border: '1px solid #2d2d5a'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <div style={{
                                width: 40, height: 40, borderRadius: 12, flexShrink: 0,
                                background: 'linear-gradient(135deg, #7c6cf0, #00d2c6)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                color: 'white', fontWeight: 700, fontSize: 14
                            }}>
                                {currentUser.name.charAt(0).toUpperCase()}
                            </div>
                            <div style={{ flex: 1, minWidth: 0 }}>
                                <p style={{ fontSize: 14, fontWeight: 700, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' as const }}>{currentUser.name}</p>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                    <Star style={{ width: 12, height: 12, color: '#ffd866', fill: '#ffd866' }} />
                                    <span style={{ fontSize: 12, fontWeight: 600, color: '#ffd866' }}>{currentUser.rating}</span>
                                    <span style={{ fontSize: 12, color: '#6b6b8d' }}>· {currentUser.totalRides} rides</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );

    return (
        <>
            {/* ========== DESKTOP SIDEBAR (always visible on lg+) ========== */}
            <aside style={{
                position: 'fixed' as const, left: 0, top: 0, bottom: 0,
                width: 240, display: 'flex', flexDirection: 'column' as const,
                background: '#0e0e22', borderRight: '1px solid #2d2d5a',
                zIndex: 40
            }} className="hidden-mobile">
                <SidebarContent />
            </aside>

            {/* ========== MOBILE TOP BAR ========== */}
            <header style={{
                position: 'fixed' as const, top: 0, left: 0, right: 0,
                height: 56, zIndex: 50,
                background: 'rgba(12, 12, 29, 0.95)', backdropFilter: 'blur(20px)',
                borderBottom: '1px solid #2d2d5a',
                display: 'flex', alignItems: 'center', padding: '0 16px'
            }} className="visible-mobile">
                <button
                    onClick={() => setMobileOpen(true)}
                    style={{ padding: 8, marginLeft: -8, borderRadius: 12, background: 'none', border: 'none', cursor: 'pointer' }}
                >
                    <Menu style={{ width: 22, height: 22, color: '#9494b8' }} />
                </button>
                <Link href={isDriver ? '/driver' : '/dashboard'} style={{ display: 'flex', alignItems: 'center', gap: 8, marginLeft: 8, textDecoration: 'none' }}>
                    <div style={{
                        width: 32, height: 32, borderRadius: 8,
                        background: 'linear-gradient(135deg, #7c6cf0, #00d2c6)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                        <Car style={{ width: 16, height: 16, color: 'white' }} />
                    </div>
                    <span className="gradient-text" style={{ fontSize: 16, fontWeight: 800 }}>RideFlow</span>
                </Link>
                <div style={{ marginLeft: 'auto' }}>
                    <Link href="/notifications" style={{ position: 'relative' as const, padding: 8, borderRadius: 12 }}>
                        <Bell style={{ width: 20, height: 20, color: '#9494b8' }} />
                        {unread > 0 && (
                            <span style={{
                                position: 'absolute' as const, top: 2, right: 2,
                                width: 16, height: 16, fontSize: 9, fontWeight: 700,
                                background: '#ff6b6b', color: 'white', borderRadius: 8,
                                display: 'flex', alignItems: 'center', justifyContent: 'center'
                            }}>
                                {unread}
                            </span>
                        )}
                    </Link>
                </div>
            </header>

            {/* ========== MOBILE SIDEBAR OVERLAY ========== */}
            {mobileOpen && (
                <>
                    {/* Dark backdrop */}
                    <div
                        onClick={() => setMobileOpen(false)}
                        style={{
                            position: 'fixed' as const, inset: 0,
                            background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)',
                            zIndex: 998
                        }}
                    />
                    {/* Slide-in sidebar */}
                    <aside style={{
                        position: 'fixed' as const, left: 0, top: 0, bottom: 0,
                        width: 260, display: 'flex', flexDirection: 'column' as const,
                        background: '#0e0e22', borderRight: '1px solid #2d2d5a',
                        zIndex: 999, animation: 'slideInLeft 0.25s ease-out'
                    }}>
                        {/* Close button */}
                        <button
                            onClick={() => setMobileOpen(false)}
                            style={{
                                position: 'absolute' as const, top: 16, right: 12,
                                width: 32, height: 32, borderRadius: 8,
                                background: 'rgba(255,255,255,0.05)', border: 'none',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                cursor: 'pointer', zIndex: 10
                            }}
                        >
                            <X style={{ width: 18, height: 18, color: '#9494b8' }} />
                        </button>
                        <SidebarContent />
                    </aside>
                </>
            )}

            {/* ========== MOBILE BOTTOM NAV ========== */}
            <nav style={{
                position: 'fixed' as const, bottom: 0, left: 0, right: 0, zIndex: 50,
                background: 'rgba(12, 12, 29, 0.95)', backdropFilter: 'blur(20px)',
                borderTop: '1px solid #2d2d5a',
                paddingBottom: 'env(safe-area-inset-bottom)'
            }} className="visible-mobile">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', padding: '6px 4px' }}>
                    {navItems.slice(0, 5).map(item => {
                        const active = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                style={{
                                    display: 'flex', flexDirection: 'column' as const, alignItems: 'center', gap: 2,
                                    padding: '4px 8px', borderRadius: 12, textDecoration: 'none',
                                    color: active ? '#b3a8ff' : '#6b6b8d'
                                }}
                            >
                                <div style={{
                                    padding: 6, borderRadius: 10,
                                    background: active ? 'rgba(124, 108, 240, 0.2)' : 'transparent'
                                }}>
                                    <item.icon style={{ width: 20, height: 20 }} />
                                </div>
                                <span style={{ fontSize: 10, fontWeight: 700 }}>{item.label}</span>
                            </Link>
                        );
                    })}
                    <Link
                        href="/notifications"
                        style={{
                            display: 'flex', flexDirection: 'column' as const, alignItems: 'center', gap: 2,
                            padding: '4px 8px', borderRadius: 12, position: 'relative' as const,
                            textDecoration: 'none',
                            color: pathname === '/notifications' ? '#b3a8ff' : '#6b6b8d'
                        }}
                    >
                        <div style={{
                            padding: 6, borderRadius: 10,
                            background: pathname === '/notifications' ? 'rgba(124, 108, 240, 0.2)' : 'transparent'
                        }}>
                            <Bell style={{ width: 20, height: 20 }} />
                        </div>
                        <span style={{ fontSize: 10, fontWeight: 700 }}>Alerts</span>
                        {unread > 0 && (
                            <span style={{
                                position: 'absolute' as const, top: 0, right: 2,
                                minWidth: 16, height: 16, fontSize: 9, fontWeight: 700,
                                background: '#ff6b6b', color: 'white', borderRadius: 8,
                                display: 'flex', alignItems: 'center', justifyContent: 'center'
                            }}>
                                {unread}
                            </span>
                        )}
                    </Link>
                </div>
            </nav>

            {/* CSS for responsive visibility */}
            <style jsx global>{`
        .hidden-mobile { display: none !important; }
        .visible-mobile { display: flex !important; }

        @media (min-width: 1024px) {
          .hidden-mobile { display: flex !important; }
          .visible-mobile { display: none !important; }
        }

        @keyframes slideInLeft {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
      `}</style>
        </>
    );
}
