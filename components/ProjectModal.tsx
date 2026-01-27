'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { Project } from '@/data/projects';

interface ProjectModalProps {
    project: Project | null;
    isOpen: boolean;
    onClose: () => void;
}

export default function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
    const modalRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isOpen && modalRef.current && contentRef.current) {
            // Animate in
            gsap.fromTo(modalRef.current,
                { opacity: 0 },
                { opacity: 1, duration: 0.3, ease: 'power2.out' }
            );
            gsap.fromTo(contentRef.current,
                { scale: 0.95, y: 20, opacity: 0 },
                { scale: 1, y: 0, opacity: 1, duration: 0.4, delay: 0.1, ease: 'back.out(1.2)' }
            );
        }
    }, [isOpen]);

    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') handleClose();
        };
        if (isOpen) {
            document.addEventListener('keydown', handleEsc);
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.removeEventListener('keydown', handleEsc);
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    const handleClose = () => {
        if (modalRef.current && contentRef.current) {
            gsap.to(contentRef.current, {
                scale: 0.95,
                y: 20,
                opacity: 0,
                duration: 0.2,
                ease: 'power2.in'
            });
            gsap.to(modalRef.current, {
                opacity: 0,
                duration: 0.3,
                delay: 0.1,
                onComplete: onClose
            });
        } else {
            onClose();
        }
    };

    if (!isOpen || !project) return null;

    return (
        <div
            ref={modalRef}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            onClick={handleClose}
        >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-[#050505]/90 backdrop-blur-sm" />

            {/* Modal Content */}
            <div
                ref={contentRef}
                className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#0a0a0a] border border-white/10 rounded-2xl shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header / Nav */}
                <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        <span>Projects</span>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-50">
                            <path d="M9 18l6-6-6-6" />
                        </svg>
                        <span className="text-gray-300">{project.title}</span>
                    </div>

                    <button
                        onClick={handleClose}
                        className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M18 6L6 18M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="p-6 md:p-8 space-y-8">
                    {/* Header Section */}
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                            {project.title}
                        </h2>
                        <p className="text-gray-400 text-lg">
                            {project.description}
                        </p>
                    </div>

                    {/* Main Image Preview */}
                    <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-white/5 group">
                        {/* Live indicator if active */}
                        {project.liveUrl && (
                            <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3 py-1.5 bg-black/50 backdrop-blur-md border border-white/10 rounded-full">
                                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                <span className="text-xs text-white font-medium">Live</span>
                            </div>
                        )}
                        <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                    </div>

                    {/* Details Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-[2fr,1fr] gap-8 md:gap-12">
                        {/* Left Column: Description */}
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-sm font-bold text-gray-200 mb-3">
                                    About {project.title}
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {project.description}
                                </p>
                            </div>

                            <div>
                                <h3 className="text-sm font-bold text-white mb-3">
                                    Project Details:
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {project.fullDescription}
                                </p>
                            </div>
                        </div>

                        {/* Right Column: Tech & Actions */}
                        <div className="space-y-8">
                            {/* Tech Stack */}
                            <div>
                                <h3 className="text-sm font-bold text-white mb-4">
                                    Tech Stack:
                                </h3>
                                <div className="flex flex-wrap gap-3">
                                    {project.techStack.map((tech) => (
                                        <div
                                            key={tech.name}
                                            className="group relative flex items-center justify-center p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                                            title={tech.name}
                                        >
                                            <i className={`${tech.icon} text-2xl text-gray-400 group-hover:text-white transition-colors`} />
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex flex-col gap-3">
                                {project.liveUrl && (
                                    <a
                                        href={project.liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center gap-2 w-full px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-colors"
                                    >
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                                            <polyline points="15 3 21 3 21 9" />
                                            <line x1="10" y1="14" x2="21" y2="3" />
                                        </svg>
                                        View Live
                                    </a>
                                )}
                                {project.githubUrl && (
                                    <a
                                        href={project.githubUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center gap-2 w-full px-6 py-3 bg-[#1a1a1a] border border-white/10 text-white font-medium rounded-lg hover:bg-white/10 transition-colors"
                                    >
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                            <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                                        </svg>
                                        View Code
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
