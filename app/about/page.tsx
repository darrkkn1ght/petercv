'use client';

import Link from 'next/link';
import { skills, personalInfo } from '@/data/projects';

export default function AboutPage() {
    return (
        <main className="relative min-h-screen text-white flex flex-col items-center py-20 px-6 z-10">
            {/* Dark overlay to dim the 3D background */}
            <div className="fixed inset-0 bg-[#020202]/90 -z-10" />

            <div className="max-w-3xl w-full">
                <Link href="/work" className="text-gray-500 hover:text-[#00d4ff] transition-colors uppercase text-xs tracking-widest mb-12 block">
                    ← Back to Work
                </Link>

                {/* Header */}
                <section className="mb-20">
                    <h1 className="text-4xl md:text-6xl font-bold mb-4">{personalInfo.name}</h1>
                    <h2 className="text-xl md:text-2xl text-[#00d4ff] font-mono">{personalInfo.role}</h2>
                    <p className="mt-6 text-gray-400 leading-relaxed text-lg max-w-2xl">
                        Passionate PHP Developer and Full-Stack Engineer with expertise in building responsive, scalable applications.
                        Focused on clean code, user experience, and modern web aesthetics.
                    </p>
                </section>

                {/* Tech Stack */}
                <section className="mb-20">
                    <h3 className="text-xl font-bold border-b border-gray-800 pb-4 mb-8 uppercase tracking-wider text-gray-500">Tech Stack</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div>
                            <h4 className="text-[#00d4ff] font-bold mb-4">Frontend</h4>
                            <ul className="space-y-2 text-gray-400">
                                {skills.frontend.map(skill => <li key={skill}>+ {skill}</li>)}
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-[#39ff14] font-bold mb-4">Backend</h4>
                            <ul className="space-y-2 text-gray-400">
                                {skills.backend.map(skill => <li key={skill}>+ {skill}</li>)}
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-[#bf00ff] font-bold mb-4">Tools</h4>
                            <ul className="space-y-2 text-gray-400">
                                {skills.tools.map(skill => <li key={skill}>+ {skill}</li>)}
                            </ul>
                        </div>
                    </div>
                </section>

                {/* Experience - Hardcoded from resume for now, could be dynamic */}
                <section className="mb-20">
                    <h3 className="text-xl font-bold border-b border-gray-800 pb-4 mb-8 uppercase tracking-wider text-gray-500">Experience</h3>

                    <div className="mb-10 group">
                        <div className="flex justify-between items-baseline mb-2">
                            <h4 className="text-xl font-bold group-hover:text-[#00d4ff] transition-colors">Full Stack Developer</h4>
                            <span className="font-mono text-sm text-gray-500">Jan 2024 – Present</span>
                        </div>
                        <p className="text-sm text-gray-400 mb-4">Freelance / Remote</p>
                        <ul className="list-disc list-inside space-y-2 text-gray-300">
                            <li>Built 5+ full-stack web and mobile apps (React, PHP, MySQL).</li>
                            <li>Developed Habitify (React Native) and ShopNow (E-commerce).</li>
                        </ul>
                    </div>

                    <div className="mb-10 group">
                        <div className="flex justify-between items-baseline mb-2">
                            <h4 className="text-xl font-bold group-hover:text-[#00d4ff] transition-colors">Founder & Community Lead</h4>
                            <span className="font-mono text-sm text-gray-500">2022 – Present</span>
                        </div>
                        <p className="text-sm text-gray-400 mb-4">OtakuHub</p>
                        <ul className="list-disc list-inside space-y-2 text-gray-300">
                            <li>Led a community of 1000+ members.</li>
                            <li>Managed branding, events, and creative direction.</li>
                        </ul>
                    </div>
                </section>

                {/* Contact */}
                <section>
                    <h3 className="text-xl font-bold border-b border-gray-800 pb-4 mb-8 uppercase tracking-wider text-gray-500">Contact</h3>
                    <div className="bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-sm">
                        <div className="flex flex-col md:flex-row gap-8 justify-between items-center">
                            <div>
                                <p className="text-gray-400 mb-2">Available for new opportunities</p>
                                <a href={`mailto:${personalInfo.email}`} className="text-2xl font-bold hover:text-[#00d4ff] transition-colors">
                                    {personalInfo.email}
                                </a>
                            </div>
                            <a
                                href={`mailto:${personalInfo.email}`}
                                className="px-8 py-3 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform"
                            >
                                Say Hello
                            </a>
                        </div>
                    </div>
                </section>

            </div>
        </main>
    );
}
