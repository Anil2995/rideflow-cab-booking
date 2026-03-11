'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Car, MapPin, Shield, CreditCard, Star, Clock,
  ArrowRight, ChevronDown, Users, Zap, Globe,
  Phone, Mail, CheckCircle
} from 'lucide-react';

const features = [
  {
    icon: MapPin,
    title: 'Smart Booking',
    description: 'Enter pickup & drop-off locations with intelligent map suggestions and fare estimates.',
    gradient: 'from-[#6c5ce7] to-[#a29bfe]',
  },
  {
    icon: Car,
    title: 'Live Tracking',
    description: 'Track your driver in real-time with GPS, ETA updates, and route visualization.',
    gradient: 'from-[#00cec9] to-[#55efc4]',
  },
  {
    icon: CreditCard,
    title: 'Secure Payments',
    description: 'Pay seamlessly with Stripe integration. Multiple payment methods supported.',
    gradient: 'from-[#fdcb6e] to-[#f39c12]',
  },
  {
    icon: Shield,
    title: 'Safety First',
    description: 'SOS button, trip sharing, and driver verification for your peace of mind.',
    gradient: 'from-[#e17055] to-[#d63031]',
  },
  {
    icon: Star,
    title: 'Ratings & Reviews',
    description: 'Rate your rides and read reviews to ensure quality service every time.',
    gradient: 'from-[#00b894] to-[#55efc4]',
  },
  {
    icon: Clock,
    title: 'Ride History',
    description: 'Access complete ride history, receipts, and payment records anytime.',
    gradient: 'from-[#6c5ce7] to-[#00cec9]',
  },
];

const stats = [
  { value: '10M+', label: 'Rides Completed' },
  { value: '50K+', label: 'Active Drivers' },
  { value: '100+', label: 'Cities Covered' },
  { value: '4.8', label: 'Average Rating' },
];

const rideTypes = [
  { icon: '🚗', name: 'Economy', desc: 'Affordable daily rides', price: 'From ₹49' },
  { icon: '🚙', name: 'Comfort', desc: 'Extra space & comfort', price: 'From ₹79' },
  { icon: '🏎️', name: 'Premium', desc: 'Luxury experience', price: 'From ₹119' },
  { icon: '🚐', name: 'XL', desc: 'For groups of 6', price: 'From ₹99' },
];

