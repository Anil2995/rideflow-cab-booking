import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { User, Ride, RideType, RideStatus, LatLng, LocationInfo, Notification, Payment } from '@/types';

// Mock data generators
const generateId = () => Math.random().toString(36).substring(2, 15);

// App store
interface AppState {
    // User state
    currentUser: User | null;
    setCurrentUser: (user: User | null) => void;
    updateUserRole: (role: 'rider' | 'driver') => void;

    // Location 
    currentLocation: LatLng;
    setCurrentLocation: (loc: LatLng) => void;

    // Ride state
    currentRide: Ride | null;
    rideHistory: Ride[];
    pendingRides: Ride[]; // for driver to see
    setCurrentRide: (ride: Ride | null) => void;
    addRideToHistory: (ride: Ride) => void;

    // Booking state
    pickup: LocationInfo | null;
    dropoff: LocationInfo | null;
    selectedRideType: RideType;
    estimatedFare: number;
    estimatedDistance: number;
    estimatedDuration: number;
    setPickup: (loc: LocationInfo | null) => void;
    setDropoff: (loc: LocationInfo | null) => void;
    setSelectedRideType: (type: RideType) => void;
    setEstimates: (fare: number, distance: number, duration: number) => void;

    // Actions
    requestRide: () => void;
    acceptRide: (rideId: string) => void;
    startRide: () => void;
    completeRide: () => void;
    cancelRide: (reason?: string) => void;
    rateRide: (rating: number, review?: string) => void;

    // Notifications
    notifications: Notification[];
    addNotification: (n: Omit<Notification, 'id' | 'createdAt' | 'read'>) => void;
    markNotificationRead: (id: string) => void;

    // Payments
    payments: Payment[];

    // Promo
    promoCode: string;
    promoDiscount: number;
    applyPromo: (code: string) => boolean;

    // Driver specific
    isDriverOnline: boolean;
    toggleDriverOnline: () => void;
    driverEarnings: number;

    // UI State
    showSOS: boolean;
    setShowSOS: (show: boolean) => void;

    // Initialize with mock data
    initializeMockData: () => void;
}

// Default location: Hyderabad, India
const DEFAULT_LOCATION: LatLng = { lat: 17.385, lng: 78.4867 };

// Some mock locations around Hyderabad
const MOCK_LOCATIONS = {
    hitech_city: { lat: 17.4435, lng: 78.3772, name: 'HITEC City', address: 'HITEC City, Hyderabad, Telangana' },
    gachibowli: { lat: 17.4401, lng: 78.3489, name: 'Gachibowli', address: 'Gachibowli, Hyderabad, Telangana' },
    banjara_hills: { lat: 17.4156, lng: 78.4347, name: 'Banjara Hills', address: 'Banjara Hills, Hyderabad, Telangana' },
    secunderabad: { lat: 17.4399, lng: 78.4983, name: 'Secunderabad', address: 'Secunderabad, Hyderabad, Telangana' },
    charminar: { lat: 17.3616, lng: 78.4747, name: 'Charminar', address: 'Charminar, Hyderabad, Telangana' },
    jubilee_hills: { lat: 17.4325, lng: 78.4073, name: 'Jubilee Hills', address: 'Jubilee Hills, Hyderabad, Telangana' },
    madhapur: { lat: 17.4483, lng: 78.3915, name: 'Madhapur', address: 'Madhapur, Hyderabad, Telangana' },
    ameerpet: { lat: 17.4375, lng: 78.4483, name: 'Ameerpet', address: 'Ameerpet, Hyderabad, Telangana' },
};

