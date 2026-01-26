'use client';

import { useState } from 'react';

export default function ContactSection() {
    const [formState, setFormState] = useState({
        name: '',
        email: '',
        message: ''
    });

    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('submitting');

        try {
            const formData = new FormData();
            formData.append('name', formState.name);
            formData.append('email', formState.email);
            formData.append('message', formState.message);
            formData.append('_subject', `Portfolio Contact from ${formState.name}`);
            formData.append('_captcha', 'false');
            // Use JSON response for AJAX
            formData.append('_template', 'table');

            const response = await fetch('https://formsubmit.co/ajax/peteradewaletomiwa@gmail.com', {
                method: 'POST',
                body: formData
            });

            if (response.ok) {
                setStatus('success');
                setFormState({ name: '', email: '', message: '' });
            } else {
                setStatus('error');
            }
        } catch (error) {
            console.error('Form error:', error);
            setStatus('error');
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormState({
            ...formState,
            [e.target.name]: e.target.value
        });
    };

    if (status === 'success') {
        return (
            <section id="contact" className="py-32 px-6 flex flex-col items-center justify-center text-center relative z-10 min-h-[600px]">
                <div className="bg-white/5 backdrop-blur-md p-12 rounded-2xl border border-white/10 shadow-2xl slide-in">
                    <h2 className="text-4xl font-bold mb-4 text-[#00d4ff]">Message Sent!</h2>
                    <p className="text-gray-300 text-lg mb-8">Thanks for reaching out. I'll get back to you shortly.</p>
                    <button
                        onClick={() => setStatus('idle')}
                        className="px-8 py-3 bg-white text-black font-bold uppercase tracking-widest rounded-full hover:bg-[#00d4ff] transition-colors"
                    >
                        Send Another
                    </button>
                </div>
            </section>
        );
    }

    return (
        <section id="contact" className="py-32 px-6 flex flex-col items-center justify-center text-center relative z-10">
            <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50">
                Let's Create.
            </h2>
            <p className="text-gray-400 max-w-xl mb-12 text-lg">
                Available for freelance projects and new opportunities. Drop me a line if you want to build something extraordinary.
            </p>

            <form onSubmit={handleSubmit} className="w-full max-w-md flex flex-col gap-6 backdrop-blur-md md:backdrop-blur-xl bg-black/40 p-8 rounded-2xl border border-white/10 shadow-2xl relative">
                {status === 'submitting' && (
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm z-20 flex items-center justify-center rounded-2xl">
                        <div className="w-8 h-8 border-4 border-[#00d4ff] border-t-transparent rounded-full animate-spin"></div>
                    </div>
                )}

                <div className="flex flex-col text-left gap-2">
                    <label htmlFor="name" className="text-sm font-bold uppercase tracking-widest text-gray-500">Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formState.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="bg-white/5 border border-white/10 rounded-lg p-4 text-white placeholder-gray-600 focus:outline-none focus:border-[#00d4ff]/50 transition-colors"
                    />
                </div>

                <div className="flex flex-col text-left gap-2">
                    <label htmlFor="email" className="text-sm font-bold uppercase tracking-widest text-gray-500">Email</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formState.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="bg-white/5 border border-white/10 rounded-lg p-4 text-white placeholder-gray-600 focus:outline-none focus:border-[#00d4ff]/50 transition-colors"
                    />
                </div>

                <div className="flex flex-col text-left gap-2">
                    <label htmlFor="message" className="text-sm font-bold uppercase tracking-widest text-gray-500">Message</label>
                    <textarea
                        id="message"
                        name="message"
                        required
                        value={formState.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Tell me about your project..."
                        className="bg-white/5 border border-white/10 rounded-lg p-4 text-white placeholder-gray-600 focus:outline-none focus:border-[#00d4ff]/50 transition-colors resize-none"
                    />
                </div>

                <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="mt-4 px-8 py-4 bg-white text-black font-bold uppercase tracking-widest rounded-full hover:scale-105 hover:bg-[#00d4ff] transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(0,212,255,0.5)] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {status === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>

                {status === 'error' && (
                    <p className="text-red-400 text-sm mt-2">Something went wrong. Please try again or email directly.</p>
                )}
            </form>

            <div className="mt-16 flex gap-8 text-gray-500">
                <a href="#" className="hover:text-white transition-colors">Twitter</a>
                <a href="#" className="hover:text-white transition-colors">GitHub</a>
                <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            </div>
        </section>
    );
}
