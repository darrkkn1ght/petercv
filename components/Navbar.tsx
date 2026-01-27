'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';

export default function Navbar() {
    const pathname = usePathname();

    return (
        <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 py-6 pointer-events-none text-white">
            {/* Logo */}
            <div className="pointer-events-auto">
                <Link href="/" className="block relative w-16 h-16 md:w-24 md:h-24">
                    <Image
                        src="/logo.png"
                        alt="Logo"
                        fill
                        className="object-contain" // Keep aspect ratio
                        priority
                    />
                </Link>
            </div>

            {/* Right Side Links */}
            <div className="pointer-events-auto flex items-center gap-8 md:gap-12">
                <Link
                    href="/work"
                    className={`text-xs md:text-sm font-medium tracking-widest uppercase transition-all hover:text-gray-300 ${pathname === '/work' ? 'text-white border-b border-white' : 'text-gray-400'}`}
                >
                    Projects
                </Link>
                <Link
                    href="/contact"
                    className={`text-xs md:text-sm font-medium tracking-widest uppercase transition-all hover:text-gray-300 ${pathname === '/contact' ? 'text-white border-b border-white' : 'text-gray-400'}`}
                >
                    Contact
                </Link>

                {/* Theme Toggle / Icon Placeholder */}
                <button className="text-gray-400 hover:text-white transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="5"></circle>
                        <line x1="12" y1="1" x2="12" y2="3"></line>
                        <line x1="12" y1="21" x2="12" y2="23"></line>
                        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                        <line x1="1" y1="12" x2="3" y2="12"></line>
                        <line x1="21" y1="12" x2="23" y2="12"></line>
                        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                    </svg>
                </button>
            </div>
        </nav>
    );
}
