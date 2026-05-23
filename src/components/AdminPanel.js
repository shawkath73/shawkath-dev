"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Settings, Home, Briefcase, User, Mail, FileText,
    Plus, Edit, Trash2, Save, X, Layout
} from 'lucide-react';
import { useData } from '@/context/DataContext';
import toast, { Toaster } from 'react-hot-toast';

export default function AdminPanel() {
    const { data, updateData, addItem, updateItem, deleteItem } = useData();
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('hero');
    const [editingItem, setEditingItem] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');

    const sections = [
        { id: 'hero', name: 'Hero', icon: Home },
        { id: 'services', name: 'Services', icon: Layout },
        { id: 'experience', name: 'Experience', icon: Briefcase },
        { id: 'about', name: 'About', icon: User },
        { id: 'blog', name: 'Blog', icon: FileText },
        { id: 'contact', name: 'Contact', icon: Mail },
    ];

    const handleLogin = (e) => {
        e.preventDefault();
        if (password === 'admin123') {
            setIsAuthenticated(true);
            toast.success('Logged in successfully!');
        } else {
            toast.error('Incorrect password!');
        }
    };

    const handleSaveHero = (formData) => {
        updateData('hero', formData);
        toast.success('Hero section updated!');
    };

    const handleSaveAbout = (formData) => {
        updateData('about', formData);
        toast.success('About section updated!');
    };

    const handleSaveContact = (formData) => {
        updateData('contact', formData);
        toast.success('Contact section updated!');
    };

    const handleAddItem = (section, item) => {
        addItem(section, item);
        toast.success(`${section} item added!`);
        setEditingItem(null);
    };

    const handleUpdateItem = (section, id, item) => {
        updateItem(section, id, item);
        toast.success(`${section} item updated!`);
        setEditingItem(null);
    };

    const handleDeleteItem = (section, id) => {
        if (confirm('Are you sure you want to delete this item?')) {
            deleteItem(section, id);
            toast.success(`${section} item deleted!`);
        }
    };

    if (!isAuthenticated) {
        return (
            <>
                <Toaster position="top-right" />
                <motion.button
                    onClick={() => setIsOpen(!isOpen)}
                    className="fixed top-20 right-6 z-50 w-12 h-12 rounded-full bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <Settings size={24} />
                </motion.button>

                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
                            onClick={() => setIsOpen(false)}
                        >
                            <motion.div
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.9, opacity: 0 }}
                                onClick={(e) => e.stopPropagation()}
                                className="glass rounded-2xl p-8 max-w-md w-full"
                            >
                                <h2 className="text-2xl font-bold mb-6 gradient-text">Admin Login</h2>
                                <form onSubmit={handleLogin}>
                                    <div className="mb-4">
                                        <label className="block text-sm font-semibold mb-2 text-foreground">
                                            Password
                                        </label>
                                        <input
                                            type="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-primary-500 focus:outline-none text-foreground"
                                            placeholder="Enter admin password"
                                        />
                                        <p className="text-xs text-foreground/50 mt-2">Default: admin123</p>
                                    </div>
                                    <button
                                        type="submit"
                                        className="w-full py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg transition-shadow"
                                    >
                                        Login
                                    </button>
                                </form>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </>
        );
    }

    return (
        <>
            <Toaster position="top-right" />
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed top-20 right-6 z-50 w-12 h-12 rounded-full bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
            >
                {isOpen ? <X size={24} /> : <Settings size={24} />}
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        className="fixed top-0 right-0 bottom-0 w-full md:w-[600px] glass z-40 overflow-y-auto"
                    >
                        <div className="p-6">
                            <div className="flex items-center justify-between mb-8">
                                <h2 className="text-3xl font-bold gradient-text">Admin Panel</h2>
                                <button
                                    onClick={() => setIsAuthenticated(false)}
                                    className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700 transition-colors"
                                >
                                    Logout
                                </button>
                            </div>

                            {/* Section Tabs */}
                            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                                {sections.map((section) => {
                                    const Icon = section.icon;
                                    return (
                                        <button
                                            key={section.id}
                                            onClick={() => {
                                                setActiveSection(section.id);
                                                setEditingItem(null);
                                            }}
                                            className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-all ${activeSection === section.id
                                                    ? 'bg-gradient-to-r from-primary to-secondary text-white'
                                                    : 'bg-white/5 text-foreground hover:bg-white/10'
                                                }`}
                                        >
                                            <Icon size={16} />
                                            {section.name}
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Content Area */}
                            <div className="space-y-4">
                                {activeSection === 'hero' && <HeroEditor data={data.hero} onSave={handleSaveHero} />}
                                {activeSection === 'about' && <AboutEditor data={data.about} onSave={handleSaveAbout} />}
                                {activeSection === 'contact' && <ContactEditor data={data.contact} onSave={handleSaveContact} />}
                                {activeSection === 'services' && (
                                    <ListEditor
                                        items={data.services}
                                        section="services"
                                        onAdd={handleAddItem}
                                        onUpdate={handleUpdateItem}
                                        onDelete={handleDeleteItem}
                                        editingItem={editingItem}
                                        setEditingItem={setEditingItem}
                                    />
                                )}
                                {activeSection === 'experience' && (
                                    <ListEditor
                                        items={data.experience}
                                        section="experience"
                                        onAdd={handleAddItem}
                                        onUpdate={handleUpdateItem}
                                        onDelete={handleDeleteItem}
                                        editingItem={editingItem}
                                        setEditingItem={setEditingItem}
                                    />
                                )}
                                {activeSection === 'blog' && (
                                    <ListEditor
                                        items={data.blog}
                                        section="blog"
                                        onAdd={handleAddItem}
                                        onUpdate={handleUpdateItem}
                                        onDelete={handleDeleteItem}
                                        editingItem={editingItem}
                                        setEditingItem={setEditingItem}
                                    />
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

// Hero Editor Component
function HeroEditor({ data, onSave }) {
    const [formData, setFormData] = useState(data);

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-semibold mb-2 text-foreground">Title</label>
                <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-primary-500 focus:outline-none text-foreground"
                />
            </div>
            <div>
                <label className="block text-sm font-semibold mb-2 text-foreground">Subtitle</label>
                <input
                    type="text"
                    value={formData.subtitle}
                    onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-primary-500 focus:outline-none text-foreground"
                />
            </div>
            <div>
                <label className="block text-sm font-semibold mb-2 text-foreground">Description</label>
                <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-primary-500 focus:outline-none text-foreground resize-none"
                />
            </div>
            <div>
                <label className="block text-sm font-semibold mb-2 text-foreground">CTA Button Text</label>
                <input
                    type="text"
                    value={formData.cta}
                    onChange={(e) => setFormData({ ...formData, cta: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-primary-500 focus:outline-none text-foreground"
                />
            </div>
            <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-shadow"
            >
                <Save size={20} />
                Save Changes
            </button>
        </form>
    );
}

// About Editor Component
function AboutEditor({ data, onSave }) {
    const [formData, setFormData] = useState(data);

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    const handleSkillsChange = (e) => {
        const skills = e.target.value.split(',').map(s => s.trim());
        setFormData({ ...formData, skills });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-semibold mb-2 text-foreground">Title</label>
                <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-primary-500 focus:outline-none text-foreground"
                />
            </div>
            <div>
                <label className="block text-sm font-semibold mb-2 text-foreground">Description</label>
                <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-primary-500 focus:outline-none text-foreground resize-none"
                />
            </div>
            <div>
                <label className="block text-sm font-semibold mb-2 text-foreground">
                    Skills (comma-separated)
                </label>
                <input
                    type="text"
                    value={formData.skills.join(', ')}
                    onChange={handleSkillsChange}
                    className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-primary-500 focus:outline-none text-foreground"
                />
            </div>
            <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-shadow"
            >
                <Save size={20} />
                Save Changes
            </button>
        </form>
    );
}

// Contact Editor Component
function ContactEditor({ data, onSave }) {
    const [formData, setFormData] = useState(data);

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-semibold mb-2 text-foreground">Email</label>
                <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-primary-500 focus:outline-none text-foreground"
                />
            </div>
            <div>
                <label className="block text-sm font-semibold mb-2 text-foreground">Phone</label>
                <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-primary-500 focus:outline-none text-foreground"
                />
            </div>
            <div>
                <label className="block text-sm font-semibold mb-2 text-foreground">Location</label>
                <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-primary-500 focus:outline-none text-foreground"
                />
            </div>
            <div>
                <label className="block text-sm font-semibold mb-2 text-foreground">GitHub URL</label>
                <input
                    type="url"
                    value={formData.social.github}
                    onChange={(e) => setFormData({ ...formData, social: { ...formData.social, github: e.target.value } })}
                    className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-primary-500 focus:outline-none text-foreground"
                />
            </div>
            <div>
                <label className="block text-sm font-semibold mb-2 text-foreground">LinkedIn URL</label>
                <input
                    type="url"
                    value={formData.social.linkedin}
                    onChange={(e) => setFormData({ ...formData, social: { ...formData.social, linkedin: e.target.value } })}
                    className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-primary-500 focus:outline-none text-foreground"
                />
            </div>
            <div>
                <label className="block text-sm font-semibold mb-2 text-foreground">Twitter URL</label>
                <input
                    type="url"
                    value={formData.social.twitter}
                    onChange={(e) => setFormData({ ...formData, social: { ...formData.social, twitter: e.target.value } })}
                    className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-primary-500 focus:outline-none text-foreground"
                />
            </div>
            <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-shadow"
            >
                <Save size={20} />
                Save Changes
            </button>
        </form>
    );
}

// List Editor Component (for Services, Experience, Blog)
function ListEditor({ items, section, onAdd, onUpdate, onDelete, editingItem, setEditingItem }) {
    const [formData, setFormData] = useState({});

    const getEmptyItem = () => {
        switch (section) {
            case 'services':
                return { title: '', description: '', icon: 'Code' };
            case 'experience':
                return { company: '', position: '', duration: '', description: '' };
            case 'blog':
                return { title: '', excerpt: '', date: new Date().toISOString().split('T')[0], category: '', image: '' };
            default:
                return {};
        }
    };

    const handleEdit = (item) => {
        setEditingItem(item);
        setFormData(item);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingItem && editingItem.id) {
            onUpdate(section, editingItem.id, formData);
        } else {
            onAdd(section, formData);
        }
        setFormData({});
    };

    const renderForm = () => {
        switch (section) {
            case 'services':
                return (
                    <>
                        <input
                            type="text"
                            placeholder="Title"
                            value={formData.title || ''}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-primary-500 focus:outline-none text-foreground"
                            required
                        />
                        <textarea
                            placeholder="Description"
                            value={formData.description || ''}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-primary-500 focus:outline-none text-foreground resize-none"
                            rows={3}
                            required
                        />
                        <select
                            value={formData.icon || 'Code'}
                            onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                            className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-primary-500 focus:outline-none text-foreground"
                        >
                            <option value="Code">Code</option>
                            <option value="Palette">Palette</option>
                            <option value="Box">Box</option>
                            <option value="Smartphone">Smartphone</option>
                            <option value="Database">Database</option>
                            <option value="Zap">Zap</option>
                        </select>
                    </>
                );
            case 'experience':
                return (
                    <>
                        <input
                            type="text"
                            placeholder="Company"
                            value={formData.company || ''}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-primary-500 focus:outline-none text-foreground"
                            required
                        />
                        <input
                            type="text"
                            placeholder="Position"
                            value={formData.position || ''}
                            onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                            className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-primary-500 focus:outline-none text-foreground"
                            required
                        />
                        <input
                            type="text"
                            placeholder="Duration (e.g., 2020 - 2022)"
                            value={formData.duration || ''}
                            onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                            className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-primary-500 focus:outline-none text-foreground"
                            required
                        />
                        <textarea
                            placeholder="Description"
                            value={formData.description || ''}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-primary-500 focus:outline-none text-foreground resize-none"
                            rows={3}
                            required
                        />
                    </>
                );
            case 'blog':
                return (
                    <>
                        <input
                            type="text"
                            placeholder="Title"
                            value={formData.title || ''}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-primary-500 focus:outline-none text-foreground"
                            required
                        />
                        <textarea
                            placeholder="Excerpt"
                            value={formData.excerpt || ''}
                            onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                            className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-primary-500 focus:outline-none text-foreground resize-none"
                            rows={3}
                            required
                        />
                        <input
                            type="date"
                            value={formData.date || ''}
                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-primary-500 focus:outline-none text-foreground"
                            required
                        />
                        <input
                            type="text"
                            placeholder="Category"
                            value={formData.category || ''}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 focus:border-primary-500 focus:outline-none text-foreground"
                            required
                        />
                    </>
                );
            default:
                return null;
        }
    };

    return (
        <div className="space-y-4">
            {/* Add/Edit Form */}
            <div className="glass rounded-lg p-4">
                <h3 className="text-lg font-semibold mb-4 text-foreground">
                    {editingItem && editingItem.id ? 'Edit Item' : 'Add New Item'}
                </h3>
                <form onSubmit={handleSubmit} className="space-y-3">
                    {renderForm()}
                    <div className="flex gap-2">
                        <button
                            type="submit"
                            className="flex-1 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-shadow"
                        >
                            <Save size={16} />
                            {editingItem && editingItem.id ? 'Update' : 'Add'}
                        </button>
                        {editingItem && editingItem.id && (
                            <button
                                type="button"
                                onClick={() => {
                                    setEditingItem(null);
                                    setFormData({});
                                }}
                                className="px-4 py-2 bg-white/5 text-foreground rounded-lg hover:bg-white/10 transition-colors"
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
            </div>

            {/* Items List */}
            <div className="space-y-2">
                {items.map((item) => (
                    <div key={item.id} className="glass rounded-lg p-4 flex items-start justify-between gap-4">
                        <div className="flex-1">
                            <h4 className="font-semibold text-foreground">
                                {item.title || item.position || item.company}
                            </h4>
                            <p className="text-sm text-foreground/60 line-clamp-2">
                                {item.description || item.excerpt}
                            </p>
                        </div>
                        <div className="flex gap-2">
                            <button
                                onClick={() => handleEdit(item)}
                                className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                            >
                                <Edit size={16} />
                            </button>
                            <button
                                onClick={() => onDelete(section, item.id)}
                                className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
