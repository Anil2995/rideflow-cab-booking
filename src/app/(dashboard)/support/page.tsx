'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Phone, Mail, MessageCircle, ChevronDown,
    Send, HelpCircle, Search, Headphones,
    FileText, Shield, CreditCard, Car
} from 'lucide-react';

const contactOptions = [
    { icon: Phone, label: 'Call Us', detail: '+91 99999 99999', sublabel: '24/7 Available', color: 'text-[#55efc4]', bg: 'bg-[#00d2c6]/15', border: 'border-[#00d2c6]/25' },
    { icon: Mail, label: 'Email', detail: 'support@rideflow.com', sublabel: 'Reply within 2hrs', color: 'text-[#b3a8ff]', bg: 'bg-[#7c6cf0]/15', border: 'border-[#7c6cf0]/25' },
    { icon: MessageCircle, label: 'Live Chat', detail: 'Start a conversation', sublabel: 'Online now', color: 'text-[#ffd866]', bg: 'bg-[#fdcb6e]/15', border: 'border-[#fdcb6e]/25' },
];

const faqCategories = [
    {
        icon: Car,
        name: 'Rides',
        color: 'text-[#b3a8ff]',
        bg: 'bg-[#7c6cf0]/15',
        faqs: [
            { q: 'How do I book a ride?', a: 'Go to the Book Ride page, enter pickup and drop-off locations, select your ride type, and confirm. A nearby driver will be assigned automatically.' },
            { q: 'Can I cancel a ride?', a: 'Yes! You can cancel before the driver arrives. Cancellation within 2 minutes is free; after that, a small fee may apply.' },
            { q: 'How is the fare calculated?', a: 'Fare = Base Price + (Price per km × distance) + (Price per min × duration). Surge pricing may apply during peak hours.' },
        ],
    },
    {
        icon: CreditCard,
        name: 'Payments',
        color: 'text-[#55efc4]',
        bg: 'bg-[#00d2c6]/15',
        faqs: [
            { q: 'What payment methods are accepted?', a: 'We accept credit/debit cards, UPI, net banking, and wallet payments through our Stripe integration.' },
            { q: 'How do I get a refund?', a: 'Refunds are processed within 3-5 business days for cancelled rides. Check your payment history for status updates.' },
        ],
    },
    {
        icon: Shield,
        name: 'Safety',
        color: 'text-[#ff6b6b]',
        bg: 'bg-[#ff6b6b]/15',
        faqs: [
            { q: 'Is my ride tracked?', a: 'Yes! All rides are GPS-tracked in real-time. You can share your live trip with trusted contacts via the Share Trip feature.' },
            { q: 'How do I use the SOS feature?', a: 'During an active ride, tap the SOS button to alert emergency contacts and share your live location instantly.' },
        ],
    },
];

