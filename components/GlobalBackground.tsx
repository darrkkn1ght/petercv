'use client';

import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';

const WelcomeScene = dynamic(() => import('./WelcomeScene'), { ssr: false });

export default function GlobalBackground() {
    const pathname = usePathname();

    // Don't render global background on work page to avoid conflicts
    if (pathname === '/work') return null;

    return <WelcomeScene />;
}
