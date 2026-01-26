'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { projects } from '@/data/projects';
import Image from 'next/image';

export default function WorkPage() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);

    const goToProject = (index: number) => {
        if (isAnimating || index === currentIndex || index < 0 || index >= projects.length) return;

        setIsAnimating(true);

        // Animate out current card
        gsap.to('.main-card', {
            scale: 0.8,
            opacity: 0,
            duration: 0.4,
            ease: 'power2.in',
            onComplete: () => {
                setCurrentIndex(index);
                // Animate in new card
                gsap.fromTo('.main-card',
                    { scale: 0.8, opacity: 0 },
                    {
                        scale: 1,
                        opacity: 1,
                        duration: 0.5,
                        ease: 'power2.out',
                        onComplete: () => setIsAnimating(false)
                    }
                );
            }
        });
    };

    const nextProject = () => goToProject(currentIndex + 1);
    const prevProject = () => goToProject(currentIndex - 1);

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight') nextProject();
            if (e.key === 'ArrowLeft') prevProject();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [currentIndex]);

    const currentProject = projects[currentIndex];
    const prevPreview = currentIndex > 0 ? projects[currentIndex - 1] : null;
    const nextPreview = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

    return (
        <main className="h-screen w-full bg-transparent text-white overflow-hidden relative flex items-center justify-center">

            {/* Header */}
            <header className="fixed top-0 left-0 w-full p-8 md:p-12 z-30 flex justify-between items-start pointer-events-none">
                <div className="pointer-events-auto">
                    <Link href="/" className="text-gray-500 hover:text-white transition-colors uppercase text-xs tracking-widest mb-2 block">
                        ← Back to Base
                    </Link>
                    <h1 className="text-2xl font-bold tracking-tight text-white/80">
                        SELECTED WORK <span className="text-gray-600 text-sm ml-4">{String(currentIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
                    </h1>
                </div>
            </header>

            {/* Carousel Container */}
            <div className="relative w-full h-full flex items-center justify-center px-4 md:px-8">

                {/* Previous Preview Card */}
                {prevPreview && (
                    <button
                        onClick={prevProject}
                        className="hidden md:block absolute left-8 lg:left-20 z-10 w-64 h-96 opacity-40 hover:opacity-60 transition-opacity group"
                        disabled={isAnimating}
                    >
                        <div className="relative w-full h-full bg-black/30 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden">
                            <Image
                                src={prevPreview.image}
                                alt={prevPreview.title}
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors" />
                            <div className="absolute bottom-4 left-4 right-4">
                                <p className="text-sm font-bold text-white/80">{prevPreview.title}</p>
                            </div>
                        </div>
                    </button>
                )}

                {/* Main Card (Center) */}
                <div className="main-card relative w-full max-w-5xl h-[85vh] z-20">
                    <div className="relative w-full h-full bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.4)]">

                        {/* Card Inner Container */}
                        <div className="relative w-full h-full flex flex-col md:flex-row">

                            {/* Image Side - 60% */}
                            <div className="relative w-full md:w-[60%] h-full overflow-hidden">
                                <Image
                                    src={currentProject.image}
                                    alt={currentProject.title}
                                    fill
                                    className="object-cover"
                                    priority
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent md:bg-gradient-to-r md:from-black/60 md:via-transparent md:to-transparent" />
                            </div>

                            {/* Info Side - 40% */}
                            <div className="absolute md:relative bottom-0 left-0 right-0 md:w-[40%] p-8 md:p-12 flex flex-col justify-center z-10 bg-gradient-to-t from-black/90 via-black/70 to-transparent md:bg-transparent">

                                <div className="text-xs font-bold text-gray-500 tracking-[0.4em] uppercase mb-4">
                                    Project {String(currentIndex + 1).padStart(2, '0')}
                                </div>

                                <h2 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter text-white leading-none mb-6">
                                    {currentProject.title}
                                </h2>

                                <div className="flex flex-wrap gap-2 mb-6">
                                    {currentProject.tags.map(tag => (
                                        <span
                                            key={tag}
                                            className="px-3 py-1.5 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full text-xs text-gray-300 uppercase tracking-widest"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <p className="text-base md:text-lg text-gray-300 leading-relaxed mb-8 max-w-md">
                                    {currentProject.description}
                                </p>

                                {currentProject.link ? (
                                    <a
                                        href={currentProject.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black font-bold uppercase tracking-widest hover:scale-105 transition-transform rounded-full shadow-lg w-fit"
                                    >
                                        View Project
                                        <span>→</span>
                                    </a>
                                ) : (
                                    <button className="inline-flex items-center gap-3 px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-bold uppercase tracking-widest hover:bg-white/20 transition-all rounded-full w-fit">
                                        Coming Soon
                                    </button>
                                )}
                            </div>

                        </div>

                        {/* Inner Glow */}
                        <div className="absolute inset-0 rounded-3xl shadow-[inset_0_0_60px_rgba(255,255,255,0.03)] pointer-events-none" />
                    </div>
                </div>

                {/* Next Preview Card */}
                {nextPreview && (
                    <button
                        onClick={nextProject}
                        className="hidden md:block absolute right-8 lg:right-20 z-10 w-64 h-96 opacity-40 hover:opacity-60 transition-opacity group"
                        disabled={isAnimating}
                    >
                        <div className="relative w-full h-full bg-black/30 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden">
                            <Image
                                src={nextPreview.image}
                                alt={nextPreview.title}
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors" />
                            <div className="absolute bottom-4 left-4 right-4">
                                <p className="text-sm font-bold text-white/80">{nextPreview.title}</p>
                            </div>
                        </div>
                    </button>
                )}

            </div>

            {/* Navigation Arrows (Mobile & Desktop) */}
            <div className="fixed bottom-12 right-12 flex gap-4 z-30">
                <button
                    onClick={prevProject}
                    disabled={currentIndex === 0 || isAnimating}
                    className="p-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full hover:bg-white hover:text-black transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                >
                    ←
                </button>
                <button
                    onClick={nextProject}
                    disabled={currentIndex === projects.length - 1 || isAnimating}
                    className="p-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full hover:bg-white hover:text-black transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                >
                    →
                </button>
            </div>

            {/* Keyboard Hint */}
            <div className="fixed bottom-12 left-12 z-30 text-gray-500 text-xs uppercase tracking-widest pointer-events-none hidden md:block">
                Use ← → keys
            </div>

        </main>
    );
}
