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

        <div className="h-screen flex flex-col items-center justify-center pointer-events-none">
          <div className="text-center space-y-6 select-none">
            <h2 className="text-xs md:text-sm font-bold text-gray-500 tracking-[0.4em] uppercase">
              Front-End Engineer
            </h2>

            {/* White Bold Typography */}
            <h1 className="text-7xl md:text-9xl font-black tracking-tighter text-white drop-shadow-2xl">
              ADEWALE PETER
            </h1>
          </div>

          <div className="mt-16 pointer-events-auto">
            <Link
              href="/work"
              className="group relative inline-flex items-center gap-4 px-8 py-4 bg-transparent border border-white/20 hover:border-white transition-all duration-300 rounded-full"
            >
              <span className="text-sm font-bold tracking-widest text-white uppercase">
                View Projects
              </span>
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </Link>
          </div>
        </div>

        {/* Contact Section accessible by scrolling */}
        <ContactSection />
      </div>
    </main>
  );
}
