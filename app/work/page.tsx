'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { projects, Project } from '@/data/projects';
import ProjectCarousel3D from '@/components/ProjectCarousel3D';
import ProjectModal from '@/components/ProjectModal';
import dynamic from 'next/dynamic';

export default function WorkPage() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 });

    // Track mouse position for parallax (still used by carousel)
    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({
                x: e.clientX / window.innerWidth,
                y: e.clientY / window.innerHeight
            });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const goToProject = (index: number) => {
        if (index < 0 || index >= projects.length) return;
        setCurrentIndex(index);
    };

    const nextProject = () => {
        if (currentIndex < projects.length - 1) {
            setCurrentIndex(currentIndex + 1);
        }
    };

    const prevProject = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    };

    const openModal = (project: Project) => {
        setSelectedProject(project);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setTimeout(() => setSelectedProject(null), 300);
    };

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (isModalOpen) return;
            if (e.key === 'ArrowRight') nextProject();
            if (e.key === 'ArrowLeft') prevProject();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [currentIndex, isModalOpen]);

    return (
        <>
            {/* Devicon CDN for tech stack icons */}
            <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.15.1/devicon.min.css" />

            {/* Background elements removed as per request to fix clickability issues */}


            <main className="relative min-h-screen w-full text-white overflow-hidden z-10 bg-[#050505] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1a1a1a] via-[#050505] to-[#000000]">

                {/* Header */}
                <header className="fixed top-0 left-0 w-full p-6 md:p-8 lg:p-12 z-30 flex justify-between items-start pointer-events-none">
                    <div className="pointer-events-auto">
                        <Link
                            href="/"
                            className="text-gray-500 hover:text-white transition-colors uppercase text-xs tracking-widest mb-2 block"
                        >
                            ← Back to Base
                        </Link>
                        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white/80">
                            PROJECTS
                            <span className="text-gray-600 text-sm ml-4">
                                {String(currentIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                            </span>
                        </h1>
                    </div>
                </header>

                {/* Main Content */}
                <div className="relative w-full min-h-screen flex flex-col items-center justify-center">

                    {/* 3D Carousel */}
                    <ProjectCarousel3D
                        projects={projects}
                        currentIndex={currentIndex}
                        onSelectProject={goToProject}
                        onOpenModal={openModal}
                        mousePosition={mousePosition}
                    />

                    {/* Current Project Info */}
                    <div className="text-center mt-2 px-4 relative z-20">
                        <h2 className="text-2xl md:text-3xl font-bold text-white mb-1.5 tracking-tight">
                            {projects[currentIndex].title}
                        </h2>
                        <p className="text-gray-500 text-sm md:text-base max-w-md mx-auto">
                            {projects[currentIndex].description}
                        </p>
                    </div>

                    {/* Dots Indicator */}
                    <div className="flex items-center gap-2 mt-5 relative z-20">
                        {projects.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => goToProject(index)}
                                className={`h-2 rounded-full transition-all duration-300 ${index === currentIndex
                                    ? 'w-8 bg-white'
                                    : 'w-2 bg-white/25 hover:bg-white/40'
                                    }`}
                                aria-label={`Go to project ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>

                {/* Navigation Arrows */}
                <button
                    onClick={prevProject}
                    disabled={currentIndex === 0}
                    className="fixed left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 flex items-center justify-center bg-white/5 backdrop-blur-md border border-white/10 rounded-full hover:bg-white/15 hover:border-white/25 transition-all disabled:opacity-20 disabled:cursor-not-allowed z-30"
                    aria-label="Previous project"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white">
                        <path d="M15 18l-6-6 6-6" />
                    </svg>
                </button>

                <button
                    onClick={nextProject}
                    disabled={currentIndex === projects.length - 1}
                    className="fixed right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 flex items-center justify-center bg-white/5 backdrop-blur-md border border-white/10 rounded-full hover:bg-white/15 hover:border-white/25 transition-all disabled:opacity-20 disabled:cursor-not-allowed z-30"
                    aria-label="Next project"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white">
                        <path d="M9 18l6-6-6-6" />
                    </svg>
                </button>

                {/* Keyboard Hint */}
                <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 text-gray-600 text-xs uppercase tracking-widest pointer-events-none hidden md:block">
                    Use ← → keys
                </div>

                {/* Project Modal */}
                <ProjectModal
                    project={selectedProject}
                    isOpen={isModalOpen}
                    onClose={closeModal}
                />
            </main>
        </>
    );
}
