'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    MapPin, Home, Briefcase, Star, Plus, Trash2,
    Edit3, Save, X, Heart, Navigation, Search,
    Building2, GraduationCap, ShoppingBag, Dumbbell
} from 'lucide-react';
import toast from 'react-hot-toast';

interface SavedPlace {
    id: string;
    name: string;
    address: string;
    icon: string;
    category: 'home' | 'work' | 'favorite' | 'other';
    lat: number;
    lng: number;
}

const categoryConfig = {
    home: { icon: Home, color: 'text-[#55efc4]', bg: 'bg-[#00d2c6]/15', border: 'border-[#00d2c6]/25', label: 'Home' },
    work: { icon: Briefcase, color: 'text-[#b3a8ff]', bg: 'bg-[#7c6cf0]/15', border: 'border-[#7c6cf0]/25', label: 'Work' },
    favorite: { icon: Heart, color: 'text-[#ff6b6b]', bg: 'bg-[#ff6b6b]/15', border: 'border-[#ff6b6b]/25', label: 'Favorite' },
    other: { icon: Star, color: 'text-[#ffd866]', bg: 'bg-[#fdcb6e]/15', border: 'border-[#fdcb6e]/25', label: 'Other' },
};

const defaultPlaces: SavedPlace[] = [
    { id: 'sp-1', name: 'Home', address: 'Flat 302, Cyber Towers, HITEC City, Hyderabad', icon: '🏠', category: 'home', lat: 17.4435, lng: 78.3772 },
    { id: 'sp-2', name: 'Office', address: 'TCS Adibatla Campus, Adibatla, Hyderabad', icon: '🏢', category: 'work', lat: 17.3616, lng: 78.5292 },
    { id: 'sp-3', name: "Grandma's House", address: 'Jubilee Hills, Road No 36, Hyderabad', icon: '👵', category: 'favorite', lat: 17.4325, lng: 78.4073 },
    { id: 'sp-4', name: 'Gym', address: 'Gold\'s Gym, Madhapur, Hyderabad', icon: '💪', category: 'other', lat: 17.4483, lng: 78.3915 },
    { id: 'sp-5', name: 'Mall', address: 'Inorbit Mall, Mindspace, Hyderabad', icon: '🛍️', category: 'favorite', lat: 17.4375, lng: 78.3850 },
];

const iconOptions = ['🏠', '🏢', '👵', '💪', '🛍️', '🏫', '🏥', '🏟️', '🏖️', '☕', '🍕', '🎬', '✈️', '🚉', '⛪', '🏛️'];