export default function LandingPage() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0f] overflow-hidden">
      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{ background: scrollY > 50 ? 'rgba(10, 10, 15, 0.9)' : 'transparent', backdropFilter: scrollY > 50 ? 'blur(20px)' : 'none' }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6c5ce7] to-[#00cec9] flex items-center justify-center">
              <Car className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold gradient-text">RideFlow</h1>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-[#8e8ea0] hover:text-white transition-colors">Features</a>
            <a href="#rides" className="text-sm text-[#8e8ea0] hover:text-white transition-colors">Ride Types</a>
            <a href="#safety" className="text-sm text-[#8e8ea0] hover:text-white transition-colors">Safety</a>
            <a href="#driver" className="text-sm text-[#8e8ea0] hover:text-white transition-colors">Drive with us</a>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/auth" className="btn-secondary text-sm py-2 px-5">
              Sign In
            </Link>
            <Link href="/auth?mode=register" className="btn-primary text-sm py-2 px-5 hidden sm:block">
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 bg-dots">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#6c5ce7]/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-[#00cec9]/10 rounded-full blur-[100px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#6c5ce7]/5 rounded-full blur-[120px]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 text-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-light mb-8">
              <Zap className="w-4 h-4 text-[#fdcb6e]" />
              <span className="text-sm font-medium text-[#fdcb6e]">Now available in 100+ cities</span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-tight mb-6">
              Your Ride,{' '}
              <span className="gradient-text">Your Way</span>
            </h1>

            <p className="text-lg md:text-xl text-[#8e8ea0] max-w-2xl mx-auto mb-10 leading-relaxed">
              Book rides instantly, track in real-time, and pay seamlessly.
              Experience the future of ride-hailing with RideFlow.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Link href="/auth?mode=register" className="btn-primary text-lg py-4 px-10 flex items-center gap-2 w-full sm:w-auto justify-center">
                Book a Ride <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/auth?mode=register&role=driver" className="btn-secondary text-lg py-4 px-10 w-full sm:w-auto text-center">
                Become a Driver
              </Link>
            </div>
          </motion.div>

          {/* Hero Image / Stats */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
          >
            {stats.map((stat, idx) => (
              <div key={idx} className="card text-center py-6">
                <div className="text-3xl md:text-4xl font-black gradient-text mb-1">{stat.value}</div>
                <div className="text-sm text-[#8e8ea0]">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-[#8e8ea0]" />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6 bg-grid relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              Everything You Need for a{' '}
              <span className="gradient-text">Perfect Ride</span>
            </h2>
            <p className="text-lg text-[#8e8ea0] max-w-2xl mx-auto">
              From booking to payment, we&apos;ve got every aspect of your journey covered.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="card group cursor-default"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-[#8e8ea0] leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ride Types Section */}
      <section id="rides" className="py-24 px-6 relative">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#6c5ce7]/5 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#00cec9]/5 rounded-full blur-[100px]" />
        </div>

        <div className="relative max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              Choose Your{' '}
              <span className="gradient-text">Ride</span>
            </h2>
            <p className="text-lg text-[#8e8ea0] max-w-2xl mx-auto">
              From budget-friendly to luxury, we have the perfect ride for every occasion.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {rideTypes.map((ride, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="card text-center group cursor-default"
              >
                <div className="text-5xl mb-4 group-hover:scale-125 transition-transform">{ride.icon}</div>
                <h3 className="text-xl font-bold mb-2">{ride.name}</h3>
                <p className="text-sm text-[#8e8ea0] mb-3">{ride.desc}</p>
                <div className="text-lg font-bold gradient-text">{ride.price}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-6 bg-grid">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              How It{' '}
              <span className="gradient-text">Works</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Set Location', desc: 'Enter your pickup and destination on the map', icon: MapPin },
              { step: '02', title: 'Choose & Book', desc: 'Select ride type, review fare, and confirm booking', icon: CheckCircle },
              { step: '03', title: 'Ride & Pay', desc: 'Track your driver, enjoy the ride, and pay securely', icon: CreditCard },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                viewport={{ once: true }}
                className="relative text-center"
              >
                <div className="text-7xl font-black text-[#6c5ce7]/10 mb-4">{item.step}</div>
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#6c5ce7] to-[#00cec9] flex items-center justify-center mx-auto mb-5">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-[#8e8ea0]">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Section */}
      <section id="safety" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-black mb-6">
                Your Safety is Our{' '}
                <span className="gradient-text">Priority</span>
              </h2>
              <p className="text-lg text-[#8e8ea0] mb-8 leading-relaxed">
                Every ride comes with industry-leading safety features designed to protect both riders and drivers.
              </p>

              <div className="space-y-4">
                {[
                  { icon: Shield, text: 'SOS emergency button with live location sharing' },
                  { icon: Users, text: 'Verified and background-checked drivers' },
                  { icon: Globe, text: 'Real-time trip tracking shared with trusted contacts' },
                  { icon: Phone, text: '24/7 customer support ready to help' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#6c5ce7]/15 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-[#6c5ce7]" />
                    </div>
                    <p className="text-[#c0c0d0]">{item.text}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="card p-8 bg-gradient-to-br from-[#16161f] to-[#1a1a2e]">
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#e17055] to-[#d63031] flex items-center justify-center mx-auto mb-6 animate-pulse-glow">
                  <Shield className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-center mb-3">Emergency SOS</h3>
                <p className="text-[#8e8ea0] text-center mb-6">
                  One tap to alert emergency contacts and share your live location instantly.
                </p>
                <div className="w-full py-4 rounded-xl bg-gradient-to-r from-[#e17055] to-[#d63031] text-white text-center font-bold text-lg">
                  🆘 SOS Emergency
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Driver CTA Section */}
      <section id="driver" className="py-24 px-6 bg-grid">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="text-6xl mb-6">🚗</div>
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              Drive & Earn with{' '}
              <span className="gradient-text">RideFlow</span>
            </h2>
            <p className="text-lg text-[#8e8ea0] max-w-2xl mx-auto mb-10 leading-relaxed">
              Be your own boss. Set your own hours. Earn competitive pay with every ride.
              Join thousands of drivers who are already earning with RideFlow.
            </p>
            <Link href="/auth?mode=register&role=driver" className="btn-accent text-lg py-4 px-12 inline-flex items-center gap-2">
              Start Driving <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#2d2d3f] py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6c5ce7] to-[#00cec9] flex items-center justify-center">
                  <Car className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold gradient-text">RideFlow</h3>
              </div>
              <p className="text-sm text-[#8e8ea0] leading-relaxed">
                Your premium ride-hailing experience. Fast, safe, and affordable rides at your fingertips.
              </p>
            </div>

            {[
              {
                title: 'Company',
                links: ['About Us', 'Careers', 'Blog', 'Press'],
              },
              {
                title: 'Support',
                links: ['Help Center', 'Safety', 'Terms', 'Privacy'],
              },
              {
                title: 'Contact',
                links: ['support@rideflow.com', '+91 99999 99999', 'Hyderabad, India'],
              },
            ].map((section, idx) => (
              <div key={idx}>
                <h4 className="font-bold mb-4">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map((link, i) => (
                    <li key={i}>
                      <a href="#" className="text-sm text-[#8e8ea0] hover:text-white transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-[#2d2d3f] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-[#8e8ea0]">
              © 2026 RideFlow. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-[#8e8ea0] hover:text-white transition-colors">Terms</a>
              <a href="#" className="text-sm text-[#8e8ea0] hover:text-white transition-colors">Privacy</a>
              <a href="#" className="text-sm text-[#8e8ea0] hover:text-white transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
