'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ContactPage() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        setIsSubmitting(true);
        // Form will submit via FormSubmit.co - we just show loading state
    };

    const contactInfo = {
        email: 'peterandy888@gmail.com',
        phone: '+234 812 974 4447',
        location: 'Ibadan, Nigeria',
        instagram: '@peterandersondesu',
        github: 'https://github.com/darrkkn1ght',
        twitter: 'https://x.com/peterandersonc',
        linkedin: 'https://www.linkedin.com/in/digital-moment-studio-a3b5053a7/',
        instagramUrl: 'https://www.instagram.com/peterandersondesu/'
    };

    if (submitted) {
        return (
            <main className="relative min-h-screen text-white flex flex-col items-center justify-center px-6 z-10">
                <div className="fixed inset-0 bg-[#020202]/90 -z-10" />
                <div className="text-center">
                    <div className="text-6xl mb-6">✓</div>
                    <h1 className="text-4xl font-bold mb-4">Message Sent!</h1>
                    <p className="text-gray-400 mb-8">Thanks for reaching out. I'll get back to you soon.</p>
                    <Link href="/" className="px-6 py-3 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform">
                        Back to Home
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="relative min-h-screen text-white flex flex-col items-center py-20 px-6 z-10">
            {/* Dark overlay */}
            <div className="fixed inset-0 bg-[#020202]/90 -z-10" />

            <div className="max-w-5xl w-full">
                <Link href="/" className="text-gray-500 hover:text-[#00d4ff] transition-colors uppercase text-xs tracking-widest mb-12 block">
                    ← Back to Home
                </Link>

                {/* Header */}
                <section className="mb-16 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold mb-4">Let's Work Together</h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Have a project in mind? I'd love to hear about it. Fill out the form below or reach out directly.
                    </p>
                </section>

                <div className="grid md:grid-cols-2 gap-12 lg:gap-20">

                    {/* Contact Info */}
                    <div>
                        <h2 className="text-xl font-bold mb-8 text-[#00d4ff]">Contact Info</h2>

                        <div className="space-y-6">
                            <a href={`mailto:${contactInfo.email}`} className="flex items-center gap-4 group">
                                <div className="w-12 h-12 flex items-center justify-center bg-white/5 border border-white/10 rounded-xl group-hover:bg-white/10 group-hover:border-[#00d4ff]/50 transition-all">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-[#00d4ff]">
                                        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                                    </svg>
                                </div>
                                <div>
                                    <div className="text-xs text-gray-500 uppercase tracking-wider">Email</div>
                                    <div className="text-white group-hover:text-[#00d4ff] transition-colors">{contactInfo.email}</div>
                                </div>
                            </a>

                            <a href={`tel:${contactInfo.phone.replace(/\s/g, '')}`} className="flex items-center gap-4 group">
                                <div className="w-12 h-12 flex items-center justify-center bg-white/5 border border-white/10 rounded-xl group-hover:bg-white/10 group-hover:border-[#39ff14]/50 transition-all">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-[#39ff14]">
                                        <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                                    </svg>
                                </div>
                                <div>
                                    <div className="text-xs text-gray-500 uppercase tracking-wider">Phone</div>
                                    <div className="text-white group-hover:text-[#39ff14] transition-colors">{contactInfo.phone}</div>
                                </div>
                            </a>

                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 flex items-center justify-center bg-white/5 border border-white/10 rounded-xl">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-[#bf00ff]">
                                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                                    </svg>
                                </div>
                                <div>
                                    <div className="text-xs text-gray-500 uppercase tracking-wider">Location</div>
                                    <div className="text-white">{contactInfo.location}</div>
                                </div>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="mt-12">
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Find me on</h3>
                            <div className="flex gap-4">
                                <a href={contactInfo.github} target="_blank" rel="noopener noreferrer"
                                    className="w-12 h-12 flex items-center justify-center bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-white/30 transition-all">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-white">
                                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.873.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                                    </svg>
                                </a>
                                <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer"
                                    className="w-12 h-12 flex items-center justify-center bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-white/30 transition-all">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-white">
                                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                                    </svg>
                                </a>
                                <a href={contactInfo.twitter} target="_blank" rel="noopener noreferrer"
                                    className="w-12 h-12 flex items-center justify-center bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-white/30 transition-all">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-white">
                                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                    </svg>
                                </a>
                                <a href={contactInfo.instagramUrl} target="_blank" rel="noopener noreferrer"
                                    className="w-12 h-12 flex items-center justify-center bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-white/30 transition-all">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-white">
                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
                        <h2 className="text-xl font-bold mb-6">Send a Message</h2>

                        <form
                            action="https://formsubmit.co/peterandy888@gmail.com"
                            method="POST"
                            onSubmit={handleSubmit}
                            className="space-y-5"
                        >
                            {/* FormSubmit hidden fields */}
                            <input type="hidden" name="_subject" value="New Portfolio Message!" />
                            <input type="hidden" name="_captcha" value="false" />
                            <input type="hidden" name="_next" value="https://peteradewale.vercel.app/contact?submitted=true" />

                            <div>
                                <label className="block text-xs text-gray-500 uppercase tracking-wider mb-2">Your Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#00d4ff] transition-colors"
                                    placeholder="John Doe"
                                />
                            </div>

                            <div>
                                <label className="block text-xs text-gray-500 uppercase tracking-wider mb-2">Your Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#00d4ff] transition-colors"
                                    placeholder="john@example.com"
                                />
                            </div>

                            <div>
                                <label className="block text-xs text-gray-500 uppercase tracking-wider mb-2">Project Type</label>
                                <input
                                    type="text"
                                    name="subject"
                                    required
                                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#00d4ff] transition-colors"
                                    placeholder="Web App / Mobile App / Freelance"
                                />
                            </div>

                            <div>
                                <label className="block text-xs text-gray-500 uppercase tracking-wider mb-2">Message</label>
                                <textarea
                                    name="message"
                                    required
                                    rows={5}
                                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#00d4ff] transition-colors resize-none"
                                    placeholder="Tell me about your project..."
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full px-6 py-4 bg-white text-black font-bold rounded-xl hover:scale-[1.02] hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? 'Sending...' : 'Send Message'}
                            </button>
                        </form>
                    </div>
                </div>

                {/* Availability Banner */}
                <div className="mt-20 text-center">
                    <div className="inline-flex items-center gap-3 px-6 py-3 bg-green-500/10 border border-green-500/30 rounded-full">
                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                        <span className="text-green-400 text-sm font-medium">Available for Remote Contracts • Full-Stack Development • React & PHP Specialist</span>
                    </div>
                </div>
            </div>
        </main>
    );
}
