'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/store/useAppStore';
import Navbar from '@/components/layout/Navbar';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { currentUser } = useAppStore();
    const router = useRouter();
    const [hasHydrated, setHasHydrated] = useState(false);

    // Wait for Zustand persist to hydrate from sessionStorage
    useEffect(() => {
        const unsubFinishHydration = useAppStore.persist.onFinishHydration(() => {
            setHasHydrated(true);
        });
        // If already hydrated (e.g., persist loaded instantly)
        if (useAppStore.persist.hasHydrated()) {
            setHasHydrated(true);
        }
        return () => {
            unsubFinishHydration();
        };
    }, []);

    useEffect(() => {
        if (hasHydrated && !currentUser) {
            router.push('/auth');
        }
    }, [currentUser, hasHydrated, router]);

    if (!hasHydrated || !currentUser) {
        return (
            <div style={{
                minHeight: '100vh', display: 'flex', alignItems: 'center',
                justifyContent: 'center', background: '#0c0c1d'
            }}>
                <div style={{ textAlign: 'center' as const }}>
                    <div className="loader" style={{ margin: '0 auto 16px' }} />
                    <p style={{ color: '#9494b8', fontWeight: 500 }}>Loading...</p>
                </div>
            </div>
        );
    }

    return (
        <div style={{ minHeight: '100vh', background: '#0c0c1d' }}>
            <Navbar />
            {/* Main content area */}
            <main className="dashboard-main">
                {children}
            </main>

            <style jsx global>{`
        .dashboard-main {
          padding-top: 56px;
          padding-bottom: 80px;
          min-height: 100vh;
        }
        @media (min-width: 1024px) {
          .dashboard-main {
            margin-left: 240px;
            padding-top: 0;
            padding-bottom: 32px;
          }
        }
      `}</style>
        </div>
    );
}
