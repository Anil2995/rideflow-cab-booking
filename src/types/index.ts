export type UserRole = 'rider' | 'driver';

export interface User {
  id: string;
  clerkId?: string;
  email: string;
  name: string;
  phone: string;
  role: UserRole;
  avatar?: string;
  rating: number;
  totalRides: number;
  createdAt: string;
  isOnline?: boolean;
  currentLocation?: LatLng;
  vehicleInfo?: VehicleInfo;
}

export interface VehicleInfo {
  make: string;
  model: string;
  year: number;
  color: string;
  licensePlate: string;
  type: RideType;
}

export type RideType = 'economy' | 'comfort' | 'premium' | 'xl';

export type RideStatus =
  | 'requested'
  | 'accepted'
  | 'arriving'
  | 'in_progress'
  | 'completed'
  | 'cancelled';

export interface LatLng {
  lat: number;
  lng: number;
}

export interface LocationInfo {
  coordinates: LatLng;
  address: string;
  name?: string;
}

export interface RideStop {
  id: string;
  location: LocationInfo;
  order: number;
  arrived?: boolean;
}

export interface Ride {
  id: string;
  riderId: string;
  driverId?: string;
  pickup: LocationInfo;
  dropoff: LocationInfo;
  stops?: RideStop[];
  rideType: RideType;
  status: RideStatus;
  fare: number;
  estimatedFare?: number;
  distance: number;         // in km
  duration: number;         // in minutes
  estimatedArrival?: number; // in minutes
  promoCode?: string;
  discount?: number;
  createdAt: string;
  startedAt?: string;
  completedAt?: string;
  cancelledAt?: string;
  cancelReason?: string;
  paymentMethod?: string;
  paymentStatus?: 'pending' | 'completed' | 'failed' | 'refunded';
  riderRating?: number;
  driverRating?: number;
  riderReview?: string;
  driverReview?: string;
}

export interface Payment {
  id: string;
  rideId: string;
  riderId: string;
  driverId: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  method: string;
  stripePaymentId?: string;
  createdAt: string;
}

export interface Review {
  id: string;
  rideId: string;
  reviewerId: string;
  revieweeId: string;
  rating: number;
  comment?: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'ride_update' | 'payment' | 'promo' | 'system';
  read: boolean;
  createdAt: string;
}

export interface PromoCode {
  id: string;
  code: string;
  discount: number;        // percentage off
  maxDiscount: number;     // max discount amount
  validUntil: string;
  usageLimit: number;
  usedCount: number;
  active: boolean;
}

// Ride type options with pricing
export interface RideOption {
  type: RideType;
  label: string;
  description: string;
  icon: string;
  basePrice: number;
  pricePerKm: number;
  pricePerMin: number;
  maxPassengers: number;
  estimatedArrival: number; // minutes
}

// Payment method types
export type PaymentMethodType = 'upi' | 'card' | 'wallet' | 'netbanking' | 'cash';

export interface SavedPaymentMethod {
  id: string;
  type: PaymentMethodType;
  label: string;
  detail: string;
  icon: string;
  isDefault: boolean;
  lastUsed?: string;
}

export interface PaymentOption {
  id: string;
  type: PaymentMethodType;
  label: string;
  description: string;
  icon: string;
  popular?: boolean;
}

export const PAYMENT_OPTIONS: PaymentOption[] = [
  // UPI
  { id: 'gpay', type: 'upi', label: 'Google Pay', description: 'Pay using Google Pay UPI', icon: '💳', popular: true },
  { id: 'phonepe', type: 'upi', label: 'PhonePe', description: 'Pay using PhonePe UPI', icon: '📱', popular: true },
  { id: 'paytm_upi', type: 'upi', label: 'Paytm UPI', description: 'Pay using Paytm UPI', icon: '💰' },
  { id: 'upi_id', type: 'upi', label: 'Other UPI', description: 'Enter any UPI ID', icon: '🔗' },
  // Cards
  { id: 'visa', type: 'card', label: 'Visa Card', description: 'Credit or Debit card', icon: '💳', popular: true },
  { id: 'mastercard', type: 'card', label: 'Mastercard', description: 'Credit or Debit card', icon: '💳' },
  { id: 'rupay', type: 'card', label: 'RuPay Card', description: 'RuPay Debit card', icon: '🏦' },
  // Wallets
  { id: 'paytm_wallet', type: 'wallet', label: 'Paytm Wallet', description: 'Pay from Paytm balance', icon: '👛' },
  { id: 'amazon_pay', type: 'wallet', label: 'Amazon Pay', description: 'Pay from Amazon balance', icon: '🛒' },
  { id: 'mobikwik', type: 'wallet', label: 'Mobikwik', description: 'Pay from Mobikwik wallet', icon: '📲' },
  // Net Banking
  { id: 'hdfc', type: 'netbanking', label: 'HDFC Bank', description: 'Net Banking', icon: '🏛️' },
  { id: 'sbi', type: 'netbanking', label: 'SBI', description: 'Net Banking', icon: '🏛️' },
  { id: 'icici', type: 'netbanking', label: 'ICICI Bank', description: 'Net Banking', icon: '🏛️' },
  { id: 'axis', type: 'netbanking', label: 'Axis Bank', description: 'Net Banking', icon: '🏛️' },
  // Cash
  { id: 'cash', type: 'cash', label: 'Cash', description: 'Pay in cash to driver', icon: '💵' },
];

export const DEFAULT_SAVED_PAYMENTS: SavedPaymentMethod[] = [
  { id: 'sp-1', type: 'upi', label: 'Google Pay', detail: 'anil@okicici', icon: '💳', isDefault: true, lastUsed: '2026-02-24' },
  { id: 'sp-2', type: 'card', label: 'Visa Card', detail: '•••• •••• •••• 4242', icon: '💳', isDefault: false, lastUsed: '2026-02-20' },
  { id: 'sp-3', type: 'wallet', label: 'Paytm Wallet', detail: '₹2,450 balance', icon: '👛', isDefault: false },
  { id: 'sp-4', type: 'upi', label: 'PhonePe', detail: 'anil@ybl', icon: '📱', isDefault: false, lastUsed: '2026-02-15' },
  { id: 'sp-5', type: 'card', label: 'HDFC Debit', detail: '•••• •••• •••• 8156', icon: '🏦', isDefault: false },
];

export const RIDE_OPTIONS: RideOption[] = [
  {
    type: 'economy',
    label: 'Economy',
    description: 'Affordable rides for everyday',
    icon: '🚗',
    basePrice: 50,
    pricePerKm: 12,
    pricePerMin: 2,
    maxPassengers: 4,
    estimatedArrival: 5,
  },
  {
    type: 'comfort',
    label: 'Comfort',
    description: 'Newer cars with extra space',
    icon: '🚙',
    basePrice: 80,
    pricePerKm: 18,
    pricePerMin: 3,
    maxPassengers: 4,
    estimatedArrival: 7,
  },
  {
    type: 'premium',
    label: 'Premium',
    description: 'Luxury cars for a premium ride',
    icon: '🏎️',
    basePrice: 120,
    pricePerKm: 25,
    pricePerMin: 5,
    maxPassengers: 4,
    estimatedArrival: 10,
  },
  {
    type: 'xl',
    label: 'XL',
    description: 'Room for everyone with extra seats',
    icon: '🚐',
    basePrice: 100,
    pricePerKm: 20,
    pricePerMin: 4,
    maxPassengers: 6,
    estimatedArrival: 8,
  },
];
