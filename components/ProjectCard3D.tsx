'use client';

import { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { Project } from '@/data/projects';

export default function ProjectCard3D({ project }: { project: Project }) {
    const cardRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const glowRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current || !contentRef.current) return;

        // Disable tilt on mobile/tablets for performance and better touch scrolling
        if (typeof window !== 'undefined' && window.innerWidth < 1024) return;

        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -10; // Max 10 deg rotation
        const rotateY = ((x - centerX) / centerX) * 10;

        gsap.to(cardRef.current, {
            rotateX: rotateX,
            rotateY: rotateY,
            duration: 0.4,
            ease: "power2.out",
            transformPerspective: 1000
        });

        if (glowRef.current) {
            gsap.to(glowRef.current, {
                left: x,
                top: y,
                duration: 0.4,
                opacity: 1
            });
        }
    };

    const handleMouseLeave = () => {
        if (!cardRef.current) return;

        gsap.to(cardRef.current, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.6,
            ease: "elastic.out(1, 0.5)"
        });

        if (glowRef.current) {
            gsap.to(glowRef.current, {
                opacity: 0,
                duration: 0.4
            });
        }
    };

    return (
        <div
            className="perspective-1000 w-full h-full min-h-[400px]"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <div
                ref={cardRef}
                className="w-full h-full relative bg-[#0a0a0a] border border-white/5 rounded-xl overflow-hidden shadow-2xl transition-all"
                style={{ transformStyle: 'preserve-3d' }}
            >
                {/* Glow Effect */}
                <div
                    ref={glowRef}
                    className={`absolute w-[200px] h-[200px] bg-gradient-to-r ${project.color} blur-[100px] opacity-0 pointer-events-none -translate-x-1/2 -translate-y-1/2 z-0`}
                />

                {/* Image */}
                <div className="relative h-48 w-full overflow-hidden border-b border-white/5">
                    {/* Using a placeholder if image fails, but designed to work with real paths */}
                    <div className="absolute inset-0 bg-gray-800 animate-pulse" />
                    {/* Real Image */}
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                </div>

                {/* Content */}
                <div ref={contentRef} className="p-6 relative z-10 bg-black/50 backdrop-blur-sm h-full translate-z-10">
                    <h3 className="text-2xl font-bold mb-2 text-white">{project.title}</h3>
                    <p className="text-gray-400 text-sm mb-4 line-clamp-3">{project.description}</p>

                    <div className="flex flex-wrap gap-2 mt-auto">
                        {project.tags.map(tag => (
                            <span key={tag} className="text-xs px-2 py-1 bg-white/5 border border-white/10 rounded text-gray-300">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
