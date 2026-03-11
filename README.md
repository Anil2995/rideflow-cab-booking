# 🚗 RideFlow — Smart Cab Booking App

A premium, full-featured cab booking application built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS 4**. Features real-time maps, ride booking, driver dashboards, and a dark, glassmorphism-inspired UI.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwind-css)

---

## 🔐 Demo Credentials

| Role   | Email                  | Password    |
|--------|------------------------|-------------|
| Rider  | `rider@rideflow.com`   | `rider123`  |
| Driver | `driver@rideflow.com`  | `driver123` |

> **Quick Access:** On the login page, click **"Login as Rider"** or **"Login as Driver"** buttons at the bottom to instantly log in without typing credentials.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm 9+

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd project

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## ✨ Features

### 🧑 Rider Features
- **Smart Booking** — Search locations or tap the map to set pickup/drop-off
- **Ride Type Selection** — Choose from Economy, Comfort, Premium, or XL
- **Live Tracking** — Track your driver in real-time on an interactive map
- **Fare Estimation** — See distance, duration, and fare before booking
- **Promo Codes** — Apply discount codes (`FIRST50`, `RIDE20`, `WELCOME`, `NEWYEAR`)
- **Ride History** — View past rides with filters, search, and downloadable receipts
- **Ratings & Reviews** — Rate drivers and leave feedback after each ride
- **SOS & Trip Sharing** — Emergency button and share trip with contacts
- **Saved Places** — Save Home, Work, and favorite destinations for quick booking
- **Schedule Rides** — Plan rides in advance with reminders and countdown timers

### 🚗 Driver Features
- **Online/Offline Toggle** — Go online to start receiving ride requests
- **Incoming Requests** — Accept or decline rides with fare and route preview
- **Active Ride Management** — Start rides, navigate, and complete trips
- **Earnings Dashboard** — Track daily/weekly earnings with visual charts
- **Ride History** — View all completed and cancelled rides

### 🔧 Common Features
- **Role Switching** — Switch between rider and driver modes instantly
- **Notifications** — Color-coded notifications for ride updates, payments, and promos
- **Profile Management** — Edit personal info, saved places, and preferences
- **Help & Support** — FAQ section and support ticket submission
- **Responsive Design** — Works on desktop, tablet, and mobile

---

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css                 # Design system & custom styles
│   ├── layout.tsx                  # Root layout (Inter font, Leaflet CSS)
│   ├── page.tsx                    # Landing page
│   ├── auth/page.tsx               # Login / Register
│   └── (dashboard)/
│       ├── layout.tsx              # Auth guard + Navbar
│       ├── dashboard/page.tsx      # Rider dashboard
│       ├── book/page.tsx           # Ride booking flow
│       ├── history/page.tsx        # Ride history
│       ├── payments/page.tsx       # Payment methods
│       ├── saved-places/page.tsx   # Saved locations
│       ├── schedule/page.tsx       # Schedule future rides
│       ├── profile/page.tsx        # User profile
│       ├── notifications/page.tsx  # Notifications
│       ├── support/page.tsx        # Help & FAQ
│       └── driver/
│           ├── page.tsx            # Driver dashboard
│           ├── rides/page.tsx      # Driver ride history
│           └── earnings/page.tsx   # Earnings overview
├── components/
│   ├── layout/Navbar.tsx           # Responsive sidebar + mobile nav
│   └── map/
│       ├── MapView.tsx             # Leaflet map with markers & routes
│       └── DynamicMap.tsx          # SSR-safe dynamic import wrapper
├── store/
│   └── useAppStore.ts              # Zustand global state management
└── types/
    └── index.ts                    # TypeScript interfaces
```

---

## 🛠 Tech Stack

| Category          | Technology                      |
|-------------------|---------------------------------|
| Framework         | Next.js 16 (App Router)         |
| UI Library        | React 19                        |
| Language          | TypeScript 5                    |
| Styling           | Tailwind CSS 4                  |
| State Management  | Zustand                         |
| Maps              | Leaflet + react-leaflet         |
| Animations        | Framer Motion                   |
| Icons             | Lucide React                    |
| Notifications     | React Hot Toast                 |
| Auth (planned)    | Clerk                           |
| Payments (planned)| Stripe                          |
| Database (planned)| Supabase (PostgreSQL)           |
| Real-time (planned)| Socket.IO                      |

---

## 🎨 Design

- **Dark Theme** — Deep navy background (`#0a0a0f`) with violet (`#6c5ce7`) and teal (`#00cec9`) accents
- **Glassmorphism** — Frosted glass effects with backdrop blur
- **Micro-animations** — Smooth transitions, hover effects, and loading states
- **Responsive** — Mobile-first design with sidebar on desktop, bottom nav on mobile

---

## 📜 Available Scripts

| Command         | Description                    |
|-----------------|--------------------------------|
| `npm run dev`   | Start development server       |
| `npm run build` | Build for production           |
| `npm run start` | Start production server        |
| `npm run lint`  | Run ESLint                     |

---

## 📄 License

This project is for educational and demonstration purposes.
