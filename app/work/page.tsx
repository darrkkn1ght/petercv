'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { projects } from '@/data/projects';
import Image from 'next/image';

export default function WorkPage() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const containerRef = useRef<HTMLDivElement>(null);
    const isAnimating = useRef(false);

    useEffect(() => {
        // Initial entrance animation
        const currentSlide = containerRef.current?.children[currentIndex];
        if (currentSlide) {
            gsap.fromTo(currentSlide.querySelector('.project-img'),
                { scale: 1.2, opacity: 0 },
                { scale: 1, opacity: 1, duration: 1.2, ease: "power3.out" }
            );
            gsap.fromTo(currentSlide.querySelector('.project-info'),
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, delay: 0.3, ease: "power3.out" }
            );
        }
    }, []);

    const changeSlide = (direction: 'next' | 'prev') => {
        if (isAnimating.current) return;

        const nextIndex = direction === 'next' ? currentIndex + 1 : currentIndex - 1;

        if (nextIndex < 0 || nextIndex >= projects.length) return;

        isAnimating.current = true;

        const currentSlide = containerRef.current?.children[currentIndex] as HTMLElement;
        const nextSlide = containerRef.current?.children[nextIndex] as HTMLElement;

        // Animate OUT
        const outX = direction === 'next' ? -200 : 200;

        gsap.to(currentSlide.querySelector('.project-img'), {
            x: outX,
            opacity: 0,
            scale: 0.8,
            duration: 0.8,
            ease: "power3.inOut"
        });

        gsap.to(currentSlide.querySelector('.project-info'), {
            y: -50,
            opacity: 0,
            duration: 0.5,
            ease: "power2.in"
        });

        // Animate IN
        const inX = direction === 'next' ? 200 : -200;

        gsap.fromTo(nextSlide.querySelector('.project-img'),
            { x: inX, opacity: 0, scale: 1.2, display: 'block' },
            { x: 0, opacity: 1, scale: 1, duration: 1, ease: "power3.out", delay: 0.1 }
        );

        gsap.fromTo(nextSlide.querySelector('.project-info'),
            { y: 100, opacity: 0, display: 'block' },
            {
                y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.3, onComplete: () => {
                    isAnimating.current = false;
                }
            }
        );

        setCurrentIndex(nextIndex);
    };

    const handleWheel = (e: React.WheelEvent) => {
        if (e.deltaY > 50) changeSlide('next');
        if (e.deltaY < -50) changeSlide('prev');
    };

    return (
        <main className="h-screen w-full bg-[#0a0a0a] text-white overflow-hidden flex flex-col relative" onWheel={handleWheel}>

            {/* Header */}
            <header className="absolute top-0 left-0 w-full p-8 md:p-12 z-30 flex justify-between items-start pointer-events-none">
                <div className="pointer-events-auto">
                    <Link href="/" className="text-gray-500 hover:text-white transition-colors uppercase text-xs tracking-widest mb-2 block">
                        ← Back to Base
                    </Link>
                    <h1 className="text-2xl font-bold tracking-tight text-white/80">
                        SELECTED WORK <span className="text-gray-600 text-sm ml-4">0{currentIndex + 1} / 0{projects.length}</span>
                    </h1>
                </div>
            </header>

            {/* Slider Container */}
            <div ref={containerRef} className="relative w-full h-full flex items-center justify-center perspective-1000">
                {projects.map((project, index) => (
                    <div
                        key={index}
                        className={`absolute top-0 left-0 w-full h-full flex items-center justify-center p-4 md:p-20 transition-all duration-500 ${index === currentIndex ? 'z-10 pointer-events-auto' : 'z-0 pointer-events-none opacity-0'}`}
                    >
                        <div className="relative w-full max-w-6xl h-[70vh] flex flex-col md:flex-row items-center gap-12">

                            {/* Image Side */}
                            <div className="project-img relative w-full md:w-2/3 h-full overflow-hidden rounded-lg bg-[#111] shadow-2xl origin-center">
                                <div className="absolute inset-0 bg-gray-800 animate-pulse" />
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover"
                                    priority={index < 2}
                                />
                                {/* Overlay Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60" />
                            </div>

                            {/* Info Side */}
                            <div className="project-info w-full md:w-1/3 flex flex-col justify-center items-start z-10">
                                <h2 className="text-5xl md:text-7xl font-bold mb-4 leading-none tracking-tighter text-white mix-blend-difference">
                                    {project.title}
                                </h2>
                                <div className="flex flex-wrap gap-2 mb-8">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="px-3 py-1 border border-white/20 rounded-full text-xs text-gray-400 uppercase tracking-widest">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <p className="text-lg text-gray-400 mb-8 leading-relaxed max-w-md">
                                    {project.description}
                                </p>
                                <button className="px-8 py-4 bg-white text-black font-bold uppercase tracking-widest hover:scale-105 transition-transform">
                                    View Project
                                </button>
                            </div>

                        </div>
                    </div>
                ))}
            </div>

            {/* Navigation Indicators */}
            <div className="absolute bottom-12 right-12 flex gap-4 z-30">
                <button onClick={() => changeSlide('prev')} disabled={currentIndex === 0} className="p-4 border border-white/10 rounded-full hover:bg-white hover:text-black transition-colors disabled:opacity-30">
                    ↑
                </button>
                <button onClick={() => changeSlide('next')} disabled={currentIndex === projects.length - 1} className="p-4 border border-white/10 rounded-full hover:bg-white hover:text-black transition-colors disabled:opacity-30">
                    ↓
                </button>
            </div>

        </main>
    );
}
