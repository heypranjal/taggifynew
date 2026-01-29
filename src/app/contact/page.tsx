'use client';

import { motion } from 'motion/react';
import Navbar from '@/components/ui/navbar';
import Footer from '@/components/ui/footer';
import { useState } from 'react';

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        service: '',
        budget: '',
        message: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 1500));

        setIsSubmitting(false);
        setIsSubmitted(true);

        // Reset form after showing success
        setTimeout(() => {
            setIsSubmitted(false);
            setFormData({
                name: '',
                email: '',
                company: '',
                service: '',
                budget: '',
                message: '',
            });
        }, 3000);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    return (
        <main className="bg-black min-h-screen">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-32 pb-12 px-6">
                <div className="container mx-auto">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-gray-500 uppercase tracking-widest text-sm"
                    >
                        Contact Us
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-7xl font-bold mt-4 mb-6"
                    >
                        Let&apos;s Start Your
                        <span className="bg-gradient-to-r from-gray-200 to-gray-500 bg-clip-text text-transparent block">
                            Content Journey
                        </span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-400 text-lg max-w-2xl"
                    >
                        Ready to transform your content marketing? Fill out the form below
                        and our team will get back to you within 24 hours.
                    </motion.p>
                </div>
            </section>

            {/* Contact Form & Info */}
            <section className="py-12 px-6">
                <div className="container mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        {/* Form */}
                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">
                                            Full Name *
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white/30 transition-colors"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">
                                            Email Address *
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white/30 transition-colors"
                                            placeholder="john@company.com"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="company" className="block text-sm font-medium text-gray-400 mb-2">
                                        Company Name
                                    </label>
                                    <input
                                        type="text"
                                        id="company"
                                        name="company"
                                        value={formData.company}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white/30 transition-colors"
                                        placeholder="Your Company"
                                    />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="service" className="block text-sm font-medium text-gray-400 mb-2">
                                            Service Interested In *
                                        </label>
                                        <select
                                            id="service"
                                            name="service"
                                            value={formData.service}
                                            onChange={handleChange}
                                            required
                                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/30 transition-colors appearance-none"
                                        >
                                            <option value="" className="bg-black">Select a service</option>
                                            <option value="strategy" className="bg-black">Content Strategy</option>
                                            <option value="seo" className="bg-black">SEO Content Writing</option>
                                            <option value="social" className="bg-black">Social Media Marketing</option>
                                            <option value="email" className="bg-black">Email Marketing</option>
                                            <option value="video" className="bg-black">Video Production</option>
                                            <option value="branding" className="bg-black">Brand Storytelling</option>
                                            <option value="full" className="bg-black">Full-Service Package</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label htmlFor="budget" className="block text-sm font-medium text-gray-400 mb-2">
                                            Monthly Budget
                                        </label>
                                        <select
                                            id="budget"
                                            name="budget"
                                            value={formData.budget}
                                            onChange={handleChange}
                                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-white/30 transition-colors appearance-none"
                                        >
                                            <option value="" className="bg-black">Select budget range</option>
                                            <option value="<5k" className="bg-black">Less than $5,000</option>
                                            <option value="5k-10k" className="bg-black">$5,000 - $10,000</option>
                                            <option value="10k-25k" className="bg-black">$10,000 - $25,000</option>
                                            <option value="25k-50k" className="bg-black">$25,000 - $50,000</option>
                                            <option value=">50k" className="bg-black">More than $50,000</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">
                                        Tell Us About Your Project *
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows={5}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white/30 transition-colors resize-none"
                                        placeholder="Describe your content marketing goals and challenges..."
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting || isSubmitted}
                                    className={`w-full py-4 rounded-full font-semibold text-lg transition-all ${isSubmitted
                                            ? 'bg-green-500 text-white'
                                            : isSubmitting
                                                ? 'bg-gray-600 text-gray-300 cursor-not-allowed'
                                                : 'bg-white text-black hover:bg-gray-200'
                                        }`}
                                >
                                    {isSubmitted ? '✓ Message Sent!' : isSubmitting ? 'Sending...' : 'Send Message'}
                                </button>
                            </form>
                        </motion.div>

                        {/* Contact Info */}
                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4 }}
                            className="space-y-12"
                        >
                            {/* Info Cards */}
                            <div className="space-y-6">
                                <div className="bg-gradient-to-br from-white/5 to-transparent border border-white/10 rounded-2xl p-6">
                                    <h3 className="text-xl font-bold mb-2">Email Us</h3>
                                    <a href="mailto:hello@taggify.com" className="text-gray-400 hover:text-white transition-colors">
                                        hello@taggify.com
                                    </a>
                                </div>

                                <div className="bg-gradient-to-br from-white/5 to-transparent border border-white/10 rounded-2xl p-6">
                                    <h3 className="text-xl font-bold mb-2">Call Us</h3>
                                    <a href="tel:+1234567890" className="text-gray-400 hover:text-white transition-colors">
                                        +1 (234) 567-890
                                    </a>
                                </div>

                                <div className="bg-gradient-to-br from-white/5 to-transparent border border-white/10 rounded-2xl p-6">
                                    <h3 className="text-xl font-bold mb-2">Visit Us</h3>
                                    <p className="text-gray-400">
                                        123 Content Street<br />
                                        San Francisco, CA 94102
                                    </p>
                                </div>
                            </div>

                            {/* Working Hours */}
                            <div>
                                <h3 className="text-xl font-bold mb-4">Working Hours</h3>
                                <div className="space-y-2 text-gray-400">
                                    <div className="flex justify-between">
                                        <span>Monday - Friday</span>
                                        <span>9:00 AM - 6:00 PM</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Saturday</span>
                                        <span>10:00 AM - 4:00 PM</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Sunday</span>
                                        <span>Closed</span>
                                    </div>
                                </div>
                            </div>

                            {/* Social Links */}
                            <div>
                                <h3 className="text-xl font-bold mb-4">Follow Us</h3>
                                <div className="flex gap-4">
                                    {['Twitter', 'LinkedIn', 'Instagram'].map((social) => (
                                        <a
                                            key={social}
                                            href="#"
                                            className="bg-white/5 border border-white/10 rounded-full px-6 py-2 text-sm text-gray-400 hover:bg-white/10 hover:text-white transition-colors"
                                        >
                                            {social}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Map Placeholder */}
            <section className="py-12 px-6">
                <div className="container mx-auto">
                    <div className="bg-gradient-to-br from-white/5 to-transparent border border-white/10 rounded-2xl h-80 flex items-center justify-center">
                        <div className="text-center">
                            <div className="text-6xl mb-4">📍</div>
                            <p className="text-gray-400">San Francisco, California</p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
