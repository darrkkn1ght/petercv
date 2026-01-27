'use client';

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import ContactSection from '@/components/ContactSection';

export default function Home() {
  const [showHero, setShowHero] = useState(false);
  const introTextRef = useRef<HTMLHeadingElement>(null);
  const introContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check session storage
    const hasVisited = sessionStorage.getItem('visited');

    if (hasVisited) {
      setShowHero(true);
      if (introContainerRef.current) introContainerRef.current.style.display = 'none';
      return;
    }

    // Play animation if first visit
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setShowHero(true);
          sessionStorage.setItem('visited', 'true');
        }
      });

      // "HI." Sequence - Ref-based for reliability
      tl.to(introTextRef.current, { opacity: 1, duration: 1, delay: 0.5, ease: "power2.out" })
        .to(introTextRef.current, { opacity: 0, duration: 0.8, delay: 0.8, ease: "power2.in" })
        .to(introContainerRef.current, { display: 'none', duration: 0 }); // Remove from flow
    });

    return () => ctx.revert();
  }, []);

  return (
    <main className="relative w-full h-screen overflow-hidden bg-transparent text-white">

      {/* Intro Splash */}
      <div
        ref={introContainerRef}
        className="absolute inset-0 flex items-center justify-center z-50 pointer-events-none"
      >
        <h1
          ref={introTextRef}
          className="opacity-0 text-white font-mono text-5xl md:text-7xl tracking-tighter font-bold"
        >
          HI.
        </h1>
      </div>

      {/* Main Hero */}
      <div className={`relative z-10 flex flex-col items-center justify-center min-h-screen transition-all duration-1000 transform ${showHero ? 'opacity-100 translate-y-0 filter blur-0' : 'opacity-0 translate-y-10 filter blur-lg'}`}>

        <div className="h-screen flex flex-col items-center justify-center pointer-events-none relative w-full">
          {/* Centered Hero Text */}
          <div className="text-center space-y-4 select-none z-20">
            <h2 className="text-xs md:text-sm font-bold text-gray-500 tracking-[0.4em] uppercase">
              Hey, I'm
            </h2>

            <h1 className="text-7xl md:text-9xl font-black tracking-tighter text-white drop-shadow-2xl">
              ADEWALE PETER
            </h1>

            <h2 className="text-xs md:text-sm font-bold text-gray-500 tracking-[0.4em] uppercase mt-4">
              A Frontend Engineer
            </h2>
          </div>

          {/* Action Buttons */}
          <div className="mt-16 pointer-events-auto flex gap-6 md:gap-10 items-center z-20">
            <Link
              href="/work"
              className="group relative inline-flex items-center gap-2 text-sm font-bold tracking-widest text-white uppercase hover:text-gray-300 transition-colors"
            >
              <span className="w-8 h-px bg-white group-hover:w-12 transition-all duration-300"></span>
              <span>View Projects</span>
            </Link>

            <Link
              href="/resume.pdf" // Placeholder path
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-2 text-sm font-bold tracking-widest text-white uppercase hover:text-gray-300 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /><path d="M16 13H8" /><path d="M16 17H8" /><path d="M10 9H8" /></svg>
              <span>Resume</span>
            </Link>
          </div>

          {/* Social Icons - Bottom Left */}
          <div className="absolute bottom-10 left-10 pointer-events-auto flex gap-6 z-20 text-gray-500">
            <a href="https://github.com/darrkkn1ght" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
            </a>
            <a href="https://www.linkedin.com/in/digital-moment-studio-a3b5053a7/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
            </a>
            <a href="https://x.com/peterandersonc" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16z" /><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" /></svg>
            </a>
          </div>
        </div>

        {/* Contact Section accessible by scrolling */}
        <ContactSection />
      </div>
    </main>
  );
}
