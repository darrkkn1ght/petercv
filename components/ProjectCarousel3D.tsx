'use client';

import { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { Project } from '@/data/projects';

interface ProjectCarousel3DProps {
    projects: Project[];
    currentIndex: number;
    onSelectProject: (index: number) => void;
    onOpenModal: (project: Project) => void;
    mousePosition: { x: number; y: number };
}

export default function ProjectCarousel3D({
    projects,
    currentIndex,
    onSelectProject,
    onOpenModal,
    mousePosition
}: ProjectCarousel3DProps) {
    const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
    const containerRef = useRef<HTMLDivElement>(null);
    const [isTransitioning, setIsTransitioning] = useState(false);

    // Animate cards when currentIndex changes
    useEffect(() => {
        animateCards();
    }, [currentIndex]);

    // Parallax effect based on mouse position
    useEffect(() => {
        if (containerRef.current) {
            const xOffset = (mousePosition.x - 0.5) * 30; // -15 to +15px
            const yOffset = (mousePosition.y - 0.5) * 15; // -7.5 to +7.5px

            gsap.to(containerRef.current, {
                x: xOffset,
                y: yOffset,
                duration: 0.8,
                ease: 'power2.out'
            });
        }
    }, [mousePosition]);

    // Cursor tilt for center card
    useEffect(() => {
        const centerCard = cardsRef.current[currentIndex];
        if (centerCard && !isTransitioning) {
            const rotateY = (mousePosition.x - 0.5) * 8; // -4 to +4 degrees
            const rotateX = (mousePosition.y - 0.5) * -6; // -3 to +3 degrees

            gsap.to(centerCard, {
                rotateY: rotateY,
                rotateX: rotateX,
                duration: 0.5,
                ease: 'power2.out'
            });
        }
    }, [mousePosition, currentIndex, isTransitioning]);

    const animateCards = () => {
        setIsTransitioning(true);

        cardsRef.current.forEach((card, index) => {
            if (!card) return;

            const offset = index - currentIndex;

            let x = 0;
            let z = 0;
            let rotateY = 0;
            let scale = 1;
            let opacity = 1;
            let blur = 0;

            if (offset === 0) {
                // Center card - large and prominent
                x = 0;
                z = 0;
                rotateY = 0;
                scale = 1;
                opacity = 1;
                blur = 0;
            } else if (offset === -1) {
                // Left card
                x = -480;
                z = -200;
                rotateY = 35;
                scale = 0.78;
                opacity = 0.65;
                blur = 2;
            } else if (offset === 1) {
                // Right card
                x = 480;
                z = -200;
                rotateY = -35;
                scale = 0.78;
                opacity = 0.65;
                blur = 2;
            } else if (offset === -2) {
                // Far left
                x = -800;
                z = -400;
                rotateY = 45;
                scale = 0.55;
                opacity = 0.35;
                blur = 4;
            } else if (offset === 2) {
                // Far right
                x = 800;
                z = -400;
                rotateY = -45;
                scale = 0.55;
                opacity = 0.35;
                blur = 4;
            } else {
                // Hidden
                x = offset > 0 ? 1100 : -1100;
                z = -600;
                rotateY = offset > 0 ? -50 : 50;
                scale = 0.4;
                opacity = 0;
                blur = 6;
            }

            gsap.set(card, {
                transformPerspective: 1800,
                force3D: true
            });

            gsap.to(card, {
                x,
                z,
                rotateY,
                scale,
                opacity,
                filter: `blur(${blur}px)`,
                duration: 0.7,
                ease: 'power3.out',
                force3D: true,
                onComplete: () => {
                    if (offset === 0) setIsTransitioning(false);
                }
            });

            // Set z-index and pointer-events based on position
            card.style.zIndex = offset === 0 ? '100' : Math.abs(offset) === 1 ? '5' : '1';
            card.style.pointerEvents = offset === 0 ? 'auto' : 'none';
        });
    };

    const handleCardClick = (index: number) => {
        if (index === currentIndex) {
            // Focus mode: zoom card forward, then open modal
            const card = cardsRef.current[index];
            if (card) {
                gsap.to(card, {
                    scale: 1.1,
                    z: 100,
                    duration: 0.3,
                    ease: 'power2.out',
                    onComplete: () => {
                        onOpenModal(projects[index]);
                        // Reset after modal opens
                        gsap.to(card, {
                            scale: 1,
                            z: 0,
                            duration: 0.3,
                            ease: 'power2.out'
                        });
                    }
                });
            }
        } else {
            onSelectProject(index);
        }
    };

    return (
        <div
            className="relative w-full h-[75vh] md:h-[85vh] flex items-center justify-center overflow-visible pointer-events-none"
            style={{ perspective: '1800px' }}
        >
            <div
                ref={containerRef}
                className="relative w-full h-full flex items-center justify-center pointer-events-none"
                style={{ transformStyle: 'preserve-3d' }}
            >
                {projects.map((project, index) => {
                    const isCurrent = index === currentIndex;

                    return (
                        <div
                            key={project.id}
                            ref={(el) => { cardsRef.current[index] = el; }}
                            className="absolute cursor-pointer pointer-events-auto group"
                            style={{
                                transformStyle: 'preserve-3d',
                                width: 'min(500px, 88vw)',
                                height: 'min(650px, 78vh)',
                                // Initial z-index to ensure visibility before GSAP takes over
                                zIndex: index === currentIndex ? 100 : 1
                            }}
                            onClick={(e) => {
                                e.stopPropagation(); // Stop bubbling
                                handleCardClick(index);
                            }}
                        >
                            {/* Edge Lighting / Rim Light Effect - Only on current */}
                            {isCurrent && (
                                <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-br from-white/20 via-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                            )}

                            {/* Card Container */}
                            <div className={`
                                relative w-full h-full 
                                bg-gradient-to-b from-[#151515] to-[#080808]
                                rounded-3xl overflow-hidden 
                                transition-all duration-500
                                ${isCurrent
                                    ? 'border-2 border-white/25 shadow-[0_25px_80px_rgba(0,0,0,0.8)] group-hover:shadow-[0_35px_100px_rgba(0,0,0,0.9)] group-hover:border-white/40'
                                    : 'border border-white/10 shadow-2xl'
                                }
                            `}>

                                {/* Full Image Section */}
                                <div className="relative h-[70%] w-full overflow-hidden">
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                                        priority={Math.abs(index - currentIndex) <= 1}
                                    />
                                    {/* Vignette overlays */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-80 pointer-events-none" />
                                    <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-transparent pointer-events-none" />

                                    {/* Click hint on current card */}
                                    {isCurrent && (
                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                                            <div className="px-5 py-2.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-sm text-white font-medium shadow-lg">
                                                Click to view details
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Content Section */}
                                <div className="p-5 md:p-6 h-[30%] flex flex-col justify-center">
                                    {/* Title - Strong hierarchy */}
                                    <h3 className={`
                                        text-xl md:text-2xl font-bold mb-2 line-clamp-1 tracking-tight
                                        ${isCurrent ? 'text-white' : 'text-white/80'}
                                    `}>
                                        {project.title}
                                    </h3>

                                    {/* Description - Reduced opacity for hierarchy */}
                                    <p className="text-gray-500 text-sm mb-4 line-clamp-2 leading-relaxed">
                                        {project.description}
                                    </p>

                                    {/* Tech Stack Icons */}
                                    <div className="flex items-center gap-2.5">
                                        {project.techStack.slice(0, 5).map((tech) => (
                                            <div
                                                key={tech.name}
                                                className={`
                                                    w-8 h-8 flex items-center justify-center rounded-lg transition-all duration-300
                                                    ${isCurrent
                                                        ? 'bg-white/10 border border-white/15 hover:bg-white/20 hover:border-white/30'
                                                        : 'bg-white/5 border border-white/10'
                                                    }
                                                `}
                                                title={tech.name}
                                            >
                                                <i className={`${tech.icon} text-base ${isCurrent ? 'text-white/80' : 'text-white/50'}`} />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Glow Effect for Center Card */}
                            {isCurrent && (
                                <div className={`absolute -inset-4 bg-gradient-to-r ${project.color} rounded-[2rem] blur-3xl opacity-15 group-hover:opacity-25 transition-opacity duration-500 pointer-events-none -z-10`} />
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
