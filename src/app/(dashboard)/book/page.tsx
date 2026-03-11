'use client';

import { useState, useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';
import DynamicMap from '@/components/map/DynamicMap';
import { motion, AnimatePresence } from 'framer-motion';
import {
    MapPin, Navigation, ArrowRight, Clock, Users,
    Tag, X, Car, Phone, Star, MessageSquare,
    Shield, Share2, CheckCircle, CreditCard, Loader,
    ChevronDown, Smartphone, Wallet, Building2, Banknote, Check
} from 'lucide-react';
import { RIDE_OPTIONS, DEFAULT_SAVED_PAYMENTS, LatLng, RideType } from '@/types';
import toast from 'react-hot-toast';

type BookingStep = 'location' | 'ride_select' | 'searching' | 'ride_active' | 'rating';

// Predefined locations for search simulation
const SEARCH_LOCATIONS = [
    { name: 'HITEC City', address: 'Cyber Towers, HITEC City, Hyderabad', lat: 17.4435, lng: 78.3772 },
    { name: 'Gachibowli', address: 'DLF Cyber City, Gachibowli', lat: 17.4401, lng: 78.3489 },
    { name: 'Banjara Hills', address: 'Road No. 12, Banjara Hills', lat: 17.4156, lng: 78.4347 },
    { name: 'Secunderabad', address: 'Secunderabad Railway Station', lat: 17.4399, lng: 78.4983 },
    { name: 'Charminar', address: 'Charminar, Old City', lat: 17.3616, lng: 78.4747 },
    { name: 'Jubilee Hills', address: 'Jubilee Hills, Hyderabad', lat: 17.4325, lng: 78.4073 },
    { name: 'Madhapur', address: 'Ayyappa Society, Madhapur', lat: 17.4483, lng: 78.3915 },
    { name: 'Ameerpet', address: 'Ameerpet Metro Station', lat: 17.4375, lng: 78.4483 },
    { name: 'LB Nagar', address: 'LB Nagar, Hyderabad', lat: 17.3457, lng: 78.5522 },
    { name: 'Kukatpally', address: 'KPHB Colony, Kukatpally', lat: 17.4849, lng: 78.3898 },
    { name: 'Uppal', address: 'Uppal Bus Depot', lat: 17.3995, lng: 78.5591 },
    { name: 'Miyapur', address: 'Miyapur Metro Station', lat: 17.4969, lng: 78.3538 },
];

export default function BookRidePage() {
    const {
        currentUser, pickup, dropoff, selectedRideType, estimatedFare,
        estimatedDistance, estimatedDuration, currentRide,
        setPickup, setDropoff, setSelectedRideType, setEstimates,
        requestRide, startRide, completeRide, cancelRide, rateRide,
        promoCode, promoDiscount, applyPromo,
    } = useAppStore();

    const [step, setStep] = useState<BookingStep>('location');
    const [clickMode, setClickMode] = useState<'pickup' | 'dropoff' | null>(null);
    const [pickupSearch, setPickupSearch] = useState('');
    const [dropoffSearch, setDropoffSearch] = useState('');
    const [showPickupResults, setShowPickupResults] = useState(false);
    const [showDropoffResults, setShowDropoffResults] = useState(false);
    const [promoInput, setPromoInput] = useState('');
    const [showPromo, setShowPromo] = useState(false);
    const [rating, setRating] = useState(5);
    const [review, setReview] = useState('');
    const [driverLocation, setDriverLocation] = useState<LatLng | null>(null);
    const [selectedPayment, setSelectedPayment] = useState(DEFAULT_SAVED_PAYMENTS.find(p => p.isDefault) || DEFAULT_SAVED_PAYMENTS[0]);
    const [showPaymentPicker, setShowPaymentPicker] = useState(false);

    // Filter locations based on search
    const filteredPickup = SEARCH_LOCATIONS.filter(loc =>
        loc.name.toLowerCase().includes(pickupSearch.toLowerCase()) ||
        loc.address.toLowerCase().includes(pickupSearch.toLowerCase())
    );
    const filteredDropoff = SEARCH_LOCATIONS.filter(loc =>
        loc.name.toLowerCase().includes(dropoffSearch.toLowerCase()) ||
        loc.address.toLowerCase().includes(dropoffSearch.toLowerCase())
    );

    // Calculate estimates when locations change
    useEffect(() => {
        if (pickup && dropoff) {
            const R = 6371; // km
            const dLat = (dropoff.coordinates.lat - pickup.coordinates.lat) * Math.PI / 180;
            const dLng = (dropoff.coordinates.lng - pickup.coordinates.lng) * Math.PI / 180;
            const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                Math.cos(pickup.coordinates.lat * Math.PI / 180) * Math.cos(dropoff.coordinates.lat * Math.PI / 180) *
                Math.sin(dLng / 2) * Math.sin(dLng / 2);
            const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
            const distance = Math.round(R * c * 10) / 10;
            const duration = Math.round(distance * 3 + 5);

            const rideOption = RIDE_OPTIONS.find(r => r.type === selectedRideType) || RIDE_OPTIONS[0];
            let fare = rideOption.basePrice + (distance * rideOption.pricePerKm) + (duration * rideOption.pricePerMin);
            if (promoDiscount > 0) {
                fare = fare * (1 - promoDiscount / 100);
            }
            fare = Math.round(fare);

            setEstimates(fare, distance, duration);
        }
    }, [pickup, dropoff, selectedRideType, promoDiscount, setEstimates]);

    // Update step based on current ride status
    useEffect(() => {
        if (currentRide) {
            if (currentRide.status === 'requested') {
                setStep('searching');
            } else if (['accepted', 'arriving', 'in_progress'].includes(currentRide.status)) {
                setStep('ride_active');
                // Simulate driver movement
                if (currentRide.status === 'accepted' || currentRide.status === 'arriving') {
                    const pickupLat = currentRide.pickup.coordinates.lat;
                    const pickupLng = currentRide.pickup.coordinates.lng;
                    setDriverLocation({
                        lat: pickupLat + (Math.random() - 0.5) * 0.01,
                        lng: pickupLng + (Math.random() - 0.5) * 0.01,
                    });
                }
            } else if (currentRide.status === 'completed') {
                setStep('rating');
            }
        }
    }, [currentRide]);

    const handleMapClick = (latlng: LatLng) => {
        const nearest = SEARCH_LOCATIONS.reduce((prev, curr) => {
            const prevDist = Math.abs(prev.lat - latlng.lat) + Math.abs(prev.lng - latlng.lng);
            const currDist = Math.abs(curr.lat - latlng.lat) + Math.abs(curr.lng - latlng.lng);
            return currDist < prevDist ? curr : prev;
        });

        const locationInfo = {
            coordinates: latlng,
            address: nearest.address,
            name: nearest.name,
        };

        if (clickMode === 'pickup') {
            setPickup(locationInfo);
            setPickupSearch(nearest.name);
            setClickMode(null);
        } else if (clickMode === 'dropoff') {
            setDropoff(locationInfo);
            setDropoffSearch(nearest.name);
            setClickMode(null);
        }
    };

    const selectLocation = (loc: typeof SEARCH_LOCATIONS[0], type: 'pickup' | 'dropoff') => {
        const locationInfo = {
            coordinates: { lat: loc.lat, lng: loc.lng },
            address: loc.address,
            name: loc.name,
        };
        if (type === 'pickup') {
            setPickup(locationInfo);
            setPickupSearch(loc.name);
            setShowPickupResults(false);
        } else {
            setDropoff(locationInfo);
            setDropoffSearch(loc.name);
            setShowDropoffResults(false);
        }
    };

    const handleBookRide = () => {
        if (!pickup || !dropoff) {
            toast.error('Please set pickup and dropoff locations');
            return;
        }
        requestRide();
        toast.success('Looking for nearby drivers...');
    };

    const handleApplyPromo = () => {
        if (applyPromo(promoInput)) {
            toast.success('Promo code applied!');
            setShowPromo(false);
        } else {
            toast.error('Invalid promo code');
        }
    };

    const handleCompleteRide = () => {
        completeRide();
        toast.success('Ride completed!');
    };

    const handleRateRide = () => {
        rateRide(rating, review);
        toast.success('Thanks for your feedback!');
        setStep('location');
        setPickup(null);
        setDropoff(null);
        setPickupSearch('');
        setDropoffSearch('');
        setRating(5);
        setReview('');
    };

    return (
        <>
            <style jsx global>{`
            .book-container {
                height: calc(100vh - 56px - 72px);
                display: flex;
                flex-direction: column;
            }
            .book-panel {
                width: 100%;
                max-height: 60vh;
            }
            @media (min-width: 1024px) {
                .book-container {
                    height: 100vh;
                    flex-direction: row;
                }
                .book-panel {
                    width: 420px;
                    max-height: 100vh;
                }
            }
        `}</style>
            <div className="book-container">
                {/* Map Section */}
                <div className="flex-1 relative">
                    <DynamicMap
                        pickup={pickup?.coordinates}
                        dropoff={dropoff?.coordinates}
                        driverLocation={driverLocation}
                        onMapClick={handleMapClick}
                        clickMode={clickMode}
                        showRoute={!!(pickup && dropoff)}
                    />

                    {/* Map Controls */}
                    <div className="absolute bottom-4 right-4 z-[1000] flex flex-col gap-2">
                        <button
                            onClick={() => setClickMode(clickMode === 'pickup' ? null : 'pickup')}
                            className={`p-3 rounded-xl ${clickMode === 'pickup' ? 'bg-[#6c5ce7] text-white' : 'glass'} transition-all hover:scale-105`}
                            title="Set pickup on map"
                        >
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-[#6c5ce7] border-2 border-white" />
                                <span className="text-xs font-medium">Pickup</span>
                            </div>
                        </button>
                        <button
                            onClick={() => setClickMode(clickMode === 'dropoff' ? null : 'dropoff')}
                            className={`p-3 rounded-xl ${clickMode === 'dropoff' ? 'bg-[#00cec9] text-white' : 'glass'} transition-all hover:scale-105`}
                            title="Set dropoff on map"
                        >
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-[#00cec9] border-2 border-white" />
                                <span className="text-xs font-medium">Drop-off</span>
                            </div>
                        </button>
                    </div>
                </div>

                {/* Booking Panel */}
                <div className="book-panel bg-[#0e0e18] border-t lg:border-t-0 lg:border-l border-[#2d2d3f] overflow-y-auto">
                    <AnimatePresence mode="wait">
                        {/* Step 1: Location Selection */}
                        {step === 'location' && (
                            <motion.div
                                key="location"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="p-6 space-y-5"
                            >
                                <h2 className="text-2xl font-black">Book a Ride</h2>

                                {/* Pickup Location */}
                                <div className="relative">
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="w-3 h-3 rounded-full bg-[#6c5ce7]" />
                                        <span className="text-sm font-semibold text-[#8e8ea0]">Pickup</span>
                                    </div>
                                    <div className="relative">
                                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6c5ce7]" />
                                        <input
                                            type="text"
                                            placeholder="Enter pickup location"
                                            value={pickupSearch}
                                            onChange={e => { setPickupSearch(e.target.value); setShowPickupResults(true); }}
                                            onFocus={() => setShowPickupResults(true)}
                                            className="input-field pl-12"
                                        />
                                        {pickup && (
                                            <button
                                                onClick={() => { setPickup(null); setPickupSearch(''); }}
                                                className="absolute right-3 top-1/2 -translate-y-1/2"
                                            >
                                                <X className="w-4 h-4 text-[#8e8ea0] hover:text-white" />
                                            </button>
                                        )}
                                    </div>
                                    {showPickupResults && pickupSearch && (
                                        <div className="absolute z-20 w-full mt-1 bg-[#1e1e2e] border border-[#3d3d5c] rounded-xl shadow-xl max-h-48 overflow-y-auto">
                                            {filteredPickup.map((loc, idx) => (
                                                <button
                                                    key={idx}
                                                    onClick={() => selectLocation(loc, 'pickup')}
                                                    className="w-full text-left px-4 py-3 hover:bg-[#6c5ce7]/10 transition-colors flex items-center gap-3 border-b border-[#2d2d3f] last:border-0"
                                                >
                                                    <MapPin className="w-4 h-4 text-[#6c5ce7] shrink-0" />
                                                    <div>
                                                        <p className="text-sm font-medium">{loc.name}</p>
                                                        <p className="text-xs text-[#8e8ea0]">{loc.address}</p>
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Route Line */}
                                <div className="flex items-center pl-1.5">
                                    <div className="w-px h-8 bg-gradient-to-b from-[#6c5ce7] to-[#00cec9] ml-[5px]" />
                                </div>

                                {/* Dropoff Location */}
                                <div className="relative -mt-3">
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="w-3 h-3 rounded-full bg-[#00cec9]" />
                                        <span className="text-sm font-semibold text-[#8e8ea0]">Drop-off</span>
                                    </div>
                                    <div className="relative">
                                        <Navigation className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#00cec9]" />
                                        <input
                                            type="text"
                                            placeholder="Enter drop-off location"
                                            value={dropoffSearch}
                                            onChange={e => { setDropoffSearch(e.target.value); setShowDropoffResults(true); }}
                                            onFocus={() => setShowDropoffResults(true)}
                                            className="input-field pl-12"
                                        />
                                        {dropoff && (
                                            <button
                                                onClick={() => { setDropoff(null); setDropoffSearch(''); }}
                                                className="absolute right-3 top-1/2 -translate-y-1/2"
                                            >
                                                <X className="w-4 h-4 text-[#8e8ea0] hover:text-white" />
                                            </button>
                                        )}
                                    </div>
                                    {showDropoffResults && dropoffSearch && (
                                        <div className="absolute z-20 w-full mt-1 bg-[#1e1e2e] border border-[#3d3d5c] rounded-xl shadow-xl max-h-48 overflow-y-auto">
                                            {filteredDropoff.map((loc, idx) => (
                                                <button
                                                    key={idx}
                                                    onClick={() => selectLocation(loc, 'dropoff')}
                                                    className="w-full text-left px-4 py-3 hover:bg-[#00cec9]/10 transition-colors flex items-center gap-3 border-b border-[#2d2d3f] last:border-0"
                                                >
                                                    <MapPin className="w-4 h-4 text-[#00cec9] shrink-0" />
                                                    <div>
                                                        <p className="text-sm font-medium">{loc.name}</p>
                                                        <p className="text-xs text-[#8e8ea0]">{loc.address}</p>
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Ride Estimates */}
                                {pickup && dropoff && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="grid grid-cols-3 gap-3"
                                    >
                                        <div className="bg-[#1e1e2e] rounded-xl p-3 text-center">
                                            <Clock className="w-4 h-4 text-[#6c5ce7] mx-auto mb-1" />
                                            <p className="text-lg font-bold">{estimatedDuration}</p>
                                            <p className="text-xs text-[#8e8ea0]">mins</p>
                                        </div>
                                        <div className="bg-[#1e1e2e] rounded-xl p-3 text-center">
                                            <MapPin className="w-4 h-4 text-[#00cec9] mx-auto mb-1" />
                                            <p className="text-lg font-bold">{estimatedDistance}</p>
                                            <p className="text-xs text-[#8e8ea0]">km</p>
                                        </div>
                                        <div className="bg-[#1e1e2e] rounded-xl p-3 text-center">
                                            <CreditCard className="w-4 h-4 text-[#fdcb6e] mx-auto mb-1" />
                                            <p className="text-lg font-bold">₹{estimatedFare}</p>
                                            <p className="text-xs text-[#8e8ea0]">est.</p>
                                        </div>
                                    </motion.div>
                                )}

                                {/* Continue Button */}
                                {pickup && dropoff && (
                                    <button
                                        onClick={() => setStep('ride_select')}
                                        className="btn-primary w-full py-4 text-lg flex items-center justify-center gap-2"
                                    >
                                        Choose Ride Type <ArrowRight className="w-5 h-5" />
                                    </button>
                                )}
                            </motion.div>
                        )}

                        {/* Step 2: Ride Type Selection */}
                        {step === 'ride_select' && (
                            <motion.div
                                key="ride_select"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="p-6 space-y-5"
                            >
                                <div className="flex items-center justify-between">
                                    <h2 className="text-2xl font-black">Choose Ride</h2>
                                    <button onClick={() => setStep('location')} className="text-sm text-[#6c5ce7]">
                                        ← Back
                                    </button>
                                </div>

                                {/* Route Summary */}
                                <div className="bg-[#1e1e2e] rounded-xl p-4">
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="w-2.5 h-2.5 rounded-full bg-[#6c5ce7]" />
                                        <p className="text-sm truncate">{pickup?.name || pickup?.address}</p>
                                    </div>
                                    <div className="ml-[4px] border-l border-dashed border-[#3d3d5c] h-4" />
                                    <div className="flex items-center gap-3">
                                        <div className="w-2.5 h-2.5 rounded-full bg-[#00cec9]" />
                                        <p className="text-sm truncate">{dropoff?.name || dropoff?.address}</p>
                                    </div>
                                </div>

                                {/* Ride Options */}
                                <div className="space-y-3">
                                    {RIDE_OPTIONS.map((option) => {
                                        const isSelected = selectedRideType === option.type;
                                        const optionFare = Math.round(
                                            option.basePrice + (estimatedDistance * option.pricePerKm) + (estimatedDuration * option.pricePerMin)
                                        );

                                        return (
                                            <button
                                                key={option.type}
                                                onClick={() => setSelectedRideType(option.type)}
                                                className={`ride-option w-full text-left flex items-center gap-4 ${isSelected ? 'selected' : ''}`}
                                            >
                                                <div className="text-3xl">{option.icon}</div>
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2">
                                                        <h4 className="font-bold">{option.label}</h4>
                                                        <span className="text-xs text-[#8e8ea0] flex items-center gap-1">
                                                            <Users className="w-3 h-3" /> {option.maxPassengers}
                                                        </span>
                                                    </div>
                                                    <p className="text-xs text-[#8e8ea0]">{option.description}</p>
                                                    <p className="text-xs text-[#8e8ea0] mt-1">
                                                        <Clock className="w-3 h-3 inline mr-1" />
                                                        ~{option.estimatedArrival} min away
                                                    </p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-lg font-bold">₹{optionFare}</p>
                                                    {promoDiscount > 0 && (
                                                        <p className="text-xs text-[#00b894]">-{promoDiscount}% off</p>
                                                    )}
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>

                                {/* Promo Code */}
                                <div>
                                    {!showPromo ? (
                                        <button
                                            onClick={() => setShowPromo(true)}
                                            className="flex items-center gap-2 text-sm text-[#6c5ce7] hover:text-[#a29bfe] transition-colors"
                                        >
                                            <Tag className="w-4 h-4" />
                                            {promoCode ? `Promo: ${promoCode} (${promoDiscount}% off)` : 'Apply Promo Code'}
                                        </button>
                                    ) : (
                                        <div className="flex gap-2">
                                            <input
                                                type="text"
                                                placeholder="Enter promo code"
                                                value={promoInput}
                                                onChange={e => setPromoInput(e.target.value)}
                                                className="input-field flex-1"
                                            />
                                            <button onClick={handleApplyPromo} className="btn-primary px-4 py-2">Apply</button>
                                            <button onClick={() => setShowPromo(false)} className="p-2 text-[#8e8ea0]">
                                                <X className="w-5 h-5" />
                                            </button>
                                        </div>
                                    )}
                                </div>

                                {/* Payment Method Selector */}
                                <div className="relative">
                                    <p className="text-xs font-bold text-[#9494b8] uppercase tracking-wider mb-2">Payment Method</p>
                                    <button
                                        onClick={() => setShowPaymentPicker(!showPaymentPicker)}
                                        className="w-full bg-[#1e1e2e] rounded-xl p-4 flex items-center gap-3 border border-[#2d2d5a] hover:border-[#7c6cf0]/40 transition-all"
                                    >
                                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0 ${selectedPayment.type === 'upi' ? 'bg-[#7c6cf0]/15' :
                                            selectedPayment.type === 'card' ? 'bg-[#00d2c6]/15' :
                                                selectedPayment.type === 'wallet' ? 'bg-[#fdcb6e]/15' : 'bg-[#74b9ff]/15'
                                            }`}>
                                            {selectedPayment.icon}
                                        </div>
                                        <div className="flex-1 text-left">
                                            <p className="text-sm font-bold text-white">{selectedPayment.label}</p>
                                            <p className="text-xs text-[#9494b8]">{selectedPayment.detail}</p>
                                        </div>
                                        <ChevronDown className={`w-5 h-5 text-[#7c6cf0] transition-transform ${showPaymentPicker ? 'rotate-180' : ''}`} />
                                    </button>

                                    {/* Payment Dropdown */}
                                    <AnimatePresence>
                                        {showPaymentPicker && (
                                            <motion.div
                                                initial={{ opacity: 0, y: -10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                className="absolute z-30 w-full mt-2 bg-[#171736] border border-[#2d2d5a] rounded-xl shadow-2xl overflow-hidden"
                                            >
                                                <div className="p-2 border-b border-[#2d2d5a]/50">
                                                    <p className="text-[10px] font-bold text-[#6b6b8d] uppercase tracking-wider px-2">Saved Methods</p>
                                                </div>
                                                {DEFAULT_SAVED_PAYMENTS.map(method => {
                                                    const isActive = selectedPayment.id === method.id;
                                                    const typeBg =
                                                        method.type === 'upi' ? 'bg-[#7c6cf0]/15' :
                                                            method.type === 'card' ? 'bg-[#00d2c6]/15' :
                                                                method.type === 'wallet' ? 'bg-[#fdcb6e]/15' : 'bg-[#74b9ff]/15';
                                                    const typeColor =
                                                        method.type === 'upi' ? 'text-[#b3a8ff]' :
                                                            method.type === 'card' ? 'text-[#55efc4]' :
                                                                method.type === 'wallet' ? 'text-[#ffd866]' : 'text-[#74b9ff]';
                                                    return (
                                                        <button
                                                            key={method.id}
                                                            onClick={() => {
                                                                setSelectedPayment(method);
                                                                setShowPaymentPicker(false);
                                                            }}
                                                            className={`w-full flex items-center gap-3 px-4 py-3 transition-all ${isActive
                                                                ? 'bg-[#7c6cf0]/10 border-l-2 border-[#7c6cf0]'
                                                                : 'hover:bg-[#1a1a3a] border-l-2 border-transparent'
                                                                }`}
                                                        >
                                                            <div className={`w-9 h-9 rounded-lg ${typeBg} flex items-center justify-center text-base shrink-0`}>
                                                                {method.icon}
                                                            </div>
                                                            <div className="flex-1 text-left">
                                                                <p className="text-sm font-semibold text-white">{method.label}</p>
                                                                <p className="text-[11px] text-[#6b6b8d]">{method.detail}</p>
                                                            </div>
                                                            <div className="flex items-center gap-2">
                                                                <span className={`text-[9px] font-bold uppercase ${typeColor} ${typeBg} px-1.5 py-0.5 rounded`}>
                                                                    {method.type}
                                                                </span>
                                                                {isActive && <Check className="w-4 h-4 text-[#55efc4]" />}
                                                                {method.isDefault && !isActive && (
                                                                    <span className="text-[9px] font-bold text-[#ffd866] bg-[#fdcb6e]/10 px-1.5 py-0.5 rounded">DEFAULT</span>
                                                                )}
                                                            </div>
                                                        </button>
                                                    );
                                                })}

                                                {/* Cash Option */}
                                                <button
                                                    onClick={() => {
                                                        setSelectedPayment({ id: 'cash', type: 'cash', label: 'Cash', detail: 'Pay driver directly', icon: '💵', isDefault: false });
                                                        setShowPaymentPicker(false);
                                                    }}
                                                    className={`w-full flex items-center gap-3 px-4 py-3 border-t border-[#2d2d5a]/50 transition-all ${selectedPayment.id === 'cash'
                                                        ? 'bg-[#7c6cf0]/10 border-l-2 border-[#7c6cf0]'
                                                        : 'hover:bg-[#1a1a3a] border-l-2 border-transparent'
                                                        }`}
                                                >
                                                    <div className="w-9 h-9 rounded-lg bg-[#00d2c6]/15 flex items-center justify-center text-base shrink-0">
                                                        💵
                                                    </div>
                                                    <div className="flex-1 text-left">
                                                        <p className="text-sm font-semibold text-white">Cash</p>
                                                        <p className="text-[11px] text-[#6b6b8d]">Pay driver directly</p>
                                                    </div>
                                                    {selectedPayment.id === 'cash' && <Check className="w-4 h-4 text-[#55efc4]" />}
                                                </button>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Book Button */}
                                <button
                                    onClick={handleBookRide}
                                    className="btn-accent w-full py-4 text-lg flex items-center justify-center gap-2"
                                >
                                    Confirm Ride · ₹{estimatedFare} <ArrowRight className="w-5 h-5" />
                                </button>
                            </motion.div>
                        )}

                        {/* Step 3: Searching for Driver */}
                        {step === 'searching' && (
                            <motion.div
                                key="searching"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="p-6 flex flex-col items-center justify-center min-h-[400px] space-y-6"
                            >
                                <div className="relative">
                                    <div className="w-24 h-24 rounded-full bg-[#6c5ce7]/10 flex items-center justify-center">
                                        <Car className="w-12 h-12 text-[#6c5ce7]" />
                                    </div>
                                    <div className="absolute inset-0 rounded-full border-2 border-[#6c5ce7]/30 animate-ping" />
                                </div>

                                <div className="text-center">
                                    <h2 className="text-2xl font-black mb-2">Finding your driver</h2>
                                    <p className="text-[#8e8ea0]">Matching you with the best available driver...</p>
                                </div>

                                <div className="flex gap-2">
                                    {[0, 1, 2].map(i => (
                                        <div
                                            key={i}
                                            className="w-3 h-3 rounded-full bg-[#6c5ce7]"
                                            style={{ animation: `pulse 1.5s ease-in-out ${i * 0.3}s infinite` }}
                                        />
                                    ))}
                                </div>

                                <button
                                    onClick={() => { cancelRide('Cancelled while searching'); setStep('location'); }}
                                    className="btn-secondary text-sm"
                                >
                                    Cancel Search
                                </button>
                            </motion.div>
                        )}

                        {/* Step 4: Active Ride */}
                        {step === 'ride_active' && currentRide && (
                            <motion.div
                                key="ride_active"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="p-6 space-y-5"
                            >
                                {/* Status Banner */}
                                <div className={`rounded-xl p-4 ${currentRide.status === 'accepted' ? 'bg-[#6c5ce7]/15 border border-[#6c5ce7]/30' :
                                    currentRide.status === 'arriving' ? 'bg-[#fdcb6e]/15 border border-[#fdcb6e]/30' :
                                        'bg-[#00b894]/15 border border-[#00b894]/30'
                                    }`}>
                                    <div className="flex items-center gap-3">
                                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${currentRide.status === 'accepted' ? 'bg-[#6c5ce7]/20' :
                                            currentRide.status === 'arriving' ? 'bg-[#fdcb6e]/20' :
                                                'bg-[#00b894]/20'
                                            }`}>
                                            {currentRide.status === 'in_progress' ? (
                                                <Navigation className="w-5 h-5 text-[#00b894]" />
                                            ) : (
                                                <Car className="w-5 h-5 text-[#6c5ce7]" />
                                            )}
                                        </div>
                                        <div>
                                            <p className="font-bold capitalize">
                                                {currentRide.status === 'accepted' && 'Driver is on the way'}
                                                {currentRide.status === 'arriving' && 'Driver is arriving'}
                                                {currentRide.status === 'in_progress' && 'Ride in progress'}
                                            </p>
                                            <p className="text-xs text-[#8e8ea0]">
                                                ETA: {currentRide.estimatedArrival || currentRide.duration} mins
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Driver Info */}
                                <div className="card flex items-center gap-4">
                                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#6c5ce7] to-[#a29bfe] flex items-center justify-center text-white font-bold text-xl">
                                        R
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-bold text-lg">Rajesh Kumar</h3>
                                        <p className="text-sm text-[#8e8ea0] flex items-center gap-1">
                                            <Star className="w-3 h-3 text-[#fdcb6e]" /> 4.9 · 523 rides
                                        </p>
                                        <p className="text-xs text-[#8e8ea0]">White Swift Dzire · TS 09 AB 1234</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <button className="w-10 h-10 rounded-xl bg-[#6c5ce7]/15 flex items-center justify-center">
                                            <Phone className="w-5 h-5 text-[#6c5ce7]" />
                                        </button>
                                        <button className="w-10 h-10 rounded-xl bg-[#00cec9]/15 flex items-center justify-center">
                                            <MessageSquare className="w-5 h-5 text-[#00cec9]" />
                                        </button>
                                    </div>
                                </div>

                                {/* Route */}
                                <div className="bg-[#1e1e2e] rounded-xl p-4 space-y-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-2.5 h-2.5 rounded-full bg-[#6c5ce7]" />
                                        <p className="text-sm truncate">{currentRide.pickup.name || currentRide.pickup.address}</p>
                                    </div>
                                    <div className="ml-[4px] border-l border-dashed border-[#3d3d5c] h-4" />
                                    <div className="flex items-center gap-3">
                                        <div className="w-2.5 h-2.5 rounded-full bg-[#00cec9]" />
                                        <p className="text-sm truncate">{currentRide.dropoff.name || currentRide.dropoff.address}</p>
                                    </div>
                                </div>

                                {/* Ride Details */}
                                <div className="grid grid-cols-3 gap-3">
                                    <div className="bg-[#1e1e2e] rounded-xl p-3 text-center">
                                        <p className="text-xs text-[#8e8ea0]">Distance</p>
                                        <p className="font-bold">{currentRide.distance} km</p>
                                    </div>
                                    <div className="bg-[#1e1e2e] rounded-xl p-3 text-center">
                                        <p className="text-xs text-[#8e8ea0]">Duration</p>
                                        <p className="font-bold">{currentRide.duration} min</p>
                                    </div>
                                    <div className="bg-[#1e1e2e] rounded-xl p-3 text-center">
                                        <p className="text-xs text-[#8e8ea0]">Fare</p>
                                        <p className="font-bold">₹{currentRide.fare}</p>
                                    </div>
                                </div>

                                {/* Safety & Actions */}
                                <div className="flex gap-3">
                                    <button className="flex-1 py-3 rounded-xl bg-[#e17055]/15 border border-[#e17055]/30 text-[#e17055] font-semibold text-sm flex items-center justify-center gap-2">
                                        <Shield className="w-4 h-4" /> SOS
                                    </button>
                                    <button className="flex-1 py-3 rounded-xl bg-[#6c5ce7]/15 border border-[#6c5ce7]/30 text-[#a29bfe] font-semibold text-sm flex items-center justify-center gap-2">
                                        <Share2 className="w-4 h-4" /> Share Trip
                                    </button>
                                </div>

                                {/* Action Buttons */}
                                {currentRide.status === 'arriving' && (
                                    <button onClick={startRide} className="btn-accent w-full py-4">
                                        Start Ride
                                    </button>
                                )}

                                {currentRide.status === 'in_progress' && (
                                    <button onClick={handleCompleteRide} className="btn-primary w-full py-4">
                                        Complete Ride
                                    </button>
                                )}

                                {currentRide.status !== 'in_progress' && (
                                    <button
                                        onClick={() => { cancelRide(); setStep('location'); }}
                                        className="w-full py-3 rounded-xl border border-[#e17055]/30 text-[#e17055] font-semibold text-sm hover:bg-[#e17055]/10 transition-all"
                                    >
                                        Cancel Ride
                                    </button>
                                )}
                            </motion.div>
                        )}

                        {/* Step 5: Rating */}
                        {step === 'rating' && (
                            <motion.div
                                key="rating"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="p-6 space-y-6"
                            >
                                <div className="text-center">
                                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#00b894] to-[#55efc4] flex items-center justify-center mx-auto mb-4">
                                        <CheckCircle className="w-10 h-10 text-white" />
                                    </div>
                                    <h2 className="text-2xl font-black mb-1">Ride Completed!</h2>
                                    <p className="text-[#8e8ea0]">You arrived safely at your destination</p>
                                </div>

                                {/* Fare Summary */}
                                <div className="card">
                                    <div className="flex justify-between items-center mb-3">
                                        <span className="text-[#8e8ea0]">Trip Fare</span>
                                        <span className="font-bold text-xl">₹{currentRide?.fare}</span>
                                    </div>
                                    <div className="flex justify-between items-center mb-3">
                                        <span className="text-[#8e8ea0]">Distance</span>
                                        <span>{currentRide?.distance} km</span>
                                    </div>
                                    <div className="flex justify-between items-center mb-3">
                                        <span className="text-[#8e8ea0]">Duration</span>
                                        <span>{currentRide?.duration} min</span>
                                    </div>
                                    {currentRide?.discount && (
                                        <div className="flex justify-between items-center text-[#00b894]">
                                            <span>Discount</span>
                                            <span>-{currentRide.discount}%</span>
                                        </div>
                                    )}
                                    <div className="border-t border-[#2d2d3f] mt-3 pt-3 flex justify-between items-center">
                                        <span className="font-bold">Total Paid</span>
                                        <span className="font-black text-xl gradient-text">₹{currentRide?.fare}</span>
                                    </div>
                                </div>

                                {/* Rating */}
                                <div className="text-center">
                                    <p className="text-[#8e8ea0] mb-3">Rate your driver</p>
                                    <div className="flex justify-center gap-2 mb-4">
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
                                    <textarea
                                        placeholder="Leave a review (optional)"
                                        value={review}
                                        onChange={e => setReview(e.target.value)}
                                        className="input-field h-24 resize-none"
                                    />
                                </div>

                                <button onClick={handleRateRide} className="btn-primary w-full py-4">
                                    Submit Rating
                                </button>

                                <button
                                    onClick={() => { setStep('location'); setPickup(null); setDropoff(null); setPickupSearch(''); setDropoffSearch(''); }}
                                    className="w-full text-center text-sm text-[#8e8ea0] hover:text-white transition-colors"
                                >
                                    Skip Rating
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </>
    );
}