export default function SavedPlacesPage() {
    const [places, setPlaces] = useState<SavedPlace[]>(defaultPlaces);
    const [searchQuery, setSearchQuery] = useState('');
    const [showAddModal, setShowAddModal] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [form, setForm] = useState({
        name: '', address: '', icon: '📍', category: 'other' as SavedPlace['category'],
    });

    const filteredPlaces = places.filter(p =>
        !searchQuery ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.address.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const homePlace = places.find(p => p.category === 'home');
    const workPlace = places.find(p => p.category === 'work');

    const handleSave = () => {
        if (!form.name || !form.address) {
            toast.error('Please fill in all fields');
            return;
        }
        if (editingId) {
            setPlaces(prev => prev.map(p => p.id === editingId
                ? { ...p, ...form, lat: p.lat, lng: p.lng }
                : p));
            toast.success('Place updated!');
        } else {
            const newPlace: SavedPlace = {
                id: `sp-${Date.now()}`,
                ...form,
                lat: 17.385 + (Math.random() - 0.5) * 0.1,
                lng: 78.487 + (Math.random() - 0.5) * 0.1,
            };
            setPlaces(prev => [...prev, newPlace]);
            toast.success('Place saved!');
        }
        closeModal();
    };

    const handleDelete = (id: string) => {
        setPlaces(prev => prev.filter(p => p.id !== id));
        toast.success('Place removed');
    };

    const handleEdit = (place: SavedPlace) => {
        setForm({ name: place.name, address: place.address, icon: place.icon, category: place.category });
        setEditingId(place.id);
        setShowAddModal(true);
    };

    const closeModal = () => {
        setShowAddModal(false);
        setEditingId(null);
        setForm({ name: '', address: '', icon: '📍', category: 'other' });
    };

    return (
        <div className="p-5 md:p-8 space-y-7 max-w-4xl mx-auto">
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between flex-wrap gap-4"
            >
                <div>
                    <h1 className="text-3xl md:text-4xl font-black tracking-tight">
                        Saved <span className="gradient-text">Places</span>
                    </h1>
                    <p className="text-[#9494b8] text-base mt-1">Quick access to your favorite destinations</p>
                </div>
                <button onClick={() => setShowAddModal(true)}
                    className="btn-primary flex items-center gap-2 text-sm">
                    <Plus className="w-4 h-4" /> Add Place
                </button>
            </motion.div>

            {/* Quick Access Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
                    className="card p-0 overflow-hidden border-[#00d2c6]/25 cursor-pointer hover:scale-[1.02] transition-all"
                >
                    <div className="bg-gradient-to-r from-[#00d2c6]/15 to-transparent p-5">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#00d2c6] to-[#55efc4] flex items-center justify-center text-2xl shadow-lg shadow-[#00d2c6]/25">
                                🏠
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-xs font-bold text-[#55efc4] uppercase tracking-wider mb-0.5">Home</p>
                                <p className="text-sm font-semibold text-white truncate">
                                    {homePlace?.address || 'Tap to set home address'}
                                </p>
                            </div>
                            <Navigation className="w-5 h-5 text-[#55efc4]" />
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                    className="card p-0 overflow-hidden border-[#7c6cf0]/25 cursor-pointer hover:scale-[1.02] transition-all"
                >
                    <div className="bg-gradient-to-r from-[#7c6cf0]/15 to-transparent p-5">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#7c6cf0] to-[#b3a8ff] flex items-center justify-center text-2xl shadow-lg shadow-[#7c6cf0]/25">
                                🏢
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-xs font-bold text-[#b3a8ff] uppercase tracking-wider mb-0.5">Work</p>
                                <p className="text-sm font-semibold text-white truncate">
                                    {workPlace?.address || 'Tap to set work address'}
                                </p>
                            </div>
                            <Navigation className="w-5 h-5 text-[#b3a8ff]" />
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Search */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7c6cf0]" />
                    <input
                        type="text"
                        placeholder="Search saved places..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        className="input-field pl-12"
                    />
                </div>
            </motion.div>

            {/* Places List */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <h2 className="text-sm font-bold text-[#9494b8] uppercase tracking-wider mb-4">
                    All Places ({filteredPlaces.length})
                </h2>

                {filteredPlaces.length === 0 ? (
                    <div className="card text-center py-16">
                        <div className="w-20 h-20 rounded-2xl bg-[#7c6cf0]/10 flex items-center justify-center mx-auto mb-5">
                            <MapPin className="w-10 h-10 text-[#7c6cf0]" />
                        </div>
                        <h3 className="text-xl font-bold mb-2 text-white">No places saved</h3>
                        <p className="text-[#9494b8]">Save your frequently visited places for quick booking</p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {filteredPlaces.map((place, idx) => {
                            const config = categoryConfig[place.category];
                            return (
                                <motion.div
                                    key={place.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.04 * idx }}
                                    className={`card flex items-center gap-4 group border-l-4 ${config.border}`}
                                >
                                    <div className={`w-14 h-14 rounded-2xl ${config.bg} flex items-center justify-center text-2xl shrink-0`}>
                                        {place.icon}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-0.5">
                                            <h4 className="text-sm font-bold text-white">{place.name}</h4>
                                            <span className={`text-[10px] font-bold ${config.color} ${config.bg} px-2 py-0.5 rounded-full uppercase`}>
                                                {config.label}
                                            </span>
                                        </div>
                                        <p className="text-xs text-[#9494b8] font-medium truncate">{place.address}</p>
                                    </div>
                                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button
                                            onClick={() => handleEdit(place)}
                                            className="p-2 rounded-lg hover:bg-[#7c6cf0]/15 transition-colors"
                                            title="Edit"
                                        >
                                            <Edit3 className="w-4 h-4 text-[#9494b8] hover:text-[#b3a8ff]" />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(place.id)}
                                            className="p-2 rounded-lg hover:bg-[#ff6b6b]/15 transition-colors"
                                            title="Remove"
                                        >
                                            <Trash2 className="w-4 h-4 text-[#9494b8] hover:text-[#ff6b6b]" />
                                        </button>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                )}
            </motion.div>

            {/* Add/Edit Modal */}
            <AnimatePresence>
                {showAddModal && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4"
                        onClick={closeModal}
                    >
                        <motion.div
                            initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 100, opacity: 0 }}
                            onClick={e => e.stopPropagation()}
                            className="w-full max-w-lg card border-[#7c6cf0]/30"
                        >
                            <div className="flex items-center justify-between mb-5">
                                <h3 className="text-xl font-black text-white">
                                    {editingId ? 'Edit Place' : 'Add New Place'}
                                </h3>
                                <button onClick={closeModal} className="p-2 rounded-xl hover:bg-[#1a1a3a] transition-colors">
                                    <X className="w-5 h-5 text-[#9494b8]" />
                                </button>
                            </div>

                            <div className="space-y-4">
                                {/* Icon Selection */}
                                <div>
                                    <label className="text-xs font-bold text-[#9494b8] uppercase tracking-wider mb-2 block">Choose Icon</label>
                                    <div className="flex flex-wrap gap-2">
                                        {iconOptions.map(icon => (
                                            <button
                                                key={icon}
                                                onClick={() => setForm({ ...form, icon })}
                                                className={`w-10 h-10 rounded-xl text-lg flex items-center justify-center transition-all ${form.icon === icon
                                                    ? 'bg-[#7c6cf0] shadow-lg shadow-[#7c6cf0]/30 scale-110'
                                                    : 'bg-[#1a1a3a] border border-[#2d2d5a] hover:border-[#7c6cf0]/50'
                                                    }`}
                                            >
                                                {icon}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Category */}
                                <div>
                                    <label className="text-xs font-bold text-[#9494b8] uppercase tracking-wider mb-2 block">Category</label>
                                    <div className="flex gap-2 flex-wrap">
                                        {(Object.entries(categoryConfig) as [SavedPlace['category'], typeof categoryConfig['home']][]).map(([cat, config]) => (
                                            <button
                                                key={cat}
                                                onClick={() => setForm({ ...form, category: cat })}
                                                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${form.category === cat
                                                    ? 'bg-[#7c6cf0] text-white shadow-lg shadow-[#7c6cf0]/30'
                                                    : 'bg-[#1a1a3a] text-[#9494b8] border border-[#2d2d5a]'
                                                    }`}
                                            >
                                                <config.icon className="w-3.5 h-3.5" /> {config.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Name */}
                                <div>
                                    <label className="text-xs font-bold text-[#9494b8] uppercase tracking-wider mb-1.5 block">Place Name</label>
                                    <input
                                        value={form.name}
                                        onChange={e => setForm({ ...form, name: e.target.value })}
                                        placeholder="e.g. Mom's House, Gym, Coffee Shop"
                                        className="input-field"
                                    />
                                </div>

                                {/* Address */}
                                <div>
                                    <label className="text-xs font-bold text-[#9494b8] uppercase tracking-wider mb-1.5 block">Address</label>
                                    <input
                                        value={form.address}
                                        onChange={e => setForm({ ...form, address: e.target.value })}
                                        placeholder="Full address"
                                        className="input-field"
                                    />
                                </div>

                                <button onClick={handleSave} className="btn-primary w-full py-3.5 flex items-center justify-center gap-2">
                                    <Save className="w-5 h-5" />
                                    {editingId ? 'Save Changes' : 'Save Place'}
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
