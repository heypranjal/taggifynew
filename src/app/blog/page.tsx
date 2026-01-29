'use client';

import { motion } from 'motion/react';
import Navbar from '@/components/ui/navbar';
import Footer from '@/components/ui/footer';
import Link from 'next/link';

const blogPosts = [
    {
        title: 'The Ultimate Guide to Content Marketing in 2024',
        excerpt: 'Discover the strategies and tactics that will define content marketing success this year.',
        category: 'Strategy',
        date: 'Jan 15, 2024',
        readTime: '8 min read',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop',
        featured: true,
    },
    {
        title: 'How to Build a Content Calendar That Actually Works',
        excerpt: 'Stop missing deadlines and start publishing consistently with our proven framework.',
        category: 'Planning',
        date: 'Jan 10, 2024',
        readTime: '6 min read',
        image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800&auto=format&fit=crop',
        featured: false,
    },
    {
        title: 'SEO Writing: 10 Tips for Higher Rankings',
        excerpt: 'Learn how to write content that both search engines and readers love.',
        category: 'SEO',
        date: 'Jan 5, 2024',
        readTime: '7 min read',
        image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&auto=format&fit=crop',
        featured: false,
    },
    {
        title: 'The Power of Storytelling in B2B Marketing',
        excerpt: 'Why emotional connections matter even in business-to-business content.',
        category: 'Storytelling',
        date: 'Dec 28, 2023',
        readTime: '5 min read',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&auto=format&fit=crop',
        featured: false,
    },
    {
        title: 'Email Marketing Automation: A Beginner\'s Guide',
        excerpt: 'Set up email workflows that nurture leads while you sleep.',
        category: 'Email',
        date: 'Dec 20, 2023',
        readTime: '9 min read',
        image: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=800&auto=format&fit=crop',
        featured: false,
    },
    {
        title: 'Social Media Trends You Can\'t Ignore',
        excerpt: 'Stay ahead of the curve with these emerging social media strategies.',
        category: 'Social',
        date: 'Dec 15, 2023',
        readTime: '6 min read',
        image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&auto=format&fit=crop',
        featured: false,
    },
];

const categories = ['All', 'Strategy', 'SEO', 'Planning', 'Storytelling', 'Email', 'Social'];

export default function BlogPage() {
    const featuredPost = blogPosts.find(post => post.featured);
    const regularPosts = blogPosts.filter(post => !post.featured);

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
                        Our Blog
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-7xl font-bold mt-4 mb-6"
                    >
                        Insights &
                        <span className="bg-gradient-to-r from-gray-200 to-gray-500 bg-clip-text text-transparent block">
                            Resources
                        </span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-400 text-lg max-w-2xl"
                    >
                        Expert insights on content marketing, SEO, storytelling, and digital strategy
                        to help you grow your brand.
                    </motion.p>
                </div>
            </section>

            {/* Categories */}
            <section className="py-8 px-6 border-b border-white/10">
                <div className="container mx-auto">
                    <div className="flex flex-wrap gap-4">
                        {categories.map((category) => (
                            <button
                                key={category}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${category === 'All'
                                        ? 'bg-white text-black'
                                        : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Post */}
            {featuredPost && (
                <section className="py-12 px-6">
                    <div className="container mx-auto">
                        <motion.article
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-gradient-to-br from-white/5 to-transparent border border-white/10 rounded-2xl overflow-hidden"
                        >
                            <div className="relative aspect-video lg:aspect-auto">
                                <img
                                    src={featuredPost.image}
                                    alt={featuredPost.title}
                                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                                />
                                <span className="absolute top-4 left-4 bg-white text-black px-3 py-1 rounded-full text-xs font-semibold">
                                    Featured
                                </span>
                            </div>
                            <div className="p-8 flex flex-col justify-center">
                                <span className="text-gray-500 text-sm uppercase tracking-wider">
                                    {featuredPost.category}
                                </span>
                                <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
                                    {featuredPost.title}
                                </h2>
                                <p className="text-gray-400 text-lg mb-6">
                                    {featuredPost.excerpt}
                                </p>
                                <div className="flex items-center gap-4 text-sm text-gray-500">
                                    <span>{featuredPost.date}</span>
                                    <span>•</span>
                                    <span>{featuredPost.readTime}</span>
                                </div>
                                <Link
                                    href="#"
                                    className="inline-block mt-6 text-white font-medium hover:underline"
                                >
                                    Read Article →
                                </Link>
                            </div>
                        </motion.article>
                    </div>
                </section>
            )}

            {/* Blog Grid */}
            <section className="py-12 px-6">
                <div className="container mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {regularPosts.map((post, index) => (
                            <motion.article
                                key={post.title}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="group"
                            >
                                <div className="relative overflow-hidden rounded-xl mb-4">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="w-full aspect-video object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                                    />
                                </div>
                                <span className="text-gray-500 text-sm uppercase tracking-wider">
                                    {post.category}
                                </span>
                                <h3 className="text-xl font-bold mt-2 mb-2 group-hover:text-gray-300 transition-colors">
                                    {post.title}
                                </h3>
                                <p className="text-gray-400 text-sm mb-4">{post.excerpt}</p>
                                <div className="flex items-center gap-4 text-xs text-gray-500">
                                    <span>{post.date}</span>
                                    <span>•</span>
                                    <span>{post.readTime}</span>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter CTA */}
            <section className="py-20 px-6 bg-gradient-to-t from-white/5 to-transparent">
                <div className="container mx-auto text-center">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Subscribe to Our Newsletter
                    </h2>
                    <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
                        Get the latest content marketing insights delivered straight to your inbox.
                    </p>
                    <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="flex-1 bg-white/5 border border-white/10 rounded-full px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-white/30"
                        />
                        <button
                            type="submit"
                            className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-200 transition-colors"
                        >
                            Subscribe
                        </button>
                    </form>
                </div>
            </section>

            <Footer />
        </main>
    );
}
