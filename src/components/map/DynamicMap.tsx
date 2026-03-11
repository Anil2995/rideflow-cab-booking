'use client';

import dynamic from 'next/dynamic';
import { LatLng } from '@/types';

const MapView = dynamic(() => import('./MapView'), {
    ssr: false,
    loading: () => (
        <div className="w-full h-full rounded-2xl bg-card-bg border border-card-border flex items-center justify-center">
            <div className="flex flex-col items-center gap-3">
                <div className="loader" />
                <p className="text-sm text-text-muted">Loading map...</p>
            </div>
        </div>
    ),
});

interface DynamicMapProps {
    center?: LatLng;
    zoom?: number;
    pickup?: LatLng | null;
    dropoff?: LatLng | null;
    driverLocation?: LatLng | null;
    showCurrentLocation?: boolean;
    onMapClick?: (latlng: LatLng) => void;
    clickMode?: 'pickup' | 'dropoff' | null;
    className?: string;
    showRoute?: boolean;
    nearbyDrivers?: LatLng[];
}

export default function DynamicMap(props: DynamicMapProps) {
    return <MapView {...props} />;
}
