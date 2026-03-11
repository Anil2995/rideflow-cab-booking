# 🚗 RideFlow — Smart Cab Booking App

A premium, full-featured **Uber-clone cab booking application** built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS 4**. Features real-time maps, multi-step ride booking, driver dashboards, payment management, coupon system, scheduled rides, and a stunning dark glassmorphism UI.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwind-css)

---

## 🌐 Live Demo

🔗 **Deployed App:** [https://rideflow-cab-booking.vercel.app](https://rideflow-cab-booking-2yn796r8r-siddem-anil-kumars-projects.vercel.app)

🔗 **GitHub Repo:** [https://github.com/Anil2995/rideflow-cab-booking](https://github.com/Anil2995/rideflow-cab-booking)

---

## 🔐 Demo Credentials

Use these credentials to test the app instantly:

| Role   | Email                  | Password    |
|--------|------------------------|-------------|
| Rider  | `rider@rideflow.com`   | `rider123`  |
| Driver | `driver@rideflow.com`  | `driver123` |

> **⚡ Quick Access:** On the login page, click **"Login as Rider"** or **"Login as Driver"** buttons at the bottom to instantly log in without typing credentials.

---

## 🎟️ Available Coupon Codes

| Code | Discount | Description |
|------|----------|-------------|
| `FIRST50` | 50% OFF | First ride special (max ₹200 off) |
| `RIDE20` | 20% OFF | Regular ride saver (max ₹150 off) |
| `WELCOME` | 30% OFF | Welcome back offer (max ₹250 off) |
| `NEWYEAR` | 25% OFF | New year celebration offer (max ₹300 off) |
| `PREMIUM50` | ₹50 flat OFF | Flat discount on Premium/Comfort rides |
| `WEEKEND30` | ₹30 flat OFF | Weekend special discount |
| `LOYALTY100` | ₹100 flat OFF | Loyalty reward for 20+ rides |

> Apply codes on the **Book Ride** page or browse all coupons on the **Coupons & Offers** page.

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18+ 
- **npm** 9+

### Installation & Running Locally

```bash
# 1. Clone the repository
git clone https://github.com/Anil2995/rideflow-cab-booking.git
cd rideflow-cab-booking

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm run start
```

---

## ✨ Features Overview

### 🧑 Rider Features
| Feature | Description |
|---------|-------------|
| **Smart Booking** | Search locations or tap the map to set pickup/drop-off |
| **Ride Type Selection** | Choose from Economy (₹308), Comfort (₹466), Premium (₹695), or XL (₹560) |
| **Live Tracking** | Track your driver in real-time on an interactive dark-themed map |
| **Fare Estimation** | See distance, duration, and fare before booking |
| **Promo Codes** | Apply discount codes for savings on every ride |
| **Coupons & Offers** | Browse all available coupons with copy-to-clipboard and apply-and-book |
| **Schedule Rides** | Plan rides in advance with date/time picker and reminders |
| **Ride History** | View past rides with filters, search, and downloadable receipts |
| **Ratings & Reviews** | Rate drivers (1-5 stars) and leave text feedback after each ride |
| **SOS & Trip Sharing** | Emergency button and share trip with contacts during active ride |
| **Saved Places** | Save Home, Work, and favorite destinations for quick booking |

### 🚗 Driver Features
| Feature | Description |
|---------|-------------|
| **Online/Offline Toggle** | Go online to start receiving ride requests |
| **Incoming Requests** | Accept or decline rides with fare and route preview |
| **Active Ride Management** | Start rides, navigate, and complete trips |
| **Earnings Dashboard** | Track daily/weekly earnings with visual bar charts |
| **Ride History** | View all completed and cancelled rides with details |

### 🔧 Common Features
| Feature | Description |
|---------|-------------|
| **Role Switching** | Switch between rider and driver modes instantly from profile |
| **Notifications** | Color-coded notifications for ride updates, payments, promos, and safety |
| **Payment Management** | Add UPI, Cards, Wallets, Net Banking; set default payment method |
| **Profile Management** | Edit personal info with ride statistics |
| **Help & Support** | FAQ section, support ticket submission, call/email/chat options |
| **Session Persistence** | Login persists across page refreshes using sessionStorage |
| **Responsive Design** | Sidebar on desktop, bottom nav + hamburger menu on mobile |

---

## 📁 Project Structure (File & Folder Explanation)

```
rideflow-cab-booking/
├── public/                          # Static assets (favicon, images)
├── src/
│   ├── app/                         # Next.js App Router (all pages)
│   │   ├── globals.css              # 🎨 Global design system (400+ lines)
│   │   │                            #    - Custom animations (float, pulse-glow, gradient-shift)
│   │   │                            #    - Glassmorphism effects
│   │   │                            #    - Button styles (btn-primary, btn-secondary, btn-accent)
│   │   │                            #    - Card styles, input fields, status badges
│   │   │                            #    - Map container styles, ride option cards
│   │   │                            #    - Loaders, background patterns
│   │   │
│   │   ├── layout.tsx               # 🏗️ Root layout
│   │   │                            #    - Sets Inter font from Google Fonts
│   │   │                            #    - Imports global CSS and Leaflet CSS
│   │   │                            #    - Sets page metadata (title, description)
│   │   │
│   │   ├── page.tsx                 # 🏠 Landing page (/)
│   │   │                            #    - Hero section with "Your Ride, Your Way"
│   │   │                            #    - Stats: 10M+ rides, 50K+ drivers, 100+ cities
│   │   │                            #    - Features grid (6 feature cards)
│   │   │                            #    - Ride types showcase (Economy/Comfort/Premium/XL)
│   │   │                            #    - How it works (3-step process)
│   │   │                            #    - Safety section with Emergency SOS
│   │   │                            #    - Driver CTA and footer
│   │   │
│   │   ├── auth/
│   │   │   └── page.tsx             # 🔐 Authentication page (/auth)
│   │   │                            #    - Login & Register forms
│   │   │                            #    - Role selection (Rider/Driver)
│   │   │                            #    - Social login buttons (Google, GitHub, Apple)
│   │   │                            #    - Quick demo access buttons
│   │   │                            #    - Password visibility toggle
│   │   │
│   │   └── (dashboard)/             # 📊 Dashboard route group (protected)
│   │       ├── layout.tsx           # 🛡️ Auth guard + Navbar
│   │       │                        #    - Redirects unauthenticated users to /auth
│   │       │                        #    - Handles Zustand hydration from sessionStorage
│   │       │                        #    - Includes responsive Navbar component
│   │       │
│   │       ├── dashboard/
│   │       │   └── page.tsx         # 🏠 Rider Dashboard (/dashboard)
│   │       │                        #    - Personalized greeting "Hello, Anil 👋"
│   │       │                        #    - Quick destination shortcuts (HITEC City, Airport, etc.)
│   │       │                        #    - Interactive map with nearby drivers
│   │       │                        #    - User stats (total rides, spent, rating)
│   │       │                        #    - Recent ride history cards
│   │       │                        #    - Promotional banner
│   │       │
│   │       ├── book/
│   │       │   └── page.tsx         # 🗺️ Ride Booking (/book) — 843 lines
│   │       │                        #    - Step 1: Location selection with search
│   │       │                        #    - Step 2: Ride type selection with pricing
│   │       │                        #    - Step 3: Searching animation for driver
│   │       │                        #    - Step 4: Active ride with driver tracking
│   │       │                        #    - Step 5: Rating & review after completion
│   │       │                        #    - Map click to set pickup/dropoff
│   │       │                        #    - Promo code application
│   │       │                        #    - Payment method selection
│   │       │
│   │       ├── schedule/
│   │       │   └── page.tsx         # 📅 Schedule Ride (/schedule)
│   │       │                        #    - Plan future rides with date/time picker
│   │       │                        #    - Upcoming rides with countdown timers
│   │       │                        #    - Set/remove ride reminders
│   │       │                        #    - Past scheduled rides history
│   │       │                        #    - Ride type selection modal
│   │       │
│   │       ├── history/
│   │       │   └── page.tsx         # 📜 Ride History (/history)
│   │       │                        #    - All past rides with status badges
│   │       │                        #    - Filter by: All, Completed, Cancelled
│   │       │                        #    - Search by pickup/dropoff location
│   │       │                        #    - Download receipt for each ride
│   │       │                        #    - Stats: total spent, completed, cancelled
│   │       │
│   │       ├── payments/
│   │       │   └── page.tsx         # 💳 Payments (/payments)
│   │       │                        #    - Saved payment methods (UPI, Cards, Wallets)
│   │       │                        #    - Add new payment methods with modal
│   │       │                        #    - Set default payment method
│   │       │                        #    - Remove payment methods
│   │       │                        #    - Recent transaction history
│   │       │
│   │       ├── coupons/
│   │       │   └── page.tsx         # 🎟️ Coupons & Offers (/coupons)
│   │       │                        #    - All available coupon cards with discount %
│   │       │                        #    - Category filters (New User, Seasonal, Loyalty, Special)
│   │       │                        #    - Copy code to clipboard
│   │       │                        #    - Coupon detail modal with terms
│   │       │                        #    - "Apply & Book" — auto-applies and redirects
│   │       │                        #    - Expired coupons section
│   │       │                        #    - How to use coupons guide
│   │       │
│   │       ├── saved-places/
│   │       │   └── page.tsx         # 📍 Saved Places (/saved-places)
│   │       │                        #    - Save Home, Work, Favorite locations
│   │       │                        #    - Quick access cards for Home & Work
│   │       │                        #    - Search saved places
│   │       │                        #    - Add/Edit/Delete with icon & category picker
│   │       │
│   │       ├── profile/
│   │       │   └── page.tsx         # 👤 Profile (/profile)
│   │       │                        #    - View/edit name, email, phone
│   │       │                        #    - Ride statistics (rides, spent, rating)
│   │       │                        #    - Switch between Rider <-> Driver role
│   │       │                        #    - Settings and sign out
│   │       │
│   │       ├── notifications/
│   │       │   └── page.tsx         # 🔔 Notifications (/notifications)
│   │       │                        #    - Color-coded by type (ride, payment, promo, safety)
│   │       │                        #    - Mark as read functionality
│   │       │                        #    - Unread count badge
│   │       │
│   │       ├── support/
│   │       │   └── page.tsx         # ❓ Help & Support (/support)
│   │       │                        #    - Contact: Call, Email, Live Chat
│   │       │                        #    - Searchable FAQ by category
│   │       │                        #    - Submit support ticket form
│   │       │
│   │       └── driver/              # 🚗 Driver-specific pages
│   │           ├── page.tsx         # Driver Dashboard (/driver)
│   │           │                    #    - Online/Offline toggle
│   │           │                    #    - Earnings & ride stats
│   │           │                    #    - Interactive map
│   │           │                    #    - Accept/decline incoming ride requests
│   │           │                    #    - Active ride management
│   │           │
│   │           ├── rides/
│   │           │   └── page.tsx     # Driver Rides (/driver/rides)
│   │           │                    #    - All driver's completed rides
│   │           │                    #    - Ride details with earnings
│   │           │
│   │           └── earnings/
│   │               └── page.tsx     # Driver Earnings (/driver/earnings)
│   │                                #    - Total earnings overview
│   │                                #    - Weekly bar chart visualization
│   │                                #    - Recent transactions list
│   │
│   ├── components/                  # 🧩 Reusable components
│   │   ├── layout/
│   │   │   └── Navbar.tsx           # Navigation component
│   │   │                            #    - Desktop: Fixed sidebar (240px)
│   │   │                            #    - Mobile: Top bar + slide-in drawer + bottom nav
│   │   │                            #    - Role-aware (shows different nav for rider vs driver)
│   │   │                            #    - Notification badge with unread count
│   │   │                            #    - User card with avatar, name, rating
│   │   │
│   │   └── map/
│   │       ├── DynamicMap.tsx       # SSR-safe dynamic import wrapper
│   │       │                        #    - Uses next/dynamic with ssr:false
│   │       │                        #    - Shows loader while map loads
│   │       │
│   │       └── MapView.tsx          # Interactive Leaflet map
│   │                                #    - Dark CartoDB tiles for dark theme
│   │                                #    - Custom colored markers (Pickup=purple, Dropoff=teal)
│   │                                #    - Driver car markers 🚗
│   │                                #    - Route line with glow effect
│   │                                #    - Click-to-set location mode
│   │                                #    - Auto-fit bounds for route view
│   │
│   ├── store/
│   │   └── useAppStore.ts           # 🗄️ Zustand global state (520+ lines)
│   │                                #    - User authentication state
│   │                                #    - Ride booking state machine
│   │                                #    - Ride history & payments
│   │                                #    - Notifications system
│   │                                #    - Promo code validation
│   │                                #    - Driver online/offline & earnings
│   │                                #    - Mock data generation
│   │                                #    - sessionStorage persistence
│   │
│   └── types/
│       └── index.ts                 # 📝 TypeScript interfaces (240+ lines)
│                                    #    - User, Ride, Payment, Notification types
│                                    #    - LocationInfo, LatLng interfaces
│                                    #    - RideType, RideStatus enums
│                                    #    - PaymentOption, RideOption constants
│
├── .gitignore                       # Git ignore rules
├── next.config.ts                   # Next.js config (image domains, TS settings)
├── package.json                     # Dependencies and scripts
├── tailwind.config.ts               # Tailwind CSS configuration
├── tsconfig.json                    # TypeScript configuration
└── README.md                        # This file
```

---

## 🛠 Tech Stack

| Category          | Technology                      | Purpose |
|-------------------|---------------------------------|---------|
| Framework         | **Next.js 16** (App Router)     | Server-side rendering, routing, layouts |
| UI Library        | **React 19**                    | Component-based UI development |
| Language          | **TypeScript 5**                | Type-safe development |
| Styling           | **Tailwind CSS 4**              | Utility-first responsive styling |
| State Management  | **Zustand** (with persist)      | Global state + sessionStorage persistence |
| Maps              | **Leaflet + react-leaflet**     | Interactive maps with dark tiles |
| Animations        | **Framer Motion**               | Page transitions, micro-animations |
| Icons             | **Lucide React**                | 100+ consistent SVG icons |
| Notifications     | **React Hot Toast**             | Toast notifications for user feedback |
| Auth (planned)    | Clerk                           | Production authentication |
| Payments (planned)| Stripe                          | Production payment processing |
| Database (planned)| Supabase (PostgreSQL)           | Production data persistence |

---

## 🎨 Design System

- **Theme:** Dark navy background (`#0a0a0f`) with violet (`#6c5ce7`) and teal (`#00cec9`) accents
- **Effects:** Glassmorphism (frosted glass with backdrop blur), gradient borders
- **Animations:** Framer Motion page transitions, hover effects, loading spinners
- **Typography:** Inter font from Google Fonts with proper hierarchy
- **Responsive:** Mobile-first — sidebar on desktop (≥1024px), bottom nav + drawer on mobile
- **Maps:** Dark CartoDB tiles with custom purple/teal markers and glowing route lines

---

## 📜 Available Scripts

| Command         | Description                    |
|-----------------|--------------------------------|
| `npm run dev`   | Start development server (localhost:3000) |
| `npm run build` | Build for production           |
| `npm run start` | Start production server        |
| `npm run lint`  | Run ESLint                     |

---

## 👨‍💻 Developer

**Siddem Anil Kumar**  
📧 siddemanilkumar@gmail.com  
🎓 Batch: December 15  
🌐 Domain: Web Development

---

## 📄 License

This project is for educational and demonstration purposes.