export default function SupportPage() {
    const [openFaq, setOpenFaq] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [ticketForm, setTicketForm] = useState({
        subject: '',
        category: 'rides',
        description: '',
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => {
            setSubmitted(false);
            setTicketForm({ subject: '', category: 'rides', description: '' });
        }, 3000);
    };

    const allFaqs = faqCategories.flatMap(c => c.faqs.map(f => ({ ...f, category: c.name })));
    const filteredFaqs = searchQuery
        ? allFaqs.filter(f => f.q.toLowerCase().includes(searchQuery.toLowerCase()) || f.a.toLowerCase().includes(searchQuery.toLowerCase()))
        : null;

    return (
        <div className="p-5 md:p-8 space-y-7 max-w-4xl mx-auto">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="text-3xl md:text-4xl font-black tracking-tight">
                    Help & <span className="gradient-text">Support</span>
                </h1>
                <p className="text-[#9494b8] text-base mt-1">We&apos;re here to help. Get in touch or find answers below.</p>
            </motion.div>

            {/* Contact Options */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {contactOptions.map((opt, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.05 * idx }}
                        className={`card text-center cursor-pointer hover:scale-[1.02] transition-all ${opt.border}`}
                    >
                        <div className={`w-14 h-14 rounded-2xl ${opt.bg} flex items-center justify-center mx-auto mb-4`}>
                            <opt.icon className={`w-7 h-7 ${opt.color}`} />
                        </div>
                        <h3 className="text-lg font-bold text-white mb-1">{opt.label}</h3>
                        <p className={`text-sm font-semibold ${opt.color} mb-1`}>{opt.detail}</p>
                        <p className="text-xs text-[#6b6b8d] font-medium">{opt.sublabel}</p>
                    </motion.div>
                ))}
            </div>

            {/* FAQ Search */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7c6cf0]" />
                    <input
                        type="text"
                        placeholder="Search frequently asked questions..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        className="input-field pl-12 text-base"
                    />
                </div>
            </motion.div>

            {/* FAQs */}
            {filteredFaqs ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
                    <h3 className="text-sm font-bold text-[#9494b8] uppercase tracking-wider">
                        {filteredFaqs.length} result{filteredFaqs.length !== 1 ? 's' : ''} found
                    </h3>
                    {filteredFaqs.map((faq, idx) => (
                        <div key={idx} className="card">
                            <button
                                onClick={() => setOpenFaq(openFaq === faq.q ? null : faq.q)}
                                className="w-full flex items-center justify-between text-left"
                            >
                                <div>
                                    <p className="text-base font-bold text-white">{faq.q}</p>
                                    <span className="text-xs text-[#7c6cf0] font-semibold">{faq.category}</span>
                                </div>
                                <ChevronDown className={`w-5 h-5 text-[#7c6cf0] shrink-0 transition-transform ${openFaq === faq.q ? 'rotate-180' : ''}`} />
                            </button>
                            {openFaq === faq.q && (
                                <p className="text-sm text-[#b0b0cc] mt-3 pt-3 border-t border-[#2d2d5a] leading-relaxed">{faq.a}</p>
                            )}
                        </div>
                    ))}
                </motion.div>
            ) : (
                <div className="space-y-6">
                    {faqCategories.map((cat, catIdx) => (
                        <motion.div
                            key={catIdx}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 + 0.05 * catIdx }}
                        >
                            <div className="flex items-center gap-3 mb-3">
                                <div className={`w-9 h-9 rounded-xl ${cat.bg} flex items-center justify-center`}>
                                    <cat.icon className={`w-5 h-5 ${cat.color}`} />
                                </div>
                                <h3 className="text-lg font-bold text-white">{cat.name}</h3>
                            </div>
                            <div className="space-y-2">
                                {cat.faqs.map((faq, idx) => (
                                    <div key={idx} className="card py-3 px-5">
                                        <button
                                            onClick={() => setOpenFaq(openFaq === faq.q ? null : faq.q)}
                                            className="w-full flex items-center justify-between text-left gap-3"
                                        >
                                            <p className="text-sm font-bold text-[#d0d0e8]">{faq.q}</p>
                                            <ChevronDown className={`w-5 h-5 text-[#7c6cf0] shrink-0 transition-transform duration-200 ${openFaq === faq.q ? 'rotate-180' : ''}`} />
                                        </button>
                                        {openFaq === faq.q && (
                                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}>
                                                <p className="text-sm text-[#b0b0cc] mt-3 pt-3 border-t border-[#2d2d5a]/60 leading-relaxed">{faq.a}</p>
                                            </motion.div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}

            {/* Submit a Ticket */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="card border-[#7c6cf0]/25"
            >
                <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-[#7c6cf0]/15 flex items-center justify-center">
                        <FileText className="w-5 h-5 text-[#b3a8ff]" />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-white">Submit a Ticket</h3>
                        <p className="text-xs text-[#6b6b8d]">Can&apos;t find what you need? We&apos;ll get back to you within 24 hours.</p>
                    </div>
                </div>

                {submitted ? (
                    <div className="text-center py-10">
                        <div className="w-16 h-16 rounded-2xl bg-[#00d2c6]/15 flex items-center justify-center mx-auto mb-4">
                            <Headphones className="w-8 h-8 text-[#55efc4]" />
                        </div>
                        <h4 className="text-xl font-bold text-white mb-2">Ticket Submitted! 🎉</h4>
                        <p className="text-sm text-[#9494b8]">Our support team will reach out to you shortly.</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="text-xs font-bold text-[#9494b8] uppercase tracking-wider mb-1.5 block">Subject</label>
                                <input
                                    required
                                    value={ticketForm.subject}
                                    onChange={e => setTicketForm({ ...ticketForm, subject: e.target.value })}
                                    placeholder="Brief description"
                                    className="input-field"
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-[#9494b8] uppercase tracking-wider mb-1.5 block">Category</label>
                                <select
                                    value={ticketForm.category}
                                    onChange={e => setTicketForm({ ...ticketForm, category: e.target.value })}
                                    className="input-field"
                                >
                                    <option value="rides">Rides</option>
                                    <option value="payments">Payments</option>
                                    <option value="safety">Safety</option>
                                    <option value="account">Account</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label className="text-xs font-bold text-[#9494b8] uppercase tracking-wider mb-1.5 block">Description</label>
                            <textarea
                                required
                                rows={4}
                                value={ticketForm.description}
                                onChange={e => setTicketForm({ ...ticketForm, description: e.target.value })}
                                placeholder="Describe your issue in detail..."
                                className="input-field resize-none"
                            />
                        </div>
                        <button type="submit" className="btn-primary flex items-center gap-2">
                            <Send className="w-4 h-4" /> Submit Ticket
                        </button>
                    </form>
                )}
            </motion.div>
        </div>
    );
}
