import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-black border-t border-white/10">
            <div className="container mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="md:col-span-2">
                        <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-gray-200 to-gray-500 bg-clip-text text-transparent">
                            TAGGIFY
                        </h2>
                        <p className="text-gray-400 max-w-md">
                            Transform your brand with data-driven content marketing strategies
                            that engage, convert, and grow your audience.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">
                            Quick Links
                        </h3>
                        <ul className="space-y-3">
                            {['Services', 'About', 'Blog', 'Contact'].map((item) => (
                                <li key={item}>
                                    <Link
                                        href={`/${item.toLowerCase()}`}
                                        className="text-gray-400 hover:text-white transition-colors"
                                    >
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">
                            Services
                        </h3>
                        <ul className="space-y-3">
                            {['Content Strategy', 'SEO Writing', 'Social Media', 'Email Marketing'].map((item) => (
                                <li key={item}>
                                    <span className="text-gray-400">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom */}
                <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">
                        © 2024 Taggify. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        {['Privacy Policy', 'Terms of Service'].map((item) => (
                            <Link
                                key={item}
                                href="#"
                                className="text-gray-500 hover:text-white transition-colors text-sm"
                            >
                                {item}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
