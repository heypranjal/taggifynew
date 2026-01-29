'use client';

import { motion } from 'motion/react';
import Navbar from '@/components/ui/navbar';
import Footer from '@/components/ui/footer';
import Link from 'next/link';

const services = [
    {
        title: 'Content Strategy',
        description: 'Develop a comprehensive content roadmap aligned with your business goals and audience needs.',
        features: ['Audience Research', 'Content Audit', 'Editorial Calendar', 'KPI Framework'],
        icon: '📊',
    },
    {
        title: 'SEO Content Writing',
        description: 'Create search-optimized content that ranks and converts, driving organic traffic to your site.',
        features: ['Keyword Research', 'Blog Posts', 'Landing Pages', 'Technical SEO'],
        icon: '🔍',
    },
    {
        title: 'Social Media Marketing',
        description: 'Build and engage your community across platforms with compelling social content.',
        features: ['Platform Strategy', 'Content Creation', 'Community Management', 'Analytics'],
        icon: '📱',
    },
    {
        title: 'Email Marketing',
        description: 'Nurture leads and drive conversions with personalized email campaigns that resonate.',
        features: ['Campaign Design', 'Automation Flows', 'A/B Testing', 'Segmentation'],
        icon: '✉️',
    },
    {
        title: 'Video Production',
        description: 'Produce engaging video content that tells your story and captures audience attention.',
        features: ['Script Writing', 'Production', 'Editing', 'Distribution'],
        icon: '🎬',
    },
    {
        title: 'Brand Storytelling',
        description: 'Craft compelling narratives that connect emotionally and differentiate your brand.',
        features: ['Brand Voice', 'Messaging Framework', 'Case Studies', 'Thought Leadership'],
        icon: '📖',
    },
];

export default function ServicesPage() {
    return (
        <main className="bg-black min-h-screen">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-32 pb-20 px-6">
                <div className="container mx-auto text-center">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-gray-500 uppercase tracking-widest text-sm"
                    >
                        Our Services
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-7xl font-bold mt-4 mb-6"
                    >
                        Content That <br />
                        <span className="bg-gradient-to-r from-gray-200 to-gray-500 bg-clip-text text-transparent">
                            Drives Results
                        </span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-400 text-lg max-w-2xl mx-auto"
                    >
                        From strategy to execution, we provide end-to-end content marketing
                        services that grow your brand and engage your audience.
                    </motion.p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-20 px-6">
                <div className="container mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <motion.div
                                key={service.title}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="bg-gradient-to-b from-white/5 to-transparent border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-colors group"
                            >
                                <span className="text-5xl mb-6 block">{service.icon}</span>
                                <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
                                <p className="text-gray-400 mb-6">{service.description}</p>
                                <ul className="space-y-2">
                                    {service.features.map((feature) => (
                                        <li key={feature} className="text-gray-500 text-sm flex items-center gap-2">
                                            <span className="w-1.5 h-1.5 bg-gray-500 rounded-full"></span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-6 bg-gradient-to-t from-white/5 to-transparent">
                <div className="container mx-auto text-center">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Ready to Transform Your Content?
                    </h2>
                    <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
                        Let&apos;s discuss how our content marketing services can help you
                        achieve your business goals.
                    </p>
                    <Link
                        href="/contact"
                        className="inline-block bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-200 transition-colors"
                    >
                        Start Your Project
                    </Link>
                </div>
            </section>

            <Footer />
        </main>
    );
}
