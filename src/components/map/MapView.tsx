'use client';

import { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { LatLng } from '@/types';

// Fix default marker icons for Leaflet in Next.js
const pickupIcon = new L.DivIcon({
    className: 'custom-marker',
    html: `<div style="
    width: 32px; height: 32px; 
    background: linear-gradient(135deg, #6c5ce7, #a29bfe); 
    border-radius: 50% 50% 50% 0; 
    transform: rotate(-45deg);
    border: 3px solid white;
    box-shadow: 0 3px 10px rgba(108,92,231,0.5);
    display: flex; align-items: center; justify-content: center;
  ">
    <div style="transform: rotate(45deg); color: white; font-size: 14px; font-weight: bold;">P</div>
  </div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
});

const dropoffIcon = new L.DivIcon({
    className: 'custom-marker',
    html: `<div style="
    width: 32px; height: 32px; 
    background: linear-gradient(135deg, #00cec9, #55efc4); 
    border-radius: 50% 50% 50% 0; 
    transform: rotate(-45deg);
    border: 3px solid white;
    box-shadow: 0 3px 10px rgba(0,206,201,0.5);
    display: flex; align-items: center; justify-content: center;
  ">
    <div style="transform: rotate(45deg); color: #0a0a0f; font-size: 14px; font-weight: bold;">D</div>
  </div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
});

const driverIcon = new L.DivIcon({
    className: 'custom-marker',
    html: `<div style="
    width: 36px; height: 36px; 
    background: linear-gradient(135deg, #fdcb6e, #f39c12); 
    border-radius: 50%;
    border: 3px solid white;
    box-shadow: 0 3px 10px rgba(243,156,18,0.5);
    display: flex; align-items: center; justify-content: center;
    font-size: 18px;
  ">🚗</div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -18],
});

const currentLocationIcon = new L.DivIcon({
    className: 'custom-marker',
    html: `<div style="
    width: 20px; height: 20px;
    background: #6c5ce7;
    border-radius: 50%;
    border: 4px solid white;
    box-shadow: 0 0 0 4px rgba(108,92,231,0.3), 0 3px 10px rgba(108,92,231,0.3);
  "></div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10],
});

interface MapProps {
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

// Component to handle map clicks
function MapClickHandler({ onClick, clickMode }: { onClick?: (latlng: LatLng) => void; clickMode?: 'pickup' | 'dropoff' | null }) {
    useMapEvents({
        click: (e) => {
            if (onClick && clickMode) {
                onClick({ lat: e.latlng.lat, lng: e.latlng.lng });
            }
        },
    });
    return null;
}

// Component to fit bounds
function FitBounds({ pickup, dropoff }: { pickup?: LatLng | null; dropoff?: LatLng | null }) {
    const map = useMap();

    useEffect(() => {
        if (pickup && dropoff) {
            const bounds = L.latLngBounds([
                [pickup.lat, pickup.lng],
                [dropoff.lat, dropoff.lng],
            ]);
            map.fitBounds(bounds, { padding: [60, 60] });
        } else if (pickup) {
            map.setView([pickup.lat, pickup.lng], 15);
        } else if (dropoff) {
            map.setView([dropoff.lat, dropoff.lng], 15);
        }
    }, [pickup, dropoff, map]);

    return null;
}

// Route line between pickup and dropoff
function RouteLine({ pickup, dropoff }: { pickup: LatLng; dropoff: LatLng }) {
    const map = useMap();

    useEffect(() => {
        if (!pickup || !dropoff) return;

        // Draw a curved line between pickup and dropoff
        const midLat = (pickup.lat + dropoff.lat) / 2;
        const midLng = (pickup.lng + dropoff.lng) / 2;
        const offset = Math.abs(pickup.lat - dropoff.lat) * 0.2;

        const routePoints: L.LatLngExpression[] = [
            [pickup.lat, pickup.lng],
            [midLat + offset, midLng - offset * 0.5],
            [dropoff.lat, dropoff.lng],
        ];

        const polyline = L.polyline(routePoints, {
            color: '#6c5ce7',
            weight: 4,
            opacity: 0.8,
            dashArray: '10, 6',
            smoothFactor: 3,
        }).addTo(map);

        // Also add a glow effect
        const glowLine = L.polyline(routePoints, {
            color: '#a29bfe',
            weight: 8,
            opacity: 0.3,
            smoothFactor: 3,
        }).addTo(map);

        return () => {
            map.removeLayer(polyline);
            map.removeLayer(glowLine);
        };
    }, [pickup, dropoff, map]);

    return null;
}

export default function MapView({
    center = { lat: 17.385, lng: 78.4867 },
    zoom = 13,
    pickup,
    dropoff,
    driverLocation,
    showCurrentLocation = true,
    onMapClick,
    clickMode,
    className = '',
    showRoute = true,
    nearbyDrivers,
}: MapProps) {
    return (
        <div className={`relative w-full h-full rounded-2xl overflow-hidden ${className}`}>
            {/* Click Mode Indicator */}
            {clickMode && (
                <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[1000] glass px-4 py-2 rounded-full">
                    <p className="text-sm font-medium">
                        📍 Click on map to set <span className="gradient-text font-bold">{clickMode}</span> location
                    </p>
                </div>
            )}

            <MapContainer
                center={[center.lat, center.lng]}
                zoom={zoom}
                className="w-full h-full"
                zoomControl={false}
                attributionControl={false}
            >
                <TileLayer
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                />

                <MapClickHandler onClick={onMapClick} clickMode={clickMode} />
                <FitBounds pickup={pickup} dropoff={dropoff} />

                {/* Current Location */}
                {showCurrentLocation && (
                    <Marker position={[center.lat, center.lng]} icon={currentLocationIcon}>
                        <Popup>
                            <div className="text-sm font-medium text-gray-800">📍 Your Location</div>
                        </Popup>
                    </Marker>
                )}

                {/* Pickup Marker */}
                {pickup && (
                    <Marker position={[pickup.lat, pickup.lng]} icon={pickupIcon}>
                        <Popup>
                            <div className="text-sm font-medium text-gray-800">🟢 Pickup Point</div>
                        </Popup>
                    </Marker>
                )}

                {/* Dropoff Marker */}
                {dropoff && (
                    <Marker position={[dropoff.lat, dropoff.lng]} icon={dropoffIcon}>
                        <Popup>
                            <div className="text-sm font-medium text-gray-800">🔴 Drop-off Point</div>
                        </Popup>
                    </Marker>
                )}

                {/* Route Line */}
                {pickup && dropoff && showRoute && (
                    <RouteLine pickup={pickup} dropoff={dropoff} />
                )}

                {/* Driver Location */}
                {driverLocation && (
                    <Marker position={[driverLocation.lat, driverLocation.lng]} icon={driverIcon}>
                        <Popup>
                            <div className="text-sm font-medium text-gray-800">🚗 Driver Location</div>
                        </Popup>
                    </Marker>
                )}

                {/* Nearby Drivers */}
                {nearbyDrivers?.map((driver, idx) => (
                    <Marker key={idx} position={[driver.lat, driver.lng]} icon={driverIcon}>
                        <Popup>
                            <div className="text-sm font-medium text-gray-800">🚗 Available Driver</div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
}
