'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects } from '@/data/projects';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

export default function WorkPage() {
    const containerRef = useRef<HTMLDivElement>(null);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current || !scrollContainerRef.current) return;

        const container = containerRef.current;
        const scrollContainer = scrollContainerRef.current;

        // Calculate total scroll width
        const scrollWidth = scrollContainer.scrollWidth - window.innerWidth;

        // Create horizontal scroll animation
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: container,
                start: 'top top',
                end: () => `+=${scrollWidth}`,
                scrub: 1,
                pin: true,
                anticipatePin: 1,
                invalidateOnRefresh: true,
            }
        });

        tl.to(scrollContainer, {
            x: -scrollWidth,
            ease: 'none'
        });

        // Parallax effect on project images
        gsap.utils.toArray('.project-card').forEach((card: any, index) => {
            const img = card.querySelector('.project-img');

            gsap.fromTo(img,
                { scale: 1.2 },
                {
                    scale: 1,
                    scrollTrigger: {
                        trigger: card,
                        start: 'left right',
                        end: 'right left',
                        scrub: 1,
                        containerAnimation: tl,
                    }
                }
            );
        });

        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    }, []);

    return (
        <main ref={containerRef} className="h-screen w-full bg-transparent text-white overflow-hidden relative">

            {/* Header */}
            <header className="fixed top-0 left-0 w-full p-8 md:p-12 z-30 flex justify-between items-start pointer-events-none">
                <div className="pointer-events-auto">
                    <Link href="/" className="text-gray-500 hover:text-white transition-colors uppercase text-xs tracking-widest mb-2 block">
                        ← Back to Base
                    </Link>
                    <h1 className="text-2xl font-bold tracking-tight text-white/80">
                        SELECTED WORK <span className="text-gray-600 text-sm ml-4">{projects.length} Projects</span>
                    </h1>
                </div>
            </header>

            {/* Horizontal Scroll Container */}
            <div ref={scrollContainerRef} className="flex items-center h-screen will-change-transform">
                {/* Spacer for first project */}
                <div className="w-screen flex-shrink-0" />

                {/* Projects */}
                {projects.map((project, index) => (
                    <div
                        key={index}
                        className="project-card flex-shrink-0 w-screen h-screen flex items-center justify-center px-8 md:px-20"
                    >
                        <div className="relative w-full max-w-7xl h-[80vh] flex flex-col md:flex-row items-center gap-12">

                            {/* Image Side */}
                            <div className="project-img-container relative w-full md:w-3/5 h-full overflow-hidden rounded-2xl bg-[#111] shadow-2xl">
                                <div className="project-img relative w-full h-full">
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        className="object-cover"
                                        priority={index < 2}
                                    />
                                    {/* Overlay Gradient */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                </div>
                            </div>

                            {/* Info Side */}
                            <div className="w-full md:w-2/5 flex flex-col justify-center items-start z-10 space-y-6">
                                <div className="text-xs font-bold text-gray-500 tracking-[0.4em] uppercase">
                                    Project {String(index + 1).padStart(2, '0')}
                                </div>

                                <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white leading-none">
                                    {project.title}
                                </h2>

                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="px-3 py-1 border border-white/20 rounded-full text-xs text-gray-400 uppercase tracking-widest">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <p className="text-lg text-gray-400 leading-relaxed max-w-md">
                                    {project.description}
                                </p>

                                {project.link && (
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-8 py-4 bg-white text-black font-bold uppercase tracking-widest hover:scale-105 transition-transform rounded-full"
                                    >
                                        View Project
                                    </a>
                                )}
                            </div>

                        </div>
                    </div>
                ))}

                {/* Spacer for last project */}
                <div className="w-screen flex-shrink-0" />
            </div>

            {/* Scroll Indicator */}
            <div className="fixed bottom-12 right-12 z-30 flex items-center gap-4 text-gray-500 text-sm uppercase tracking-widest pointer-events-none">
                <span>Scroll</span>
                <div className="w-16 h-[1px] bg-gray-500" />
                <span>→</span>
            </div>

        </main>
    );
}