export const useAppStore = create<AppState>()(persist((set, get) => ({
    // User
    currentUser: null,
    setCurrentUser: (user) => set({ currentUser: user }),
    updateUserRole: (role) => set((state) => ({
        currentUser: state.currentUser ? { ...state.currentUser, role } : null,
    })),

    // Location
    currentLocation: DEFAULT_LOCATION,
    setCurrentLocation: (loc) => set({ currentLocation: loc }),

    // Rides
    currentRide: null,
    rideHistory: [],
    pendingRides: [],
    setCurrentRide: (ride) => set({ currentRide: ride }),
    addRideToHistory: (ride) => set((state) => ({
        rideHistory: [ride, ...state.rideHistory],
    })),

    // Booking
    pickup: null,
    dropoff: null,
    selectedRideType: 'economy',
    estimatedFare: 0,
    estimatedDistance: 0,
    estimatedDuration: 0,
    setPickup: (loc) => set({ pickup: loc }),
    setDropoff: (loc) => set({ dropoff: loc }),
    setSelectedRideType: (type) => set({ selectedRideType: type }),
    setEstimates: (fare, distance, duration) => set({
        estimatedFare: fare,
        estimatedDistance: distance,
        estimatedDuration: duration
    }),

    // Actions
    requestRide: () => {
        const state = get();
        if (!state.pickup || !state.dropoff || !state.currentUser) return;

        const newRide: Ride = {
            id: generateId(),
            riderId: state.currentUser.id,
            pickup: state.pickup,
            dropoff: state.dropoff,
            rideType: state.selectedRideType,
            status: 'requested',
            fare: state.estimatedFare,
            estimatedFare: state.estimatedFare,
            distance: state.estimatedDistance,
            duration: state.estimatedDuration,
            promoCode: state.promoCode || undefined,
            discount: state.promoDiscount || undefined,
            createdAt: new Date().toISOString(),
            paymentStatus: 'pending',
        };

        set({ currentRide: newRide });

        // Simulate driver acceptance after 3 seconds
        setTimeout(() => {
            const currentState = get();
            if (currentState.currentRide?.id === newRide.id && currentState.currentRide.status === 'requested') {
                set({
                    currentRide: {
                        ...newRide,
                        status: 'accepted',
                        driverId: 'driver-mock-1',
                        estimatedArrival: 5,
                    }
                });
                get().addNotification({
                    userId: state.currentUser!.id,
                    title: 'Driver Found!',
                    message: 'Rajesh is on the way in a White Swift Dzire',
                    type: 'ride_update',
                });

                // Simulate arriving after more time
                setTimeout(() => {
                    const s = get();
                    if (s.currentRide?.id === newRide.id && s.currentRide.status === 'accepted') {
                        set({ currentRide: { ...s.currentRide, status: 'arriving' } });
                        get().addNotification({
                            userId: state.currentUser!.id,
                            title: 'Driver Arriving',
                            message: 'Your driver is arriving at the pickup point',
                            type: 'ride_update',
                        });
                    }
                }, 5000);
            }
        }, 3000);
    },

    acceptRide: (rideId) => {
        const state = get();
        const ride = state.pendingRides.find(r => r.id === rideId);
        if (ride && state.currentUser) {
            const acceptedRide = {
                ...ride,
                status: 'accepted' as RideStatus,
                driverId: state.currentUser.id,
                estimatedArrival: 5,
            };
            set({
                currentRide: acceptedRide,
                pendingRides: state.pendingRides.filter(r => r.id !== rideId),
            });
        }
    },

    startRide: () => {
        const state = get();
        if (state.currentRide) {
            set({
                currentRide: {
                    ...state.currentRide,
                    status: 'in_progress',
                    startedAt: new Date().toISOString(),
                }
            });
        }
    },

    completeRide: () => {
        const state = get();
        if (state.currentRide) {
            const completedRide: Ride = {
                ...state.currentRide,
                status: 'completed',
                completedAt: new Date().toISOString(),
                paymentStatus: 'completed',
            };
            set({
                currentRide: completedRide,
            });
            get().addRideToHistory(completedRide);

            // Add payment record
            const payment: Payment = {
                id: generateId(),
                rideId: completedRide.id,
                riderId: completedRide.riderId,
                driverId: completedRide.driverId || '',
                amount: completedRide.fare,
                currency: 'INR',
                status: 'completed',
                method: 'card',
                createdAt: new Date().toISOString(),
            };
            set((s) => ({
                payments: [...s.payments, payment],
                driverEarnings: s.driverEarnings + (completedRide.fare * 0.8),
            }));

            get().addNotification({
                userId: state.currentUser?.id || '',
                title: 'Ride Completed!',
                message: `Your ride has been completed. Fare: ₹${completedRide.fare}`,
                type: 'ride_update',
            });
        }
    },

    cancelRide: (reason) => {
        const state = get();
        if (state.currentRide) {
            const cancelledRide: Ride = {
                ...state.currentRide,
                status: 'cancelled',
                cancelledAt: new Date().toISOString(),
                cancelReason: reason || 'Cancelled by user',
            };
            set({ currentRide: null });
            get().addRideToHistory(cancelledRide);
            get().addNotification({
                userId: state.currentUser?.id || '',
                title: 'Ride Cancelled',
                message: reason || 'Your ride has been cancelled',
                type: 'ride_update',
            });
        }
    },

    rateRide: (rating, review) => {
        const state = get();
        if (state.currentRide) {
            const ratedRide = {
                ...state.currentRide,
                riderRating: state.currentUser?.role === 'rider' ? undefined : rating,
                driverRating: state.currentUser?.role === 'rider' ? rating : undefined,
                riderReview: state.currentUser?.role === 'rider' ? undefined : review,
                driverReview: state.currentUser?.role === 'rider' ? review : undefined,
            };
            // Update in history
            set((s) => ({
                rideHistory: s.rideHistory.map(r => r.id === ratedRide.id ? ratedRide : r),
                currentRide: null,
            }));
        }
    },

    // Notifications
    notifications: [],
    addNotification: (n) => set((state) => ({
        notifications: [{
            ...n,
            id: generateId(),
            read: false,
            createdAt: new Date().toISOString(),
        }, ...state.notifications],
    })),
    markNotificationRead: (id) => set((state) => ({
        notifications: state.notifications.map(n =>
            n.id === id ? { ...n, read: true } : n
        ),
    })),

    // Payments
    payments: [],

    // Promo
    promoCode: '',
    promoDiscount: 0,
    applyPromo: (code) => {
        const validPromos: Record<string, number> = {
            'FIRST50': 50,
            'RIDE20': 20,
            'WELCOME': 30,
            'NEWYEAR': 25,
        };

        const discount = validPromos[code.toUpperCase()];
        if (discount) {
            set({ promoCode: code.toUpperCase(), promoDiscount: discount });
            get().addNotification({
                userId: get().currentUser?.id || '',
                title: 'Promo Applied! 🎉',
                message: `${discount}% discount applied on your next ride`,
                type: 'promo',
            });
            return true;
        }
        return false;
    },

    // Driver
    isDriverOnline: false,
    toggleDriverOnline: () => set((state) => {
        const newStatus = !state.isDriverOnline;
        if (newStatus) {
            // Generate mock pending rides when driver comes online
            const mockPendingRides: Ride[] = [
                {
                    id: generateId(),
                    riderId: 'rider-1',
                    pickup: { coordinates: MOCK_LOCATIONS.hitech_city, address: MOCK_LOCATIONS.hitech_city.address, name: MOCK_LOCATIONS.hitech_city.name },
                    dropoff: { coordinates: MOCK_LOCATIONS.gachibowli, address: MOCK_LOCATIONS.gachibowli.address, name: MOCK_LOCATIONS.gachibowli.name },
                    rideType: 'economy',
                    status: 'requested',
                    fare: 180,
                    estimatedFare: 180,
                    distance: 8.5,
                    duration: 22,
                    createdAt: new Date().toISOString(),
                    paymentStatus: 'pending',
                },
                {
                    id: generateId(),
                    riderId: 'rider-2',
                    pickup: { coordinates: MOCK_LOCATIONS.banjara_hills, address: MOCK_LOCATIONS.banjara_hills.address, name: MOCK_LOCATIONS.banjara_hills.name },
                    dropoff: { coordinates: MOCK_LOCATIONS.secunderabad, address: MOCK_LOCATIONS.secunderabad.address, name: MOCK_LOCATIONS.secunderabad.name },
                    rideType: 'comfort',
                    status: 'requested',
                    fare: 350,
                    estimatedFare: 350,
                    distance: 14.2,
                    duration: 35,
                    createdAt: new Date(Date.now() - 60000).toISOString(),
                    paymentStatus: 'pending',
                },
                {
                    id: generateId(),
                    riderId: 'rider-3',
                    pickup: { coordinates: MOCK_LOCATIONS.madhapur, address: MOCK_LOCATIONS.madhapur.address, name: MOCK_LOCATIONS.madhapur.name },
                    dropoff: { coordinates: MOCK_LOCATIONS.charminar, address: MOCK_LOCATIONS.charminar.address, name: MOCK_LOCATIONS.charminar.name },
                    rideType: 'premium',
                    status: 'requested',
                    fare: 620,
                    estimatedFare: 620,
                    distance: 18.7,
                    duration: 45,
                    createdAt: new Date(Date.now() - 120000).toISOString(),
                    paymentStatus: 'pending',
                },
            ];
            return { isDriverOnline: true, pendingRides: mockPendingRides };
        }
        return { isDriverOnline: false, pendingRides: [] };
    }),
    driverEarnings: 0,

    // UI
    showSOS: false,
    setShowSOS: (show) => set({ showSOS: show }),

    // Mock data init
    initializeMockData: () => {
        const mockHistory: Ride[] = [
            {
                id: 'hist-1',
                riderId: 'user-1',
                driverId: 'driver-1',
                pickup: { coordinates: MOCK_LOCATIONS.hitech_city, address: MOCK_LOCATIONS.hitech_city.address, name: MOCK_LOCATIONS.hitech_city.name },
                dropoff: { coordinates: MOCK_LOCATIONS.gachibowli, address: MOCK_LOCATIONS.gachibowli.address, name: MOCK_LOCATIONS.gachibowli.name },
                rideType: 'economy',
                status: 'completed',
                fare: 185,
                distance: 8.5,
                duration: 22,
                createdAt: new Date(Date.now() - 86400000).toISOString(),
                completedAt: new Date(Date.now() - 84000000).toISOString(),
                paymentStatus: 'completed',
                driverRating: 5,
                driverReview: 'Excellent ride, very smooth!',
            },
            {
                id: 'hist-2',
                riderId: 'user-1',
                driverId: 'driver-2',
                pickup: { coordinates: MOCK_LOCATIONS.banjara_hills, address: MOCK_LOCATIONS.banjara_hills.address, name: MOCK_LOCATIONS.banjara_hills.name },
                dropoff: { coordinates: MOCK_LOCATIONS.jubilee_hills, address: MOCK_LOCATIONS.jubilee_hills.address, name: MOCK_LOCATIONS.jubilee_hills.name },
                rideType: 'comfort',
                status: 'completed',
                fare: 120,
                distance: 4.2,
                duration: 12,
                createdAt: new Date(Date.now() - 172800000).toISOString(),
                completedAt: new Date(Date.now() - 171000000).toISOString(),
                paymentStatus: 'completed',
                driverRating: 4,
            },
            {
                id: 'hist-3',
                riderId: 'user-1',
                driverId: 'driver-3',
                pickup: { coordinates: MOCK_LOCATIONS.secunderabad, address: MOCK_LOCATIONS.secunderabad.address, name: MOCK_LOCATIONS.secunderabad.name },
                dropoff: { coordinates: MOCK_LOCATIONS.charminar, address: MOCK_LOCATIONS.charminar.address, name: MOCK_LOCATIONS.charminar.name },
                rideType: 'premium',
                status: 'completed',
                fare: 450,
                distance: 15.3,
                duration: 38,
                createdAt: new Date(Date.now() - 259200000).toISOString(),
                completedAt: new Date(Date.now() - 256000000).toISOString(),
                paymentStatus: 'completed',
                driverRating: 5,
                driverReview: 'Great driver, car was spotless',
            },
            {
                id: 'hist-4',
                riderId: 'user-1',
                driverId: 'driver-1',
                pickup: { coordinates: MOCK_LOCATIONS.ameerpet, address: MOCK_LOCATIONS.ameerpet.address, name: MOCK_LOCATIONS.ameerpet.name },
                dropoff: { coordinates: MOCK_LOCATIONS.madhapur, address: MOCK_LOCATIONS.madhapur.address, name: MOCK_LOCATIONS.madhapur.name },
                rideType: 'xl',
                status: 'cancelled',
                fare: 280,
                distance: 10.1,
                duration: 28,
                createdAt: new Date(Date.now() - 345600000).toISOString(),
                cancelledAt: new Date(Date.now() - 345500000).toISOString(),
                cancelReason: 'Driver was too far',
                paymentStatus: 'refunded',
            },
        ];

        const mockPayments: Payment[] = [
            {
                id: 'pay-1',
                rideId: 'hist-1',
                riderId: 'user-1',
                driverId: 'driver-1',
                amount: 185,
                currency: 'INR',
                status: 'completed',
                method: 'card',
                createdAt: new Date(Date.now() - 84000000).toISOString(),
            },
            {
                id: 'pay-2',
                rideId: 'hist-2',
                riderId: 'user-1',
                driverId: 'driver-2',
                amount: 120,
                currency: 'INR',
                status: 'completed',
                method: 'upi',
                createdAt: new Date(Date.now() - 171000000).toISOString(),
            },
            {
                id: 'pay-3',
                rideId: 'hist-3',
                riderId: 'user-1',
                driverId: 'driver-3',
                amount: 450,
                currency: 'INR',
                status: 'completed',
                method: 'card',
                createdAt: new Date(Date.now() - 256000000).toISOString(),
            },
        ];

        set({
            rideHistory: mockHistory,
            payments: mockPayments,
            driverEarnings: 1850,
        });
    },
}), {
    name: 'rideflow-storage',
    storage: createJSONStorage(() => sessionStorage),
    partialize: (state) => ({
        currentUser: state.currentUser,
        rideHistory: state.rideHistory,
        notifications: state.notifications,
        payments: state.payments,
        isDriverOnline: state.isDriverOnline,
        driverEarnings: state.driverEarnings,
        currentLocation: state.currentLocation,
    }),
}));
