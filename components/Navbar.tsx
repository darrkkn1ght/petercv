'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const pathname = usePathname();

    const navItems = [
        { name: 'Home', path: '/' },
        { name: 'Work', path: '/work' },
        { name: 'About', path: '/about' },
    ];

    return (
        <nav className="fixed top-6 left-0 w-full z-50 flex justify-center pointer-events-none">
            <div className="pointer-events-auto bg-white/5 backdrop-blur-md border border-white/10 px-6 py-3 rounded-full flex gap-8 items-center shadow-2xl">
                {navItems.map((item) => (
                    <Link
                        key={item.path}
                        href={item.path}
                        className={`text-sm font-bold uppercase tracking-widest transition-colors ${pathname === item.path ? 'text-white' : 'text-gray-500 hover:text-gray-300'
                            }`}
                    >
                        {item.name}
                    </Link>
                ))}
                {/* Contact Separator */}
                <div className="w-px h-4 bg-white/20"></div>
                <Link
                    href="/contact"
                    className={`text-sm font-bold uppercase tracking-widest transition-colors ${pathname === '/contact'
                            ? 'text-[#00d4ff]'
                            : 'text-[#00d4ff] hover:text-[#55e0ff]'
                        }`}
                >
                    Contact
                </Link>
            </div>
        </nav>
    );
}
